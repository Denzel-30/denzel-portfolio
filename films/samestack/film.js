/* SameStack cover film. Everything on screen is a function of timeline time.
   `gl` drives the 3D stage and is sampled several times a frame for motion blur;
   `tl` drives everything else and is the timeline HyperFrames seeks. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => gsap.utils.toArray(s);
const FPS = 60;
const T = { eye: 1.35, mark: 2.55, phone: 4.35, auto: 8.15, sim: 11.45, bird: 14.75, out: 17.15, end: 20.6 };
const tl = gsap.timeline({ paused: true });
const gl = gsap.timeline({ paused: true });
gsap.set("#emblem, #halo, #simwrap, #bird, #birdglow, #big, #bigfade, #streak, #lockup, #veil", { opacity: 0 });

/* ---- 1. macro: light crosses the wing, then finds the eye ---- */
const macro = (id, from, to, at, dur) => tl.fromTo(`${id} .cam`, { transformOrigin: "0 0", ...from }, { ...to, duration: dur, ease: "none" }, at);
const look = (x, y, s) => ({ scale: s, x: 800 - x * s, y: 500 - y * s }); // centre the shot on a plate point
macro("#m1", look(1130, 330, 2.5), look(1075, 372, 2.24), 0, 1.75);
tl.fromTo("#m1", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, 0.02)
  .fromTo("#m1", { "--p": "20%" }, { "--p": "92%", duration: 1.65, ease: "sine.inOut" }, 0)
  .to("#m1", { opacity: 0, duration: 0.4, ease: "power2.in" }, T.eye - 0.2);
macro("#m2", look(440, 566, 2.62), look(490, 552, 2.3), T.eye, 1.6);
tl.fromTo("#m2", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, T.eye + 0.02)
  .fromTo("#m2", { "--x": "12%", "--r": "15%" }, { "--x": "34%", "--r": "27%", duration: 1.05, ease: "power2.inOut" }, T.eye)
  .fromTo("#iris", { opacity: 0, scale: 0.4 }, { opacity: 0.85, scale: 1, duration: 0.5, ease: "power2.out" }, T.eye + 0.5)
  .to("#iris", { opacity: 0.35, duration: 0.5, ease: "sine.inOut" }, T.eye + 1)
  .to("#m2", { opacity: 0, duration: 0.35, ease: "power2.in" }, T.mark - 0.2);

