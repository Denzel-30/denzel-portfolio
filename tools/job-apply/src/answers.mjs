// Resolves a screener question to an answer, from the saved bank, the user's own
// rules, then built-in patterns for the questions LinkedIn asks most. Returns
// null when nothing matches, so the caller can leave the field blank and flag it.

export function normalize(question) {
  return String(question)
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[*?:.,!]+$/g, "")
    .trim();
}

// Questions whose answer must never be guessed: a wrong one is worse than blank.
const NEVER_GUESS = [
  /\bgender\b/,
  /\brace\b|\bethnicit/,
  /\bveteran\b/,
  /\bdisabilit/,
  /\bsexual orientation\b/,
];

const YES = "Yes";
const NO = "No";

function yearsFor(question, profile) {
  const byTool = profile.yearsExperienceByTool || {};
  // Longest key first, so "design systems" wins over "design".
  const keys = Object.keys(byTool).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (question.includes(key.toLowerCase())) return String(byTool[key]);
  }
  return profile.yearsExperience == null ? null : String(profile.yearsExperience);
}

function builtIn(q, profile, control) {
  const numeric = control?.kind === "number";

  // Sponsorship before authorization: "will you require sponsorship" also
  // contains "work", and the two answers are opposites.
  if (/sponsor/.test(q)) {
    const negated = /(not|without|no)\s+requir|do you have.*authoriz/.test(q);
    return negated ? profile.workAuthorized : profile.requiresSponsorship;
  }
  if (/legally (authoriz|entitl|eligibl)|authoriz(ed|ation) to work|right to work|work permit/.test(q)) {
    return profile.workAuthorized;
  }

  if (/how many years|years of (experience|work)|years'? experience|^years\b/.test(q)) {
    return yearsFor(q, profile);
  }
  // "Do you have experience with X" is a yes/no, not a year count.
  if (/do you have .*(experience|knowledge|proficienc)/.test(q) && !numeric) {
    const years = yearsFor(q, profile);
    return years && Number(years) > 0 ? YES : NO;
  }

  if (/relocat/.test(q)) return profile.willingToRelocate;
  if (/willing to travel|able to travel|travel requirement/.test(q)) return profile.willingToTravel;
  if (/\bremote\b/.test(q) && /comfortable|willing|able|work/.test(q)) return profile.remoteOk;
  if (/\bhybrid\b/.test(q)) return profile.hybridOk;
  if (/on-?site|in[- ]office|commut/.test(q)) return profile.onsiteOk;

  if (/notice period/.test(q)) {
    return numeric ? String(profile.noticePeriodDays) : `${profile.noticePeriodDays} days`;
  }
  if (/when can you start|earliest start|available to start|start date/.test(q)) {
    return profile.startDate;
  }
  if (/availability/.test(q) && !numeric) return profile.noticeText;

  if (/salary|compensation|expected pay|desired pay|rate expectation/.test(q)) {
    return numeric ? String(profile.salaryExpectation)
      : `${profile.salaryCurrency} ${profile.salaryExpectation}`;
  }

  if (/highest level of education|highest degree|education level/.test(q)) return profile.highestEducation;
  if (/\bdegree\b/.test(q)) return profile.degree;
  if (/\bgpa\b/.test(q)) return profile.gpa || null;

  if (/driver'?s? licen[cs]e/.test(q)) return profile.driversLicense;
  if (/background check/.test(q)) return profile.backgroundCheckConsent;
  if (/drug (test|screen)/.test(q)) return profile.drugTestConsent;
  if (/18 years|age of 18|over 18/.test(q)) return profile.over18;
  if (/convicted|criminal (record|history|conviction)/.test(q)) return profile.criminalRecord;

  if (/portfolio|website|personal site/.test(q)) return profile.website;
  if (/linkedin (profile|url)/.test(q)) return profile.linkedin;
  if (/^(phone|mobile|contact number)|phone number/.test(q)) return profile.phone;
  if (/e-?mail/.test(q)) return profile.email;
  if (/current (employer|company)/.test(q)) return profile.currentEmployer || null;
  if (/current (job )?title|current role/.test(q)) return profile.currentTitle;
  if (/city|location|where are you based/.test(q)) return profile.city;

  // Open-ended "why do you want this" — only if the user supplied a blurb.
  if (control?.kind === "textarea" && /why|tell us|describe|interest/.test(q)) {
    return profile.coverBlurb || null;
  }

  return null;
}

/**
 * @param {string} question  Label text shown next to the control.
 * @param {{kind: "text"|"number"|"textarea"|"select"|"radio"|"checkbox", options?: string[]}} control
 * @param {object} profile   Parsed profile.json.
 * @param {object} bank      Parsed answers.json: normalized question -> answer.
 * @returns {{value: string, source: string} | null}
 */
export function resolveAnswer(question, control, profile, bank = {}) {
  const q = normalize(question);
  if (!q) return null;

  if (NEVER_GUESS.some((re) => re.test(q))) {
    const explicit = demographicFor(q, profile);
    if (explicit && explicit !== "SKIP") return { value: explicit, source: "profile.demographics" };
    return null;
  }

  if (Object.prototype.hasOwnProperty.call(bank, q)) {
    return { value: String(bank[q]), source: "bank" };
  }

  for (const rule of profile.rules || []) {
    try {
      if (new RegExp(rule.match, "i").test(q)) return { value: String(rule.answer), source: "profile.rules" };
    } catch {
      // A malformed rule should not stop the run; it is skipped.
    }
  }

  const value = builtIn(q, profile, control);
  if (value == null || value === "" || /^\[.*\]$/.test(String(value))) return null;
  return { value: String(value), source: "builtin" };
}

function demographicFor(q, profile) {
  if (/\bgender\b/.test(q)) return profile.gender;
  if (/\brace\b|\bethnicit/.test(q)) return profile.race;
  if (/\bveteran\b/.test(q)) return profile.veteranStatus;
  if (/\bdisabilit/.test(q)) return profile.disabilityStatus;
  return null;
}

/** Map a resolved answer onto one of a control's real options. */
export function pickOption(answer, options) {
  const a = normalize(answer);
  const norm = options.map((o) => ({ raw: o, n: normalize(o) }));

  const exact = norm.find((o) => o.n === a);
  if (exact) return exact.raw;

  if (a === "yes" || a === "no") {
    const want = a === "yes";
    const hit = norm.find((o) => (want ? /^(yes|y|true)\b/ : /^(no|n|false)\b/).test(o.n));
    if (hit) return hit.raw;
  }

  const contains = norm.find((o) => o.n.includes(a) || a.includes(o.n));
  if (contains) return contains.raw;

  return null;
}
