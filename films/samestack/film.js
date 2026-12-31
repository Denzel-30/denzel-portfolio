/* SameStack cover film. Everything on screen is a function of timeline time. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => gsap.utils.toArray(s);
const S = 494 / 780; // phone glass px per screenshot px

function split(el, text, by) {
  el.innerHTML = text.split(by).map((w, i, a) => `<span class="w">${w}${by && i < a.length - 1 ? " " : ""}</span>`).join("");
  return el.children;
}

/** Cuts a card out of a screenshot, laid out at its lifted size so it stays sharp. */
function lift(img, x, y, w, h, grow, scroll) {
  const k = S * grow, d = document.createElement("div");
  d.className = "lift abs";
  Object.assign(d.style, {
    width: `${w * k}px`, height: `${h * k}px`,
    left: `${13 + (x + w / 2) * S - (w * k) / 2}px`, top: `${13 + (y - scroll + h / 2) * S - (h * k) / 2}px`,
    backgroundImage: `url(assets/${img})`, backgroundSize: `${780 * k}px auto`, backgroundPosition: `${-x * k}px ${-y * k}px`,
  });
  $("#rig").append(d);
  gsap.set(d, { scale: 1 / grow, opacity: 0 });
  d.home = { x: 13 + (x + w / 2) * S, y: 13 + (y - scroll + h / 2) * S };
  return d;
}

const tl = gsap.timeline({ paused: true });
const T = { phone: 2.15, auto: 5.45, sim: 8.3, bird: 11.35, end: 13.35 };

/* ---- grounds ---- */
gsap.set("#g-petrol, #g-orange", { opacity: 0 });
tl.to("#g-petrol", { opacity: 1, duration: 0.55, ease: "power2.inOut" }, T.phone)
  .fromTo("#g-petrol", { scale: 1.25, x: 160 }, { scale: 1.25, x: -160, duration: 9.4, ease: "none" }, T.phone)
  .set("#g-orange", { opacity: 1 }, T.bird) // a hard cut, at the fastest frame of the zoom
  .set("#g-petrol", { opacity: 0 }, T.bird + 0.3)
  .fromTo("#g-orange", { scale: 1.5 }, { scale: 1.05, duration: 2, ease: "power3.out" }, T.bird)
  .to("#g-orange", { opacity: 0, duration: 0.45, ease: "power2.inOut" }, T.end);

