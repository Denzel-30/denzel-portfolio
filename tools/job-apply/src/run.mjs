// Nightly run: find today's Easy Apply postings, open each application, answer
// every screener question it can, then SAVE AS A DRAFT without submitting.
// In the morning the drafts are under LinkedIn > My Jobs > In Progress.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { ROOT, STATE_DIR, launchArgs, isLoggedIn, FORBIDDEN_BUTTON } from "./browser.mjs";
import { resolveAnswer, pickOption, normalize } from "./answers.mjs";

const read = (f, fallback) => {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) return fallback;
  return JSON.parse(fs.readFileSync(p, "utf8"));
};
const write = (f, data) => {
  const p = path.join(ROOT, f);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + "\n");
};

const config = read("config.json", null);
const profile = read("profile.json", null);
if (!profile) {
  console.error("No profile.json. Copy profile.json.example to profile.json and fill it in first.");
  process.exit(1);
}
const unfilled = Object.entries(profile).filter(([, v]) => typeof v === "string" && /^\[.*\]$/.test(v));
if (unfilled.length) {
  console.warn(`profile.json still has ${unfilled.length} unfilled placeholder(s): ${unfilled.map(([k]) => k).join(", ")}`);
  console.warn("Those questions will be left blank and flagged rather than answered wrongly.\n");
}

const bank = read("answers.json", {});
const seen = new Set(read("state/seen.json", []));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const jitter = (lo, hi) => Math.round((lo + Math.random() * (hi - lo)) * 1000);

const EXP_CODES = { internship: 1, entry: 2, associate: 3, "mid-senior": 4, director: 5, executive: 6 };

function searchUrl(s, start) {
  const u = new URL("https://www.linkedin.com/jobs/search/");
  u.searchParams.set("keywords", s.keywords);
  if (s.location) u.searchParams.set("location", s.location);
  u.searchParams.set("f_AL", "true"); // Easy Apply only — required for drafts.
  u.searchParams.set("f_TPR", `r${(s.postedWithinHours ?? 24) * 3600}`);
  if (s.remote) u.searchParams.set("f_WT", "2");
  const codes = (s.experienceLevels || []).map((l) => EXP_CODES[l]).filter(Boolean);
  if (codes.length) u.searchParams.set("f_E", codes.join(","));
  u.searchParams.set("sortBy", "DD");
  if (start) u.searchParams.set("start", String(start));
  return u.toString();
}

