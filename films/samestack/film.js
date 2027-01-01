/* The film, on a white studio ground. The tools gather into the mark; the mark becomes one of their tiles, turns
   messages into tasks, runs an inquiry down the line and leaves the big call to a person; then every
   piece circles it once more and falls into the logo. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => gsap.utils.toArray(s);
const tl = gsap.timeline({ paused: true }); // the one HyperFrames seeks
const T = { mark: 2.0, tile: 2.95, eat: 4.5, line: 7.0, ask: 11.75, sum: 15.6, logo: 19.0, end: 23.2 };
gsap.set("#same, .top, #lockup, #tag span, #veil, #coremark, #core .tile", { opacity: 0 });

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
// Where each feather swings to when the mark opens at the end: wings up and back, tail back, head forward.
const FLARE = [[-20, -95, -9], [-70, -70, -8], [-105, -35, -7], [-90, 5, -5], [-120, 60, 6], [-95, 85, 8], [-70, 105, 10], [-105, 110, 9], [15, 80, 5], [70, 25, 2], [45, -45, 3]];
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
rise("#m3", T.line + 0.14); leave("#m3", START + RUN - 0.2); rise("#m4", START + RUN + 0.25); leave("#m4", T.ask - 0.1);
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

/* ---- 4. one thing it will not do alone: the big call waits for a person ---- */
const beat = (el, at, out) => tl.fromTo(el, { opacity: 0, y: 34, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.45, ease: "power3.out" }, at)
  .to(el, { opacity: 0, y: -20, filter: "blur(12px)", duration: 0.22, ease: "power2.in" }, out);