/* ---- 1. logo: feathers gather, letters rise one after another ---- */
const FEATHERS = "#lmark .feather", LETTERS = "#lockup .letter";
tl.fromTo(FEATHERS, { opacity: 0, x: (i) => -170 + i * 14, y: (i) => -120 + i * 34, scale: 0.7, transformOrigin: "50% 50%" },
    { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.95, ease: "expo.out", stagger: 0.035 }, 0)
  .fromTo(LETTERS, { opacity: 0, y: 90, filter: "blur(14px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.75, ease: "power3.out", stagger: 0.055 }, 0.32)
  .to(LETTERS, { opacity: 0, y: -40, filter: "blur(10px)", duration: 0.3, ease: "power2.in", stagger: 0.012 }, T.phone - 0.12)
  .fromTo("#lockup", { x: 0, y: 0, scale: 1 }, { x: -208, y: -312, scale: 0.4474, transformOrigin: "0 0", duration: 0.7, ease: "power3.inOut" }, T.phone - 0.05)
  .to("#lmark", { opacity: 0, duration: 0.22 }, T.phone + 0.2)
  .fromTo("#chip", { opacity: 0, x: 208, y: 312, scale: 2.235 }, { x: 0, y: 0, scale: 1, transformOrigin: "0 0", duration: 0.7, ease: "power3.inOut" }, T.phone - 0.05)
  .to("#chip", { opacity: 1, duration: 0.22 }, T.phone + 0.2);

/* ---- 2 and 3. the phone, with cards lifting out of it ---- */
const Y1 = 330, Y2 = 330;
gsap.set("#scr2", { opacity: 0, y: -Y2 * S });
gsap.set("#rig", { y: 1150, rotationX: 24, rotationY: -26, rotationZ: 9 });
tl.to("#rig", { y: 0, rotationX: 7, rotationY: -15, rotationZ: 4, duration: 1.15, ease: "expo.out" }, T.phone + 0.25)
  .to("#rig", { rotationY: -9, rotationZ: 2.5, duration: 1.9, ease: "sine.inOut" }, T.phone + 1.4)
  .to("#rig", { rotationY: 13, rotationZ: -3, x: 24, duration: 0.8, ease: "power3.inOut" }, T.auto)
  .to("#rig", { rotationY: 8, rotationZ: -2, duration: 1.65, ease: "sine.inOut" }, T.auto + 0.8)
  .to("#rig", { y: 1250, rotationX: 20, rotationZ: -10, duration: 0.5, ease: "power3.in" }, T.sim - 0.35)
  .fromTo("#scr1", { y: 0 }, { y: -Y1 * S, duration: 0.95, ease: "power3.inOut" }, T.phone + 0.55);

const GROW = 1.3;
const dim = (id, at) => tl.fromTo(id, { filter: "blur(0px) brightness(1)" }, { filter: "blur(7px) brightness(0.62)", duration: 0.5, ease: "power2.inOut" }, at);

function heads(id, at, out) {
  const lines = $$(`${id} .line`);
  tl.fromTo(`${id} .eyebrow`, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, at)
    .fromTo(lines, { opacity: 0, y: 70, filter: "blur(16px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.65, ease: "power4.out", stagger: 0.11 }, at + 0.08)
    .to([`${id} .eyebrow`, ...lines], { opacity: 0, x: -90, filter: "blur(12px)", duration: 0.28, ease: "power2.in", stagger: 0.03 }, out);
}
heads("#copy1", T.phone + 0.62, T.auto - 0.15);
heads("#copy2", T.auto + 0.35, T.sim - 0.4);

/** Cards leave their place in the screen and stack at `ys` (rig px), in front of it. */
function fan(cards, ys, at, { step = 0.09, out }) {
  cards.forEach((c, i) => {
    const t = at + i * step, side = i % 2 ? 1 : -1;
    tl.set(c, { opacity: 1 }, t)
      .to(c, { scale: 1, x: 260 - c.home.x + side * 16 - 34, y: ys[i] - c.home.y, z: 120 + (i % 2) * 40, rotationZ: side * 0.9, duration: 0.85, ease: "expo.out" }, t)
      .to(c, { x: "-=1500", rotationZ: -7, duration: 0.5, ease: "power3.in" }, out + i * 0.035);
  });
}
const d = "service-digitize.webp", a = "service-automate.webp";
const inbox = [lift(d, 83, 679, 617, 263, GROW, Y1), lift(d, 70, 971, 642, 133, GROW, Y1), lift(d, 70, 1121, 642, 134, GROW, Y1), lift(d, 70, 1273, 642, 133, GROW, Y1)];
dim("#scr1", T.phone + 1.5);
tl.to("#glass", { backgroundColor: "#9e9890", duration: 0.5, ease: "power2.inOut" }, T.phone + 1.5);
fan(inbox, [240, 440, 580, 720], T.phone + 1.5, { out: T.auto - 0.3 });

tl.set("#scr2", { opacity: 1 }, T.auto + 0.12);
dim("#scr2", T.auto + 0.75);
const run = [lift(a, 70, 563, 642, 182, GROW, Y2), lift(a, 70, 946, 642, 122, GROW, Y2), lift(a, 70, 1073, 642, 116, GROW, Y2), lift(a, 70, 1193, 642, 116, GROW, Y2), lift(a, 70, 1312, 642, 122, GROW, Y2)];
fan(run, [200, 356, 474, 592, 712], T.auto + 0.75, { step: 0.17, out: T.sim - 0.42 });

/* ---- 4. the live simulator: tangle, then one route ---- */
const frames = Array.from({ length: 99 }, (_, i) => {
  const im = new Image();
  im.src = `assets/sim/f_${String(i).padStart(3, "0")}.png`;
  $("#simframes").append(im);
  return im;
});
const simCtx = $("#sim").getContext("2d");
let shown = -1;
function drawSim(t) {
  const i = Math.max(0, Math.min(98, Math.round((t - T.sim) * 30)));
  if (i === shown || !frames[i].complete) return;
  shown = i;
  simCtx.clearRect(0, 0, 1428, 960);
  simCtx.drawImage(frames[i], 0, 0, 1428, 960);
}
gsap.set("#sim", { opacity: 0 });
tl.set("#sim", { opacity: 1 }, T.sim)
  .fromTo("#sim", { y: 1000, scale: 1.25 }, { y: 0, scale: 1, duration: 0.9, ease: "expo.out" }, T.sim)
  .to("#sim", { scale: 2.8, y: 240, duration: 0.4, ease: "power3.in" }, T.bird - 0.4)
  .set("#sim", { opacity: 0 }, T.bird)
  .to("#chip", { opacity: 0, duration: 0.25 }, T.sim - 0.2)
  .fromTo("#sc1", { opacity: 0, y: 60, filter: "blur(16px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "power4.out" }, T.sim + 0.18)
  .to("#sc1", { opacity: 0, y: -50, filter: "blur(12px)", duration: 0.24, ease: "power2.in" }, T.sim + 1.25)
  .fromTo("#sc2", { opacity: 0, y: 60, filter: "blur(16px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "power4.out" }, T.sim + 1.45)
  .to("#sc2", { opacity: 0, filter: "blur(12px)", duration: 0.22, ease: "power2.in" }, T.bird - 0.25);

/* ---- 5. the kingfisher in front of the word ---- */
const big = split($("#big"), "SMARTER", "");
tl.fromTo(big, { opacity: 0, x: (i) => 520 + i * 190, z: 520, rotationY: -48, rotationZ: 8 },
    { opacity: 1, x: 0, z: 0, rotationY: 0, rotationZ: 0, duration: 0.8, ease: "expo.out", stagger: 0.03 }, T.bird + 0.06)
  .to(big, { opacity: 0, y: -60, filter: "blur(14px)", duration: 0.32, ease: "power2.in", stagger: 0.012 }, T.end - 0.12);
const bird = $("#bird"), paintBird = buildKingfisher(bird);
gsap.set(bird, { opacity: 0 });
tl.set(bird, { opacity: 1 }, T.bird)
  .fromTo(bird, { x: 420, y: -330, scale: 1.75, rotation: -7 }, { x: 40, y: -90, scale: 0.94, rotation: 0, transformOrigin: "50% 40%", duration: 1.15, ease: "expo.out" }, T.bird)
  .to(bird, { x: -1750, y: -330, rotation: 7, duration: 0.75, ease: "power2.in" }, T.end - 0.3);
const flap = { p: Math.PI * 0.25 };
tl.fromTo(flap, { p: Math.PI * 0.25 }, { p: Math.PI * 7.2, duration: 2.6, ease: "none" }, T.bird);

/* ---- 6. home again, then clear to plain ivory so the loop has no seam ---- */
const words = [...split($("#tag"), "Same tools. Smarter work.", " ")];
tl.set("#lockup", { x: 0, y: 0, scale: 1 }, T.end)
  .set("#lmark", { opacity: 1 }, T.end)
  .fromTo(FEATHERS, { opacity: 0, x: (i) => 260 - i * 12, y: (i) => 60 - i * 10, scale: 0.7 }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.6, ease: "expo.out", stagger: 0.02, immediateRender: false }, T.end + 0.12)
  .fromTo(LETTERS, { opacity: 0, y: 70, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5, ease: "power3.out", stagger: 0.03, immediateRender: false }, T.end + 0.25)
  .fromTo(words, { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.35, stagger: 0.08, ease: "power2.out" }, T.end + 0.55)
  .to(["#lockup", "#tag"], { opacity: 0, duration: 0.22, ease: "power1.in" }, 15.12);

tl.eventCallback("onUpdate", () => {
  const t = tl.time();
  drawSim(t);
  if (t >= T.bird - 0.1 && t <= T.end + 0.6) paintBird(0, true, flap.p, 1);
});

window.__timelines = window.__timelines || {};
window.__timelines.main = tl;
