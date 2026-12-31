/* "Studio" cut, in daylight. The tools gather into the mark; the mark becomes one of their tiles, turns
   messages into tasks and runs an inquiry down the line; then the site, and one long flight over the name. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => gsap.utils.toArray(s);
const FPS = 60;
const tl = gsap.timeline({ paused: true }); // the one HyperFrames seeks
const gl = gsap.timeline({ paused: true }); // the 3D phone, sampled for motion blur
const T = { mark: 2.0, tile: 2.95, eat: 4.5, line: 7.0, site: 11.75, out: 14.95, end: 20 };
gsap.set("#stage, #same, .top, #left, #right, #bird, #lockup, #tag span, #veil, #coremark, #core .tile", { opacity: 0 });

const rise = (el, at, stagger = 0.12) => tl.fromTo(el, { opacity: 0, y: 40, filter: "blur(14px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, ease: "power3.out", stagger }, at);
const leave = (el, at) => tl.to(el, { opacity: 0, y: -20, filter: "blur(12px)", duration: 0.35, ease: "power2.in" }, at);

/* ---- 1. the tools you already use, floating at different depths ---- */
const TILES = [ // icon, x, y from centre, scale (near is big and soft)
  ["slack", -560, -250, 1.1, 0], ["notion", -215, -345, 0.72, 1], ["googledrive", 250, -300, 0.92, 0], ["hubspot", 600, -170, 1.28, 2],
  ["gmail", -640, 215, 0.84, 1], ["airtable", -150, 325, 1.18, 0], ["zapier", 470, 285, 0.98, 0],
];
const tiles = TILES.map(([icon]) => {
  const d = document.createElement("div");
  d.className = "tile"; d.innerHTML = ICONS[icon];
  $("#tiles").append(d);
  return d;
});
TILES.forEach(([, x, y, s, soft], i) => {
  const el = tiles[i], blur = `blur(${soft * 3}px)`;
  tl.fromTo(el, { x: x * 1.9, y: y * 1.9, scale: s * 1.7, rotation: x / 40, opacity: 0, filter: "blur(18px)" }, { x, y, scale: s, rotation: x / 90, opacity: 1, filter: blur, duration: 1.15, ease: "power3.out" }, 0.05 + i * 0.045)
    .to(el, { x: 0, y: 0, scale: 0.1, rotation: -x / 14, opacity: 0, filter: "blur(9px)", duration: 0.62, ease: "power3.in" }, T.mark - 0.5 + i * 0.02);
});
rise("#same", 0.35);
tl.to("#same", { opacity: 0, scale: 0.7, filter: "blur(16px)", duration: 0.4, ease: "power2.in" }, T.mark - 0.3);

/* The feathers land one by one. The lockup's own mark is used, enlarged at the centre. */
const lock = $("#lockup"), feathers = $$("#lmark .feather"), letters = $$("#lockup .letter");
const BIG = { x: 369, y: 35, scale: 2.1, transformOrigin: "10.3% 50%" };
tl.set(letters, { opacity: 0 }, 0)
  .set(lock, { opacity: 1, ...BIG }, T.mark)
  .fromTo(feathers, { opacity: 0, x: (i) => (i % 2 ? 260 : -260), y: (i) => 160 - i * 50, scale: 0.3, rotation: (i) => (i % 2 ? 50 : -50), transformOrigin: "50% 50%" },
    { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: 0.85, ease: "power4.out", stagger: 0.03 }, T.mark);