const gulp = (at, size = 1.12) => tl.fromTo("#core .tile", { scale: 1 }, { scale: size, duration: 0.1, ease: "power2.out", immediateRender: false }, at)
  .to("#core .tile", { scale: 1, duration: 0.3, ease: "power2.inOut" }, at + 0.1)
  .fromTo("#core .ring", { scale: 1, opacity: 0.8 }, { scale: 1.8, opacity: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, at);
const CLICK = T.ask + 2.0, BACK = T.sum - 0.6;
const ask = el("card", `<div class="state"><i class="wait">Waiting on you</i><i class="yes">Approved just now</i></div><b>Invoice approvals · Northline</b>
  <dl><div><dt>Amount</dt><dd>$12,000</dd></div><div><dt>From</dt><dd>Maya, Sales</dd></div><div><dt>Rule</dt><dd>Over $10k</dd></div></dl>
  <div class="btns"><u>Reject</u><u class="ok"><span class="wait">Approve</span><span class="yes">${ICONS.tick}Approved</span></u></div>`, "ask");
tl.to("#world", { x: -365, scale: 1, y: 45, duration: 0.95, ease: "power3.inOut" }, T.ask - 0.1)
  .to("#track, #rail, .node:not(#core)", { opacity: 0, duration: 0.45, ease: "power2.in" }, T.ask)
  .fromTo(ask, { x: 0, y: 0, scale: 0.12, opacity: 0, rotation: -5 }, { x: 590, y: 20, scale: 1, rotation: 0, duration: 0.85, ease: "power4.out" }, T.ask + 0.6)
  .to(ask, { opacity: 1, duration: 0.1, ease: "none" }, T.ask + 0.6)
  .fromTo("#cursor", { x: 1250, y: 620, opacity: 0 }, { x: 855, y: 140, opacity: 1, duration: 0.85, ease: "power3.inOut" }, T.ask + 1.05)
  .to("#cursor", { scale: 0.82, duration: 0.09, ease: "power2.in" }, CLICK - 0.09).to("#cursor", { scale: 1, duration: 0.25, ease: "power2.out" }, CLICK)
  .to("#ask .ok", { scale: 0.94, duration: 0.09, ease: "power2.in" }, CLICK - 0.09).to("#ask .ok", { scale: 1, duration: 0.5, ease: "back.out(3)" }, CLICK)
  .set("#ask .wait", { opacity: 0 }, CLICK).set("#ask .yes", { opacity: 1 }, CLICK)
  .fromTo("#ask .ok", { boxShadow: "0 0 0 0px rgba(0,184,184,0.5)" }, { boxShadow: "0 0 0 34px rgba(0,184,184,0)", duration: 0.7, ease: "power2.out", immediateRender: false }, CLICK)
  .to("#cursor", { x: 1050, y: 620, opacity: 0, duration: 0.6, ease: "power2.in" }, CLICK + 0.35)
  .to(ask, { x: 0, y: 0, scale: 0.12, rotation: 5, duration: 0.46, ease: "power3.in" }, BACK)
  .to(ask, { opacity: 0, duration: 0.08, ease: "none" }, BACK + 0.4)
  .to("#world", { x: 0, duration: 0.8, ease: "power3.inOut" }, BACK + 0.1);
gulp(T.ask + 0.6); gulp(BACK + 0.44);
beat("#m5", T.ask + 0.3, CLICK - 0.25); beat("#m6", CLICK + 0.02, BACK);

/* ---- 5. the whole story at once: every piece of it comes back out and circles the mark ---- */
const MINI = [ // group, base size, markup; groups alternate so the ring always looks evenly filled
  ...MSG.map(([icon, from, text]) => [0, 0.53, "card msg", `<small>${ICONS[icon]}${from}</small>${text}`]),
  ...APPS.map(([icon]) => [1, 0.47, "node", `<div class="tile">${ICONS[icon]}<div class="lit">${ICONS[icon]}</div></div><div class="tick" style="color:#fff">${ICONS.tick}</div>`]),
  ...[...TASK, [ICONS.tick, "$12,000 invoice", "You", "Approved"]].map(([who, title, name, day]) => [2, 0.52, `card task${day === "Approved" ? " done" : ""}`, `<div class="who">${who}</div><div><b>${title}</b><span>${name}</span></div><em>${day}</em>`]),
];
const SEAT = [0, 4, 8, 1, 3, 6, 9, 2, 5, 7, 10], ring = { spin: 0, r: 1, blur: 0 };
const minis = MINI.map(([group, size, cls, html], i) => {
  const d = document.createElement("div");
  d.className = cls; d.innerHTML = html; $("#world").append(d);
  const state = { k: 0 };
  tl.to(state, { k: 1, duration: 0.95, ease: "power3.out" }, T.sum + group * 0.8 + (i % 4) * 0.07);
  return { d, size, state, seat: (SEAT[i] / MINI.length) * Math.PI * 2 };
});
const circle = () => minis.forEach(({ d, size, state, seat }) => {
  const a = seat + ring.spin, k = state.k * ring.r, far = (1 - Math.sin(a)) / 2;
  gsap.set(d, { x: Math.cos(a) * 615 * k, z: Math.sin(a) * 380 * k, y: Math.sin(a) * 262 * k + 12, scale: size * (0.15 + 0.85 * k), opacity: Math.min(1, k * 5) * (1 - 0.35 * far), filter: `blur(${far * far * 4 + ring.blur}px)` });
});
[0, 1, 2].forEach((g) => gulp(T.sum + g * 0.8, 1.1));
beat("#s1", T.sum + 0.1, T.sum + 0.78); beat("#s2", T.sum + 0.9, T.sum + 1.58); beat("#s3", T.sum + 1.7, T.sum + 2.38); beat("#s4", T.sum + 2.5, T.logo - 0.25);
// It turns steadily, then winds up and falls into the mark.
tl.to(ring, { spin: 2.3, duration: T.logo - T.sum - 0.75, ease: "none" }, T.sum)
  .to(ring, { spin: 6.2, duration: 0.75, ease: "power2.in" }, T.logo - 0.75)
  .to(ring, { r: 0, blur: 7, duration: 0.6, ease: "power3.in" }, T.logo - 0.6);

/* ---- 6. one mark, the same one all along, opens its feathers and takes its name ---- */
tl.set(lock, { opacity: 1, x: 369, y: 80, scale: 0.76 }, T.logo).set("#coremark", { opacity: 0 }, T.logo)
  .to("#core .tile", { scale: 2.6, opacity: 0, filter: "blur(18px)", duration: 0.6, ease: "power3.out" }, T.logo)
  .fromTo("#core .ring", { scale: 1, opacity: 0.9 }, { scale: 4.6, opacity: 0, duration: 1, ease: "power3.out", immediateRender: false }, T.logo)
  .fromTo("#glow", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" }, T.logo)
  .to(lock, { scale: 2.3, y: 15, duration: 0.55, ease: "power4.out" }, T.logo)
  .to(feathers, { x: (i) => FLARE[i][0], y: (i) => FLARE[i][1], rotation: (i) => FLARE[i][2], duration: 0.5, ease: "power4.out", stagger: 0.012 }, T.logo)
  .to(feathers, { x: 0, y: 0, rotation: 0, duration: 0.8, ease: "power3.inOut", stagger: 0.02 }, T.logo + 0.45)
  .to(lock, { x: -92, y: -60, scale: 1.25, duration: 0.95, ease: "power3.inOut" }, T.logo + 0.75)
  .fromTo(letters, { opacity: 0, x: -90, filter: "blur(18px)" }, { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.9, ease: "power3.out", stagger: 0.05, immediateRender: false }, T.logo + 1.2)
  .set("#sheen", { opacity: 1 }, T.logo + 1.95)
  .fromTo("#sheen", { "--g": "8%" }, { "--g": "122%", duration: 1.3, ease: "sine.inOut" }, T.logo + 1.95)
  .to("#glow", { opacity: 0.55, duration: 1.2, ease: "sine.inOut" }, T.logo + 1.2);
rise("#tag span", T.logo + 1.75, 0.28);
tl.to("#veil", { opacity: 1, duration: 0.5, ease: "power2.inOut" }, T.end - 0.52);

tl.eventCallback("onUpdate", circle);
circle();
window.__timelines = window.__timelines || {};
window.__timelines.main = tl;
