// Captures the live workflow simulator (public/demos/samestack) as transparent frames.
// node films/samestack/capture.mjs <outdir>
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright"); // the global install
const out = process.argv[2], root = path.join(import.meta.dirname, "../../public/demos/samestack");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };

// Film seconds (60 fps) to simulator seconds: tangle draws, clears, then the route runs.
const KEYS = [[0, 0.9], [0.95, 2.8], [1.25, 4.4], [2.55, 13.4], [3.3, 13.8]];
const simTime = (t) => {
  const i = Math.max(1, KEYS.findIndex(([k]) => k >= t));
  const [a, A] = KEYS[i - 1], [b, B] = KEYS[i];
  return A + ((t - a) / (b - a)) * (B - A);
};

fs.mkdirSync(out, { recursive: true });
const server = http.createServer((q, r) => {
  const f = path.join(root, q.url === "/" ? "index.html" : path.normalize(q.url.split("?")[0]));
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": TYPES[path.extname(f)] ?? "" }); r.end(d); });
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await page.goto(`http://127.0.0.1:${server.address().port}/`);
await page.waitForTimeout(500);
await page.evaluate(() => { document.querySelector("#workflows .city").scrollIntoView({ block: "center" }); });
await page.waitForTimeout(2200); // the board builds itself in
await page.evaluate(() => { tl.pause(); if (amb) amb.kill(); });
await page.addStyleTag({ content: "html,body{background:transparent!important;visibility:hidden!important}*{transition:none!important}#workflows,main,.console,.city{background:transparent!important}.city .board{visibility:visible!important}*::before,*::after{visibility:hidden!important}" });
const clip = await page.evaluate(() => {
  const r = document.querySelector(".city .board").getBoundingClientRect();
  return { x: Math.floor(r.x), y: Math.floor(r.y) - 30, width: 714, height: 480 };
});
for (let i = 0; i < 198; i++) {
  await page.evaluate((t) => { tl.time(t); }, simTime(i / 60));
  await page.screenshot({ path: path.join(out, `f_${String(i).padStart(3, "0")}.png`), clip, omitBackground: true });
}
await browser.close();
server.close();