/* ---- 2. the mark becomes a tile among them: messy in on one side, clear out on the other ---- */
const cardsEl = $("#cards");
const el = (cls, html, id) => { const d = document.createElement("div"); d.className = cls; if (id) d.id = id; d.innerHTML = html; cardsEl.append(d); return d; };
const MSG = [
  ["slack", "#ops · Lee", "New hire starts Monday. Can someone get them a laptop?", -515, -165, -5, 1],
  ["file-text", "Paper form · scanned", "Invoice no. 1042. Please check the PO before Friday.", -535, 75, 4, 0.92],
  ["mail", "Email · Dana at Acme", "Hi! Could you send a quote for 40 seats? We need it today.", -495, 310, -3, 1.02],
];
const TASK = [["L", "New hire laptop", "Lee", "Monday"], ["S", "Invoice 1042", "Sam", "Friday"], ["M", "Quote for 40 seats", "Maya", "Today"]];
tl.to(lock, { scale: 0.76, duration: 0.7, ease: "power3.inOut" }, T.tile)
  .fromTo("#core .tile", { opacity: 0, scale: 1.9, filter: "blur(16px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.7, ease: "power3.inOut" }, T.tile)
  .set("#coremark", { opacity: 1 }, T.tile + 0.7).set(lock, { opacity: 0 }, T.tile + 0.72);
rise("#m1", T.tile + 0.55); leave("#m1", T.eat + 0.35); rise("#m2", T.eat + 0.6); leave("#m2", T.line - 0.28);
MSG.forEach(([icon, from, text, x, y, r, s], i) => {
  const m = el("card msg", `<small>${ICONS[icon]}${from}</small>${text}`), at = T.tile + 0.4 + i * 0.13, eat = T.eat + i * 0.42;
  tl.fromTo(m, { x: x - 620, y: y + 80, scale: s * 1.35, rotation: r * 3, opacity: 0, filter: "blur(16px)" }, { x, y, scale: s, rotation: r, opacity: 1, filter: "blur(0px)", duration: 1, ease: "power3.out" }, at)
    .to(m, { x: 0, y: 0, scale: 0.16, rotation: r * -3, duration: 0.46, ease: "power3.in" }, eat)
    .to(m, { opacity: 0, duration: 0.08, ease: "none" }, eat + 0.4);
  // The tile takes a breath as each one goes in, and a clear task comes out.
  tl.fromTo("#core .tile", { scale: 1 }, { scale: 1.1, duration: 0.1, ease: "power2.out", immediateRender: false }, eat + 0.42)
    .to("#core .tile", { scale: 1, duration: 0.22, ease: "power2.inOut" }, eat + 0.52)
    .fromTo("#core .ring", { scale: 1, opacity: 0.8 }, { scale: 1.7, opacity: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, eat + 0.42);
  const [who, title, name, day] = TASK[i];
  const c = el("card task", `<div class="who">${who}</div><div><b>${title}</b><span>${name}</span></div><em>${day}</em>`);
  tl.fromTo(c, { x: 0, y: 0, scale: 0.16, opacity: 0 }, { x: 500, y: -170 + i * 170, scale: 1, duration: 0.8, ease: "power4.out" }, eat + 0.46)
    .to(c, { opacity: 1, duration: 0.1, ease: "none" }, eat + 0.46)
    .to(c, { x: 1300, scale: 1.15, filter: "blur(12px)", opacity: 0, duration: 0.5, ease: "power3.in" }, T.line - 0.35 + i * 0.05);
});

/* ---- 3. one inquiry runs down the line and the camera flies with it ---- */
const STEP = 620, RUN = 2.5, START = T.line + 0.75;
const APPS = [["hubspot", "HubSpot", "Contact and deal created"], ["git-branch", "Route", "West territory, so Maya"], ["googlecalendar", "Calendar", "Call booked Thu, 10:00"], ["slack", "Slack", "#sales: “New lead for Maya”"]];
const lead = el("card", `<div class="who">AR</div><div><b>New inquiry</b><span>Alex Rivera · Northline · 40 seats</span></div>`, "lead");
tl.fromTo(lead, { x: -1150, y: 0, scale: 1.2, rotation: -7, opacity: 0 }, { x: -462, rotation: 0, scale: 1, opacity: 1, duration: 0.6, ease: "power3.out" }, T.line - 0.2)
  .to(lead, { x: 0, scale: 0.2, duration: 0.36, ease: "power3.in" }, T.line + 0.42).to(lead, { opacity: 0, duration: 0.06 }, T.line + 0.73)
  .fromTo("#core .ring", { scale: 1, opacity: 0.8 }, { scale: 1.8, opacity: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, T.line + 0.74);
rise("#m3", T.line + 0.14); leave("#m3", START + RUN - 0.2); rise("#m4", START + RUN + 0.25); leave("#m4", T.site - 0.3);
tl.fromTo("#track", { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.9, ease: "power3.inOut" }, T.line + 0.2)
  .fromTo("#rail", { scaleX: 0 }, { scaleX: 1, duration: RUN, ease: "sine.inOut" }, START)
  .to("#world", { y: 45, duration: 0.8, ease: "power3.inOut" }, T.tile + 0.72)
  .fromTo("#world", { x: 0, y: 45, scale: 1, rotationY: 0, rotationX: 0 }, { x: -STEP * 4 * 1.2, scale: 1.2, y: 45, duration: RUN, ease: "sine.inOut", immediateRender: false }, START)
  .to("#world", { rotationY: 17, duration: RUN * 0.45, ease: "sine.inOut" }, START)
  .to("#world", { rotationY: 0, duration: 1, ease: "power3.inOut" }, START + RUN - 0.1)
  // Pull back: the whole workflow in one look.
  .to("#world", { x: -STEP * 2 * 0.52, scale: 0.52, y: 60, duration: 1.05, ease: "power3.inOut" }, START + RUN);
APPS.forEach(([icon, name, text], i) => {
  const n = document.createElement("div");
  n.className = "node";
  n.innerHTML = `<div class="ring"></div><div class="tile">${ICONS[icon]}<div class="lit">${ICONS[icon]}</div></div><div class="tick" style="color:#fff">${ICONS.tick}</div><div class="note"><i>${name}</i>${text}</div>`;
  $("#world").append(n);
  gsap.set(n, { x: STEP * (i + 1) });
  const q = (s) => n.querySelector(s);
  // When the line, easing in and out, touches this tile's near edge.
  const p = (STEP * (i + 1) - 125) / (STEP * 4), hit = START + (RUN * Math.acos(1 - 2 * p)) / Math.PI;
  tl.fromTo(q(".tile"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, T.line + 0.35 + i * 0.1)
    .fromTo(q(".lit"), { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, hit)
    .to(q(".tile"), { scale: 1.12, duration: 0.12, ease: "power2.out" }, T.line + 1.0 > hit ? T.line + 1.0 : hit)
    .to(q(".tile"), { scale: 1, duration: 0.4, ease: "power2.inOut" }, (T.line + 1.0 > hit ? T.line + 1.0 : hit) + 0.12)
    .fromTo(q(".ring"), { scale: 1, opacity: 0.8 }, { scale: 1.6, opacity: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, hit)
    .fromTo(q(".tick"), { scale: 0 }, { scale: 1, duration: 0.45, ease: "back.out(2)" }, hit + 0.12)
    .fromTo(q(".note"), { opacity: 0, y: 24, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5, ease: "power3.out" }, hit + 0.05)
    // Too small to read from back here, so only the names stay.
    .to(q(".note"), { opacity: 0, duration: 0.3 }, START + RUN + 0.1);
});
tl.to("#world", { scale: 1.5, x: -STEP * 2 * 1.5, y: 0, filter: "blur(18px)", opacity: 0, duration: 0.55, ease: "power3.in" }, T.site - 0.4);

/* ---- 4. the site itself, with the tools drifting around it ---- */
const stage = buildStage($("#stage"), [$("#t1")], { daylight: true });
const { phone, light, haze } = stage.state, [page] = stage.screens;
Object.assign(haze.ground, { r: 245 / 255, g: 245 / 255, b: 247 / 255 }); haze.k = 0; light.glare = 0;
tl.set("#stage", { opacity: 1 }, T.site - 0.2).set("#stage", { opacity: 0 }, T.out + 0.45);
gl.set(phone, { show: 1 }, T.site - 0.2).set(page, { alpha: 1 }, 0)
  .fromTo(phone, { x: 0, y: -1350, z: 260, rx: -30, ry: -62, rz: 12 }, { y: 0, z: -190, rx: 0, ry: -26, rz: 3, duration: 1.25, ease: "power3.out" }, T.site - 0.2)
  .to(phone, { ry: 24, rz: -3, duration: 2.1, ease: "sine.inOut" }, T.site + 1.05)
  .fromTo(light, { turn: -40 }, { turn: 30, duration: 3.5, ease: "sine.inOut" }, T.site - 0.2)
  .to(page, { scroll: 1660, duration: 0.95, ease: "power3.inOut" }, T.site + 0.85)
  .to(page, { scroll: 2830, duration: 0.95, ease: "power3.inOut" }, T.site + 1.85)
  .to(phone, { y: -2400, z: 200, rx: 24, duration: 0.62, ease: "power3.in" }, T.out - 0.2);
rise("#left", T.site + 0.35); rise("#right", T.site + 0.55); leave("#left, #right", T.out - 0.3);
[["slack", -590, -330, 0.95, 0], ["gmail", 590, -350, 0.78, 1], ["hubspot", -420, 330, 0.8, 1], ["notion", 620, 300, 1.25, 2], ["airtable", -680, 210, 1.3, 2], ["googledrive", 400, 385, 0.72, 0]].forEach(([icon, x, y, s, soft], i) => {
  const d = document.createElement("div");
  d.className = "tile"; d.innerHTML = ICONS[icon];
  $("#orbit").append(d);
  tl.fromTo(d, { x: x * 1.7, y: y + 700, scale: s * 1.3, rotation: x / 20, opacity: 0, filter: "blur(16px)" }, { x, y, scale: s, rotation: x / 70, opacity: 1, filter: `blur(${soft * 3}px)`, duration: 1.3, ease: "power3.out" }, T.site + i * 0.05)
    .to(d, { y: y - 46 * s, rotation: x / 70 + 5, duration: 1.9, ease: "sine.inOut" }, T.site + 1.35 + i * 0.05)
    .to(d, { x: x * 1.8, y: y * 1.8, scale: s * 1.5, opacity: 0, filter: "blur(18px)", duration: 0.5, ease: "power3.in" }, T.out - 0.25);
});

/* ---- 5. the kingfisher: one long glide in slow motion, and the name comes to light under it ---- */
const bird = $("#bird"), paintBird = buildKingfisher(bird), flap = { p: Math.PI * 0.6 };
const name = $$("#word .letter");
tl.set(bird, { opacity: 1 }, T.out)
  .fromTo(bird, { x: -2300, y: 260, scaleX: -2.3, scaleY: 2.3, rotation: -20, transformOrigin: "50% 36%" }, { x: 24, y: -200, scaleX: -0.71, scaleY: 0.71, rotation: 3, duration: 2.1, ease: "power4.out" }, T.out)
  .to(bird, { x: 58, y: -214, rotation: 5, scaleX: -0.73, scaleY: 0.73, duration: T.end - T.out - 2.1, ease: "sine.inOut" }, T.out + 2.1)
  // Full beats on the way in, then a glide with the wings held up, so they never cover the name.
  .to(flap, { p: Math.PI * 3.72, duration: 1.8, ease: "sine.out" }, T.out)
  .to(flap, { p: Math.PI * 4.22, duration: 1.5, ease: "sine.inOut" }, T.out + 1.8)
  .to(flap, { p: Math.PI * 3.8, duration: T.end - T.out - 3.3, ease: "sine.inOut" }, T.out + 3.3)
  .fromTo("#glow", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.8, ease: "power2.out" }, T.out + 0.5)
  .fromTo(name, { opacity: 0, x: -70, y: 46, filter: "blur(22px)" }, { opacity: 1, x: 0, y: 0, filter: "blur(0px)", duration: 1.15, ease: "power3.out", stagger: 0.065 }, T.out + 0.75)
  .set("#sheen", { opacity: 1 }, T.out + 1.7)
  .fromTo("#sheen", { "--g": "8%" }, { "--g": "122%", duration: 1.7, ease: "sine.inOut" }, T.out + 1.7);
rise("#tag span", T.out + 1.9, 0.3);
tl.to("#veil", { opacity: 1, duration: 0.5, ease: "power2.inOut" }, T.end - 0.52);

tl.eventCallback("onUpdate", () => {
  const t = tl.time();
  if (t >= T.site - 0.25 && t <= T.out + 0.5) stage.frame(gl, t, FPS);
  if (t >= T.out - 0.05) paintBird(0, true, flap.p, 1);
});
window.__timelines = window.__timelines || {};
window.__timelines.main = tl;