/* ---- 2. the mark: traced by light, filled with heat, then solid ---- */
$$("#trace path").forEach((p) => p.setAttribute("pathLength", 1));
const BLOBS = [ // colour, size, from, to (px in the 400 x 415 mark)
  ["#ff6200", 250, [230, 330], [120, 250]], ["#00d5d0", 300, [-60, -40], [70, 60]], ["#0b62d6", 280, [-90, 190], [30, 230]],
  ["#e9ffff", 130, [60, 40], [200, 190]], ["#ffb14a", 120, [330, 300], [210, 260]],
];
$$("#heat i").forEach((el, i) => {
  const [c, s, a, b] = BLOBS[i];
  Object.assign(el.style, { width: `${s}px`, height: `${s}px`, background: c });
  tl.fromTo(el, { x: a[0], y: a[1], scale: 0.7 }, { x: b[0], y: b[1], scale: 1.15, duration: 1.7, ease: "sine.inOut" }, T.mark);
});
tl.set("#emblem", { opacity: 1 }, T.mark)
  .fromTo("#emblem", { scale: 1.12 }, { scale: 1, duration: 1.35, ease: "power3.out" }, T.mark)
  .fromTo("#halo", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" }, T.mark + 0.15)
  .to("#trace path", { strokeDashoffset: 0, duration: 0.75, ease: "power2.inOut", stagger: 0.035 }, T.mark)
  .fromTo("#heat", { opacity: 0 }, { opacity: 1, duration: 0.55, ease: "power2.inOut" }, T.mark + 0.42)
  .to("#trace", { opacity: 0, duration: 0.5 }, T.mark + 0.85)
  .fromTo("#solid", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.inOut" }, T.mark + 1.02)
  // The camera passes through it.
  .to("#emblem", { scale: 9, x: 330, y: 120, duration: 0.62, ease: "power4.in" }, T.phone - 0.45)
  .to("#emblem", { opacity: 0, filter: "blur(24px)", duration: 0.26, ease: "power1.in" }, T.phone - 0.24)
  .to("#halo", { opacity: 0, scale: 2.2, duration: 0.5, ease: "power3.in" }, T.phone - 0.4);

/* ---- 3 and 4. the phone ---- */
const stage = buildStage($("#stage"), [$("#t1"), $("#t2")]);
const { phone, light, haze } = stage.state, [scr1, scr2] = stage.screens;
const TEAL = { r: 0, g: 0.3, b: 0.32 }, BLUE = { r: 0, g: 0.13, b: 0.36 };
gl.set(phone, { show: 1 }, T.phone - 0.12)
  .set(scr1, { alpha: 1 }, T.phone - 0.12)
  // Edge first: only the titanium catches light. Then it turns and pulls back.
  .fromTo(phone, { x: 40, y: -210, z: 1250, rx: 5, ry: -84, rz: 13 }, { x: 372, y: -26, z: 0, rx: 3, ry: -25, rz: 3.5, duration: 1.95, ease: "power3.inOut" }, T.phone - 0.1)
  .to(phone, { ry: -17, rz: 2.4, duration: 2.05, ease: "sine.inOut" }, T.phone + 1.85)
  .fromTo(light, { turn: 62, k: 0 }, { turn: 0, duration: 2.3, ease: "power2.inOut" }, T.phone - 0.1)
  .to(light, { k: 1, duration: 0.6, ease: "power2.out" }, T.phone - 0.1)
  .to(light, { turn: 14, duration: 1.4, ease: "sine.inOut" }, T.phone + 2.2)
  .fromTo(haze, { x: 0.72, y: 0.52, r: 0.5, k: 0, color: TEAL }, { k: 1.05, r: 0.78, duration: 1.7, ease: "power2.inOut" }, T.phone + 0.45)
  .fromTo(scr1, { on: 0 }, { on: 1, duration: 0.7, ease: "power2.inOut" }, T.phone + 0.8)
  .fromTo(scr1, { scroll: 0 }, { scroll: 330, duration: 1.25, ease: "power3.inOut" }, T.phone + 1.0)
  // Across to the other side for the second screen.
  .to(phone, { x: -350, ry: 23, rz: -3.2, duration: 1.25, ease: "power3.inOut" }, T.auto - 0.15)
  .to(phone, { ry: 15, rz: -2.2, duration: 1.95, ease: "sine.inOut" }, T.auto + 1.1)
  .to(light, { turn: 24, duration: 1.4, ease: "power2.inOut" }, T.auto - 0.15)
  .to(haze, { x: 0.27, duration: 1.25, ease: "power3.inOut" }, T.auto - 0.15)
  .to(haze.color, { ...BLUE, duration: 1.2, ease: "sine.inOut" }, T.auto - 0.1)
  // Falls away into the dark.
  .to(phone, { z: -5200, y: 260, x: 0, rx: 26, duration: 0.8, ease: "power3.in" }, T.sim - 0.6)
  .to(light, { k: 0, duration: 0.35, ease: "power1.in" }, T.sim - 0.2)
  .to(haze, { k: 0, duration: 0.6, ease: "power2.in" }, T.sim - 0.55)
  .set(phone, { show: 0 }, T.sim + 0.2)
  .set(phone, { show: 0 }, T.end);

/** Cards leave their place in the screen and stack in front of it. `ys` are from the phone's centre, up. */
function fan(index, screen, rects, ys, scroll, at, out, side, step) {
  gl.to(screen, { soft: 1, duration: 0.7, ease: "power2.inOut" }, at);
  rects.forEach(([x, y, w, h], i) => {
    const c = stage.card(index, x, y, w, h, 1.36, scroll), t = at + i * step, odd = i % 2;
    gl.set(c.state, { show: 1 }, t)
      .to(c.state, { x: side * (6 + odd * 22), y: ys[i], z: 112 + odd * 46, s: 1, rz: 0, duration: 1.15, ease: "power4.out" }, t)
      .to(c.state, { shadow: 1, duration: 0.6 }, t)
      .to(c.state, { x: c.home.x, y: c.home.y, z: c.home.z, s: c.home.s, shadow: 0, duration: 0.5, ease: "power3.inOut" }, out + i * 0.03)
      .set(c.state, { show: 0 }, out + i * 0.03 + 0.5);
  });
  gl.to(screen, { soft: 0, duration: 0.45, ease: "power2.inOut" }, out + 0.12);
}
fan(0, scr1, [[83, 679, 617, 263], [70, 971, 642, 133], [70, 1121, 642, 134], [70, 1273, 642, 133]],
  [188, 12, -114, -240], 330, T.phone + 2.05, T.auto - 0.45, -1, 0.1);
gl.set(scr2, { scroll: 330 }, 0).to(scr2, { alpha: 1, duration: 0.3, ease: "none" }, T.auto + 0.3).set(scr1, { alpha: 0 }, T.auto + 0.62);
fan(1, scr2, [[70, 563, 642, 182], [70, 946, 642, 122], [70, 1073, 642, 116], [70, 1193, 642, 116], [70, 1312, 642, 122]],
  [219, 85, -26, -137, -248], 330, T.auto + 1.05, T.sim - 0.55, 1, 0.14);

function heads(id, at, out) {
  const parts = $$(`${id} .eyebrow, ${id} .line`);
  tl.fromTo(parts, { opacity: 0, y: 34, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.95, ease: "power3.out", stagger: 0.13 }, at)
    .to(parts, { opacity: 0, y: -18, filter: "blur(10px)", duration: 0.4, ease: "power2.in", stagger: 0.03 }, out);
}
heads("#copy1", T.phone + 1.35, T.auto - 0.4);
heads("#copy2", T.auto + 0.75, T.sim - 0.6);

/* ---- 5. the live simulator under one pool of light ---- */
const COUNT = 198;
const frames = Array.from({ length: COUNT }, (_, i) => {
  const im = new Image();
  im.src = `assets/sim/f_${String(i).padStart(3, "0")}.png`;
  $("#simframes").append(im);
  return im;
});
const simCtx = $("#sim").getContext("2d");
let shown = -1;
function drawSim(t) {
  const i = Math.max(0, Math.min(COUNT - 1, Math.round((t - T.sim) * FPS)));
  if (i === shown || !frames[i].complete) return;
  shown = i;
  simCtx.clearRect(0, 0, 1428, 960);
  simCtx.drawImage(frames[i], 0, 0, 1428, 960);
}
tl.fromTo("#simwrap", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, T.sim - 0.05)
  .fromTo("#simwrap", { "--lx": "50%" }, { "--lx": "34%", duration: 1.2, ease: "sine.inOut" }, T.sim)
  .to("#simwrap", { "--lx": "66%", duration: 1.45, ease: "sine.inOut" }, T.sim + 1.25)
  .fromTo("#sim", { scale: 1.42, y: 150 }, { scale: 1, y: 0, duration: 1.5, ease: "power4.out" }, T.sim - 0.05)
  .to("#sim", { scale: 1.05, duration: 1.4, ease: "sine.in" }, T.sim + 1.45)
  .to("#simwrap", { opacity: 0, duration: 0.42, ease: "power2.in" }, T.bird - 0.42)
  .fromTo("#sc1", { opacity: 0, y: 34, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }, T.sim + 0.12)
  .to("#sc1", { opacity: 0, y: -18, filter: "blur(10px)", duration: 0.35, ease: "power2.in" }, T.sim + 1.12)
  .fromTo("#sc2", { opacity: 0, y: 34, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }, T.sim + 1.42)
  .to("#sc2", { opacity: 0, filter: "blur(10px)", duration: 0.35, ease: "power2.in" }, T.bird - 0.42);

/* ---- 6. the kingfisher crosses and the word lights up behind it ---- */
const bird = $("#bird"), paintBird = buildKingfisher(bird), flap = { p: 0 };
tl.set("#bird, #big, #bigfade", { opacity: 1 }, T.bird)
  .fromTo("#birdglow", { opacity: 0, x: 500 }, { opacity: 1, x: 0, duration: 1.2, ease: "power3.out" }, T.bird)
  .fromTo("#big", { "--w": "112%" }, { "--w": "-4%", duration: 1.35, ease: "power2.inOut" }, T.bird + 0.05)
  .fromTo("#big", { scale: 1.07 }, { scale: 1, duration: 2.3, ease: "power3.out" }, T.bird)
  .fromTo(bird, { x: 1180, y: -210, scale: 1.32, rotation: -9, transformOrigin: "50% 40%" }, { x: 34, y: -74, scale: 0.96, rotation: 0, duration: 1.55, ease: "power3.out" }, T.bird)
  .fromTo(flap, { p: Math.PI * 0.2 }, { p: Math.PI * 6.3, duration: 3, ease: "none" }, T.bird)
  .to(bird, { x: -1750, y: -300, scale: 1.2, rotation: 6, duration: 0.85, ease: "power3.in" }, T.out - 0.62)
  .to("#birdglow, #big, #bigfade", { opacity: 0, duration: 0.45, ease: "power2.in" }, T.out - 0.42);

/* ---- 7. its wake becomes the light that lights the logo ---- */
const tag = $("#tag");
tag.innerHTML = "Same tools. Smarter work.".split(" ").map((w, i, a) => `<span class="w">${w}${i < a.length - 1 ? " " : ""}</span>`).join("");
const letters = "#lockup .letter", feathers = "#lmark .feather";
tl.fromTo("#streak", { opacity: 0, scaleX: 0.25, x: 500 }, { opacity: 1, scaleX: 1, x: -60, duration: 0.42, ease: "power3.out" }, T.out - 0.2)
  .to("#streak", { scaleX: 0.1, scaleY: 0.5, x: -350, duration: 0.5, ease: "power3.inOut" }, T.out + 0.2)
  .to("#streak", { opacity: 0, duration: 0.3, ease: "power2.in" }, T.out + 0.45)
  .set("#lockup", { opacity: 1 }, T.out + 0.4)
  .fromTo("#lmark", { filter: "brightness(3) blur(16px)" }, { filter: "brightness(1) blur(0px)", duration: 0.9, ease: "power3.out" }, T.out + 0.45)
  .fromTo(feathers, { opacity: 0, scale: 0.86, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out", stagger: 0.025 }, T.out + 0.45)
  .fromTo(letters, { opacity: 0, x: -46, filter: "blur(16px)" }, { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.95, ease: "power3.out", stagger: 0.045 }, T.out + 0.62)
  .fromTo("#halo", { opacity: 0, scale: 0.8 }, { opacity: 0.6, scale: 1.15, duration: 1.4, ease: "power2.out", immediateRender: false }, T.out + 0.5)
  .fromTo("#sheen", { "--g": "-20%" }, { "--g": "120%", duration: 1.3, ease: "sine.inOut" }, T.out + 1.35)
  .fromTo("#tag .w", { opacity: 0, y: 16, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: "power3.out", stagger: 0.12 }, T.out + 1.25)
  .to("#veil", { opacity: 1, duration: 0.55, ease: "power2.inOut" }, T.end - 0.6);

tl.eventCallback("onUpdate", () => {
  const t = tl.time();
  const staged = t >= T.phone - 0.3 && t <= T.sim + 0.3;
  $("#stage").style.opacity = staged ? 1 : 0;
  if (staged) stage.frame(gl, t, FPS);
  if (t >= T.sim - 0.2 && t <= T.bird) drawSim(t);
  if (t >= T.bird - 0.1 && t <= T.out + 0.5) paintBird(0, true, flap.p, 1);
});

window.__timelines = window.__timelines || {};
window.__timelines.main = tl;
