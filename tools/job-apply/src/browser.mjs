import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(here, "..");
export const STATE_DIR = path.join(ROOT, "state", "chrome");

// A normal desktop window. No stealth plugins and no spoofing: this drives a
// real browser with a real login, and the point is to behave like one.
export const launchArgs = {
  viewport: { width: 1440, height: 900 },
  locale: "en-US",
  args: ["--disable-blink-features=AutomationControlled"],
};

// No click in this tool may ever land on one of these. A half-answered
// application sent to a real employer cannot be taken back.
export const FORBIDDEN_BUTTON = /submit application|^submit$|^apply$|send application/i;

export async function isLoggedIn(page) {
  const url = page.url();
  if (/\/(login|checkpoint|authwall|uas\/login)/.test(url)) return false;
  if (!/linkedin\.com/.test(url)) {
    await page.goto("https://www.linkedin.com/feed/", { waitUntil: "domcontentloaded" }).catch(() => {});
  }
  if (/\/(login|checkpoint|authwall)/.test(page.url())) return false;
  return (await page.locator("#global-nav, .global-nav").count()) > 0;
}
