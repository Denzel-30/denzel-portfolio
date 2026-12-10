// One-time setup: opens a real browser window so you can log in to LinkedIn by
// hand. The session is saved to ./state so the nightly run reuses it.
import { chromium } from "playwright";
import { STATE_DIR, launchArgs, isLoggedIn } from "./browser.mjs";

const context = await chromium.launchPersistentContext(STATE_DIR, {
  headless: false,
  ...launchArgs,
});
const page = context.pages()[0] ?? (await context.newPage());

await page.goto("https://www.linkedin.com/login", { waitUntil: "domcontentloaded" });

console.log("\nLog in to LinkedIn in the window that just opened.");
console.log("Finish any 2FA or security check until you can see your feed.");
console.log("Waiting (up to 10 minutes)...\n");

const deadline = Date.now() + 10 * 60 * 1000;
let ok = false;
while (Date.now() < deadline) {
  await page.waitForTimeout(3000);
  if (await isLoggedIn(page)) { ok = true; break; }
}

if (ok) {
  console.log("Logged in. Session saved to ./state — you should not need this again for a while.");
  console.log("Next: copy profile.json.example to profile.json, fill it in, then `npm run run`.");
} else {
  console.error("Timed out without reaching a logged-in page. Nothing saved. Run `npm run login` again.");
}

await context.close();
process.exit(ok ? 0 : 1);