async function collectJobs(page) {
  const found = new Map();
  const must = config.titleMustMatch ? new RegExp(config.titleMustMatch, "i") : null;
  const mustNot = config.titleMustNotMatch ? new RegExp(config.titleMustNotMatch, "i") : null;

  for (const s of config.searches) {
    if (/^\[.*\]$/.test(String(s.location))) {
      console.warn(`Skipping search "${s.keywords}": location is still a placeholder in config.json.`);
      continue;
    }
    for (const start of [0, 25]) {
      await page.goto(searchUrl(s, start), { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(jitter(3, 6));
      await page.mouse.wheel(0, 2000);
      await page.waitForTimeout(jitter(2, 4));

      const cards = await page.evaluate(() => {
        const out = [];
        for (const li of document.querySelectorAll("li[data-occludable-job-id], div.job-card-container")) {
          const id = li.getAttribute("data-occludable-job-id")
            || li.querySelector("a[href*='/jobs/view/']")?.href.match(/\/jobs\/view\/(\d+)/)?.[1];
          const title = li.querySelector("a.job-card-list__title, a.job-card-container__link, .artdeco-entity-lockup__title")?.innerText?.trim();
          const company = li.querySelector(".artdeco-entity-lockup__subtitle, .job-card-container__primary-description")?.innerText?.trim();
          if (id && title) out.push({ id, title, company: company || "" });
        }
        return out;
      });

      for (const c of cards) {
        if (seen.has(c.id) || found.has(c.id)) continue;
        const flat = c.title.replace(/\s+/g, " ");
        if (must && !must.test(flat)) continue;
        if (mustNot && mustNot.test(flat)) continue;
        found.set(c.id, c);
      }
      if (cards.length < 10) break; // no more pages for this search
    }
  }
  return [...found.values()];
}

// Stamps every control in the modal with a stable attribute and reads its
// question text, so filling never depends on LinkedIn's class names.
async function describeControls(page) {
  return page.evaluate(() => {
    const modal = document.querySelector(".jobs-easy-apply-modal, [data-test-modal], div[role='dialog']");
    if (!modal) return [];

    const labelFor = (el) => {
      if (el.getAttribute("aria-label")) return el.getAttribute("aria-label");
      const described = el.getAttribute("aria-describedby") || el.getAttribute("aria-labelledby");
      if (described) {
        const t = described.split(/\s+/).map((id) => document.getElementById(id)?.innerText).filter(Boolean).join(" ");
        if (t) return t;
      }
      if (el.id) {
        const l = modal.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (l?.innerText?.trim()) return l.innerText.trim();
      }
      const fieldset = el.closest("fieldset");
      if (fieldset) {
        const legend = fieldset.querySelector("legend")?.innerText?.trim();
        if (legend) return legend;
      }
      const group = el.closest("[data-test-form-element], .fb-dash-form-element, .jobs-easy-apply-form-element");
      if (group) {
        const l = group.querySelector("label, .artdeco-text-input--label, span[aria-hidden='true']")?.innerText?.trim();
        if (l) return l;
      }
      return "";
    };

    let n = 0;
    const out = [];
    const seenRadioGroups = new Set();

    for (const el of modal.querySelectorAll("input, select, textarea")) {
      if (el.type === "hidden" || el.type === "file" || el.disabled) continue;
      if (el.closest("[aria-hidden='true']")) continue;

      if (el.type === "radio") {
        const name = el.name;
        if (!name || seenRadioGroups.has(name)) continue;
        seenRadioGroups.add(name);
        const radios = [...modal.querySelectorAll(`input[type="radio"][name="${CSS.escape(name)}"]`)];
        const id = `ja${n++}`;
        radios.forEach((r, i) => r.setAttribute("data-ja-id", `${id}-${i}`));
        const options = radios.map((r) => {
          const l = r.id ? modal.querySelector(`label[for="${CSS.escape(r.id)}"]`)?.innerText?.trim() : "";
          return l || r.value;
        });
        out.push({
          id, kind: "radio", question: labelFor(el), options,
          already: radios.findIndex((r) => r.checked),
        });
        continue;
      }

      const id = `ja${n++}`;
      el.setAttribute("data-ja-id", id);
      const question = labelFor(el);

      if (el.tagName === "SELECT") {
        const options = [...el.options].map((o) => o.text.trim()).filter((t) => t && !/^select an option$/i.test(t));
        out.push({ id, kind: "select", question, options, already: el.selectedIndex > 0 ? el.value : "" });
      } else if (el.tagName === "TEXTAREA") {
        out.push({ id, kind: "textarea", question, already: el.value });
      } else if (el.type === "checkbox") {
        out.push({ id, kind: "checkbox", question, already: el.checked ? "checked" : "" });
      } else {
        const numeric = el.inputMode === "numeric" || el.type === "number"
          || /numeric|number/i.test(el.getAttribute("id") || "");
        out.push({ id, kind: numeric ? "number" : "text", question, already: el.value });
      }
    }
    return out;
  });
}

async function fillStep(page, job, report) {
  const controls = await describeControls(page);
  for (const c of controls) {
    if (!c.question) continue;
    // Never overwrite something LinkedIn already prefilled correctly.
    if (c.kind === "radio" ? c.already >= 0 : c.already) continue;

    const hit = resolveAnswer(c.question, c, profile, bank);
    if (!hit) {
      report.unanswered.push({ job: job.id, title: job.title, question: c.question, kind: c.kind, options: c.options });
      continue;
    }

    try {
      if (c.kind === "radio" || c.kind === "select") {
        const option = pickOption(hit.value, c.options || []);
        if (!option) {
          report.unanswered.push({ job: job.id, title: job.title, question: c.question, kind: c.kind, options: c.options, note: `no option matches "${hit.value}"` });
          continue;
        }
        if (c.kind === "select") {
          await page.selectOption(`[data-ja-id="${c.id}"]`, { label: option });
        } else {
          const i = (c.options || []).indexOf(option);
          await page.locator(`[data-ja-id="${c.id}-${i}"]`).check({ force: true });
        }
      } else if (c.kind === "checkbox") {
        if (/^(yes|true|agree|consent)/i.test(hit.value)) await page.locator(`[data-ja-id="${c.id}"]`).check({ force: true });
      } else {
        const field = page.locator(`[data-ja-id="${c.id}"]`);
        await field.fill("");
        await field.type(hit.value, { delay: 40 + Math.random() * 60 });
        // Typeahead fields (city, phone country) need a suggestion picked.
        await page.waitForTimeout(600);
        const suggestion = page.locator("[role='option'], .basic-typeahead__selectable").first();
        if (await suggestion.count()) await suggestion.click().catch(() => {});
      }
      report.answered.push({ question: c.question, value: hit.value, source: hit.source });
    } catch (err) {
      report.errors.push({ job: job.id, question: c.question, error: String(err.message || err).slice(0, 200) });
    }
  }
  return controls.length;
}

/** @returns {"drafted"|"no-easy-apply"|"already-applied"|"stuck"|"error"} */
async function draftApplication(page, job, report) {
  await page.goto(`https://www.linkedin.com/jobs/view/${job.id}/`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(jitter(3, 7));

  if (await page.getByText(/applied\s+\d|you applied/i).count()) return "already-applied";

  const applyBtn = page.locator("button.jobs-apply-button, button:has-text('Easy Apply')").first();
  if (!(await applyBtn.count())) return "no-easy-apply";
  const applyText = (await applyBtn.innerText().catch(() => "")) || "";
  if (!/easy apply/i.test(applyText)) return "no-easy-apply"; // external site, skip
  await applyBtn.click();
  await page.waitForTimeout(jitter(2, 4));

  for (let step = 0; step < 10; step++) {
    await fillStep(page, job, report);
    await page.waitForTimeout(jitter(1, 3));

    const footer = page.locator("div[role='dialog'] footer, .jobs-easy-apply-modal footer").first();
    const buttons = footer.locator("button");
    const count = await buttons.count();

    let clicked = false;
    for (let i = count - 1; i >= 0; i--) {
      const b = buttons.nth(i);
      const label = ((await b.innerText().catch(() => "")) || (await b.getAttribute("aria-label")) || "").trim();
      if (FORBIDDEN_BUTTON.test(label)) {
        // Reached the end of the form. Stop here by design.
        return await saveDraft(page) ? "drafted" : "stuck";
      }
      if (/^(next|continue|review)\b/i.test(label) && (await b.isEnabled())) {
        await b.click();
        clicked = true;
        break;
      }
    }
    if (!clicked) return await saveDraft(page) ? "drafted" : "stuck";
    await page.waitForTimeout(jitter(2, 4));
  }
  return await saveDraft(page) ? "drafted" : "stuck";
}

// Closing the modal makes LinkedIn offer "Save" — that is what puts the
// part-finished application under My Jobs > In Progress.
async function saveDraft(page) {
  const dismiss = page.locator("button[aria-label*='Dismiss' i], button[aria-label*='Close' i]").first();
  if (!(await dismiss.count())) return false;
  await dismiss.click();
  await page.waitForTimeout(1500);

  const save = page.getByRole("button", { name: /^save$/i }).first();
  if (await save.count()) {
    await save.click();
    await page.waitForTimeout(1500);
    return true;
  }
  // Some variants save on dismiss with no dialog; treat a closed modal as saved.
  return (await page.locator("div[role='dialog']").count()) === 0;
}

// ---- main ----
const started = new Date();
const report = { started: started.toISOString(), answered: [], unanswered: [], errors: [], jobs: [] };

const context = await chromium.launchPersistentContext(STATE_DIR, {
  headless: config.headless ?? false,
  ...launchArgs,
});
const page = context.pages()[0] ?? (await context.newPage());

try {
  await page.goto("https://www.linkedin.com/feed/", { waitUntil: "domcontentloaded" });
  if (!(await isLoggedIn(page))) {
    console.error("Not logged in — LinkedIn wants the session back. Run `npm run login`, then try again.");
    console.error("Not retrying: repeated automated login attempts are what gets an account flagged.");
    await context.close();
    process.exit(2);
  }

  const jobs = await collectJobs(page);
  console.log(`Found ${jobs.length} new matching Easy Apply posting(s).`);
  const todo = jobs.slice(0, config.maxDraftsPerNight ?? 10);

  for (const [i, job] of todo.entries()) {
    let result;
    try {
      result = await draftApplication(page, job, report);
    } catch (err) {
      result = "error";
      report.errors.push({ job: job.id, error: String(err.message || err).slice(0, 300) });
    }
    seen.add(job.id);
    report.jobs.push({ ...job, result, url: `https://www.linkedin.com/jobs/view/${job.id}/` });
    console.log(`[${i + 1}/${todo.length}] ${result.padEnd(16)} ${job.title} — ${job.company}`);

    if (i < todo.length - 1) {
      await page.waitForTimeout(jitter(config.minSecondsBetweenJobs ?? 25, config.maxSecondsBetweenJobs ?? 95));
    }
  }
} finally {
  await context.close();
}

write("state/seen.json", [...seen]);

// Questions it could not answer, as a block you can paste into answers.json.
const stubs = {};
for (const u of report.unanswered) if (!(normalize(u.question) in bank)) stubs[normalize(u.question)] = "";
write("unanswered.json", {
  _comment: "Fill in a value for each, then move the pairs into answers.json. They are then answered automatically from now on.",
  questions: report.unanswered,
  paste_into_answers_json: stubs,
});

const stamp = started.toISOString().replace(/[:.]/g, "-");
write(`logs/${stamp}.json`, report);

const drafted = report.jobs.filter((j) => j.result === "drafted").length;
console.log(`\nDrafted ${drafted} application(s). ${report.answered.length} question(s) answered, ${report.unanswered.length} left blank, ${report.errors.length} error(s).`);
console.log("Review in the morning: LinkedIn > My Jobs > In Progress. Nothing was submitted.");
if (report.unanswered.length) console.log(`Unanswered questions written to ${path.join(ROOT, "unanswered.json")}`);
