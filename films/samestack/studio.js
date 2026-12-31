/* "Studio" cut: the same product in daylight. Tools gather into the mark, the phone shows what goes
   in and what comes out, and the closing logo is a window onto the kingfisher. */
const T = { mark: 2.0, phone: 3.35, spin: 8.0, sim: 11.75, out: 15.0, end: 19.2 };
const G = { r: 245 / 255, g: 245 / 255, b: 247 / 255 };
gsap.set("#stage, #same, #left, #right, #copy2 span, #simwrap, .simt, #lockup, #tag span, #veil", { opacity: 0 });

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
    { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: 0.85, ease: "power4.out", stagger: 0.03 }, T.mark)
  .to(lock, { scale: 1.6, y: -760, duration: 0.7, ease: "power3.in" }, T.phone - 0.42)
  .set(lock, { opacity: 0 }, T.phone + 0.3);

/* ---- 2. the phone rises, messy in on one side, clear out on the other ---- */
const stage = buildStage($("#stage"), [$("#t1"), $("#t2")], { daylight: true });
const { phone, light, haze } = stage.state, [scr1, scr2] = stage.screens;
Object.assign(haze.ground, G); haze.k = 0; light.glare = 0;
tl.set("#stage", { opacity: 1 }, T.phone - 0.1).set("#stage", { opacity: 0 }, T.sim + 0.2);
gl.set(phone, { show: 1 }, T.phone - 0.1).set([scr1, scr2], { scroll: 330 }, 0).set(scr1, { alpha: 1 }, 0)
  .fromTo(phone, { x: 0, y: -1500, z: -100, rx: -24, ry: 46, rz: -7 }, { y: 0, z: -290, rx: 0, ry: 0, rz: 0, duration: 1.5, ease: "power4.out" }, T.phone - 0.1)
  .fromTo(light, { turn: -40, k: 1 }, { turn: 24, duration: T.sim - T.phone, ease: "sine.inOut" }, T.phone)
  .to(phone, { ry: 7, duration: 2.4, ease: "sine.inOut" }, T.phone + 1.5)
  // One turn, and the other screen comes round.
  .to(phone, { x: 372, y: 20, z: -760, rx: -47, ry: 360, rz: 34, duration: 1.45, ease: "power3.inOut" }, T.spin)
  .to(phone, { rz: 27, rx: -43, duration: 2, ease: "sine.inOut" }, T.spin + 1.45)
  .set(scr1, { alpha: 0 }, T.spin + 0.72).set(scr2, { alpha: 1 }, T.spin + 0.72)
  .to(phone, { y: -1700, duration: 0.6, ease: "power3.in" }, T.sim - 0.45);
lift(stage, 0, DIGITIZE, [{ x: -524, y: 34, z: 60 }, { x: 524, y: 82, z: 60 }, { x: 524, y: -30, z: 60 }, { x: 524, y: -142, z: 60 }],
  { at: T.phone + 1.15, step: 0.17, grow: 1.26, out: T.spin - 0.42, soft: 0.5 });
rise("#left", T.phone + 1.2); rise("#right", T.phone + 1.6);
leave("#left, #right", T.spin - 0.42);
// Rows leave in layers, so the tilted phone reads as an exploded view.
lift(stage, 1, AUTOMATE, [330, 262, 200, 138, 76].map((z, i) => ({ x: 0, y: [135, -3, -86, -160, -238][i], z })), { at: T.spin + 1.3, step: 0.1, grow: 1.16, soft: 0.5 });
rise("#copy2 span", T.spin + 1.05, 0.35);
leave("#copy2 span", T.sim - 0.45);

/* ---- 3. the simulator ---- */
tl.fromTo("#simwrap", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, T.sim - 0.05)
  .fromTo("#sim", { y: 620, scale: 1.2 }, { y: 0, scale: 1, duration: 1.1, ease: "power4.out" }, T.sim - 0.05)
  .to("#sim", { scale: 1.05, duration: 1.7, ease: "sine.in" }, T.sim + 1.2);
rise("#s1", T.sim + 0.2); leave("#s1", T.sim + 1.15); rise("#s2", T.sim + 1.45); leave("#s2", T.out - 0.35);
tl.to("#sim", { scale: 0.5, y: 60, opacity: 0, filter: "blur(14px)", duration: 0.45, ease: "power3.in" }, T.out - 0.42).to("#simglow", { opacity: 0, duration: 0.3 }, T.out - 0.42);

/* ---- 4. the mark is a window: pull back from inside a feather ---- */
const win = $("#win"), hole = { s: 15, ax: 173, ay: 154, cx: 800, cy: 500 };
tl.fromTo(win, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, T.out - 0.06)
  .to(hole, { s: 1.25, ax: 220, ay: 228, duration: 1.45, ease: "expo.out" }, T.out)
  .fromTo("#win .plate", { transformOrigin: "0 0", ...look(1010, 400, 1.9) }, { ...look(760, 520, 0.62), duration: 2.1, ease: "power2.out" }, T.out)
  .to(hole, { s: 930 / 2140, cx: 335 + 220 * (930 / 2140), cy: 366 + 228 * (930 / 2140), duration: 0.85, ease: "power3.inOut" }, T.out + 1.3)
  .set("#lmark", { opacity: 0 }, T.out + 1.2).set(lock, { opacity: 1, x: 0, y: 0, scale: 1 }, T.out + 1.3)
  .fromTo("#lmark", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "sine.inOut", immediateRender: false }, T.out + 2.0)
  .to(win, { opacity: 0, duration: 0.35, ease: "sine.inOut" }, T.out + 2.15)
  .fromTo(letters, { opacity: 0, x: -50, filter: "blur(16px)" }, { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.85, ease: "power3.out", stagger: 0.04, immediateRender: false }, T.out + 1.9);
rise("#tag span", T.out + 2.2, 0.22);
tl.to("#veil", { opacity: 1, duration: 0.5, ease: "power2.inOut" }, T.end - 0.52);

tl.eventCallback("onUpdate", () => {
  const t = tl.time();
  if (t >= T.phone - 0.15 && t <= T.sim + 0.25) stage.frame(gl, t, FPS);
  if (t >= T.sim - 0.1 && t <= T.out + 0.1) drawSim((t - T.sim) * FPS);
  if (t >= T.out - 0.1) {
    win.style.webkitMaskSize = `${440 * hole.s}px ${456 * hole.s}px`;
    win.style.webkitMaskPosition = `${hole.cx - hole.ax * hole.s}px ${hole.cy - hole.ay * hole.s}px`;
  }
});
window.__timelines = window.__timelines || {};
window.__timelines.main = tl;
