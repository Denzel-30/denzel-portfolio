/* "Rhythm" cut: hard cuts on a 0.4 s beat, one idea a shot. The ground changes at most once a beat,
   which keeps it well under three flashes a second. */
const B = 0.4;
const shot = (id, a, b) => tl.set(id, { opacity: 1 }, a * B).set(id, { opacity: 0 }, b * B);
/** Lands big and settles, so each cut hits. */
const punch = (el, at, from = 1.16, dur = 0.5) => tl.fromTo(el, { scale: from }, { scale: 1, duration: dur, ease: "expo.out" }, at * B);

shot("#a1", 0.5, 1.5); punch("#a1", 0.5);
shot("#a2", 1.5, 3); punch("#a2", 1.5);

shot("#icons", 3, 6.5);
["slack", "gmail", "hubspot", "notion", "googledrive", "airtable", "zapier"].forEach((name, i) => {
  const d = document.createElement("div");
  d.className = "icon"; d.id = `i${i}`; d.innerHTML = ICONS[name];
  $("#icons").append(d);
  shot(d, 3 + i / 2, 3.5 + i / 2); punch(d, 3 + i / 2, 1.3, 0.3);
});

/* Nine copy-pastes, until someone says stop. */
shot("#grid", 6.5, 11.5);
$$(".cell").forEach((c, i) => { tl.set(c, { opacity: 1 }, (6.5 + i / 2) * B); punch(c, 6.5 + i / 2, 1.25, 0.3); });
shot("#enough", 11.5, 13.5); punch("#enough .word", 11.5, 1.35, 0.6);

/* Silence, then the bird. */
const macro = (id, a, b, from, to) => { shot(id, a, b); tl.fromTo(`${id} .plate`, { transformOrigin: "0 0", ...from }, { ...to, duration: (b - a) * B, ease: "power2.out" }, a * B); };
macro("#m1", 14, 15.25, look(330, 610, 3), look(420, 575, 2.7));
macro("#m2", 15.25, 16.25, look(1180, 300, 2.7), look(1080, 370, 2.4));
macro("#m3", 16.25, 17.5, look(800, 520, 1.25), look(790, 520, 1.04));

/* The phone, on a colour a shot. */
const stage = buildStage($("#stage"), [$("#t1"), $("#t2")]);
const { phone, light, haze } = stage.state, [scr1, scr2] = stage.screens;
const P1 = 17.5 * B, P2 = 22 * B, SIM = 26.5, FLY = 31.5, END = 35;
const rgb = (hex) => { const n = parseInt(hex, 16); return { r: (n >> 16) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }; };
gl.set([scr1, scr2], { scroll: 330 }, 0).set(haze, { k: 0.75, r: 0.75 }, 0).set(phone, { show: 1 }, 0)
  .set(scr1, { alpha: 1 }, 0).set(haze.ground, rgb("00a3a4"), 0).set(haze.color, rgb("16d2cf"), 0).set(haze, { x: 0.72 }, 0)
  .fromTo(phone, { x: 420, y: -40, z: 260, rx: 6, ry: -190, rz: 14 }, { x: 370, y: -20, z: -60, rx: 2, ry: -20, rz: 4, duration: 0.95, ease: "expo.out" }, P1)
  .to(phone, { ry: -14, rz: 3, duration: 0.85, ease: "none" }, P1 + 0.95)
  .fromTo(light, { turn: 60 }, { turn: 14, duration: 1.2, ease: "power3.out" }, P1)
  .set(scr1, { alpha: 0 }, P2).set(scr2, { alpha: 1 }, P2).set(haze.ground, rgb("003f86"), P2).set(haze.color, rgb("0a74d8"), P2).set(haze, { x: 0.28 }, P2)
  .fromTo(phone, { x: -420, y: -40, z: 260, rx: 6, ry: 190, rz: -14 }, { x: -370, y: -20, z: -60, rx: 2, ry: 20, rz: -4, duration: 0.95, ease: "expo.out", immediateRender: false }, P2)
  .to(phone, { ry: 14, rz: -3, duration: 0.85, ease: "none" }, P2 + 0.95)
  .fromTo(light, { turn: -60 }, { turn: 24, duration: 1.2, ease: "power3.out", immediateRender: false }, P2);
const stack = (ys, side) => ys.map((y, i) => ({ x: side * (6 + (i % 2) * 22), y, z: 112 + (i % 2) * 46 }));
lift(stage, 0, DIGITIZE, stack([188, 12, -114, -240], -1), { at: P1 + 0.4, step: 0.07, grow: 1.36, soft: 0.8, cut: P2 });
lift(stage, 1, AUTOMATE, stack([219, 85, -26, -137, -248], 1), { at: P2 + 0.4, step: 0.07, grow: 1.36, soft: 0.8 });
shot("#p1", 17.5, 22); punch("#p1 .side", 17.5, 1.2, 0.6);
shot("#p2", 22, SIM); punch("#p2 .side", 22, 1.2, 0.6);
tl.set("#stage", { opacity: 0 }, 0).set("#stage", { opacity: 1 }, P1).set("#stage", { opacity: 0 }, SIM * B);

shot("#board", SIM, FLY); punch("#board .word", SIM, 1.2, 0.6); punch("#sim", SIM, 1.35, 0.8);

const paintBird = buildKingfisher($("#bird")), flap = { p: 0 };
shot("#fly", FLY, END); punch("#fly .word", FLY, 1.2, 0.6);
tl.fromTo("#bird", { x: 1050, y: -160, scale: 1.25, rotation: -8, transformOrigin: "50% 40%" }, { x: 40, y: 0, scale: 1, rotation: 0, duration: 0.8, ease: "power4.out" }, FLY * B)
  .fromTo(flap, { p: Math.PI * 0.2 }, { p: Math.PI * 3.4, duration: 1.4, ease: "none" }, FLY * B)
  .to("#bird", { x: -1700, y: -260, duration: 0.5, ease: "power3.in" }, END * B - 0.5);

shot("#end", END, 39.5); punch("#lockup", END, 1.3, 0.7);
tl.fromTo("#tag", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, (END + 1) * B);

tl.eventCallback("onUpdate", () => {
  const t = tl.time();
  // On a cut the shutter closes, so the last shot never bleeds into the next.
  const cut = Math.min(Math.abs(t - P1), Math.abs(t - P2)) < 1.5 / FPS;
  if (t >= P1 - 0.05 && t <= SIM * B) stage.frame(gl, t, FPS, cut ? 0 : 0.62);
  if (t >= SIM * B - 0.05 && t <= FLY * B) drawSim(76 + (t - SIM * B) * 64);
  if (t >= FLY * B - 0.05 && t <= END * B) paintBird(0, true, flap.p, 1);
});
window.__timelines = window.__timelines || {};
window.__timelines.main = tl;
