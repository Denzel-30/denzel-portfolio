/* eslint-disable @typescript-eslint/no-unused-vars -- globals for the cut loaded after this file */
/* Shared by studio.js and rhythm.js: timelines, the simulator board, macro framing and lifted cards. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => gsap.utils.toArray(s);
const FPS = 60;
const tl = gsap.timeline({ paused: true }); // the one HyperFrames seeks
const gl = gsap.timeline({ paused: true }); // the 3D stage, sampled for motion blur
/** Centres a 1536 x 1024 plate shot on one of its points. */
const look = (x, y, s) => ({ scale: s, x: 800 - x * s, y: 500 - y * s });

const COUNT = 198;
const simFrames = Array.from({ length: COUNT }, (_, i) => {
  const im = new Image();
  im.src = `assets/sim/f_${String(i).padStart(3, "0")}.png`;
  $("#simframes").append(im);
  return im;
});
const simCtx = $("#sim").getContext("2d");
let shown = -1;
function drawSim(n) {
  const i = Math.max(0, Math.min(COUNT - 1, Math.round(n)));
  if (i === shown || !simFrames[i].complete) return;
  shown = i;
  simCtx.clearRect(0, 0, 1428, 960);
  simCtx.drawImage(simFrames[i], 0, 0, 1428, 960);
}

const DIGITIZE = [[83, 679, 617, 263], [70, 971, 642, 133], [70, 1121, 642, 134], [70, 1273, 642, 133]];
const AUTOMATE = [[70, 563, 642, 182], [70, 946, 642, 122], [70, 1073, 642, 116], [70, 1193, 642, 116], [70, 1312, 642, 122]];
/** Lifts screenshot rectangles off screen `index` to `spots` ({x, y, z} from the phone's centre). `out` sends them home, `cut` drops them on a hard cut. */
function lift(stage, index, rects, spots, { at, step, grow, out, cut, soft = 1 }) {
  const screen = stage.screens[index];
  gl.to(screen, { soft, duration: 0.6, ease: "power2.inOut" }, at);
  rects.forEach(([x, y, w, h], i) => {
    const c = stage.card(index, x, y, w, h, grow, 330), t = at + i * step;
    gl.set(c.state, { show: 1 }, t)
      .to(c.state, { ...spots[i], s: 1, duration: 1, ease: "power4.out" }, t)
      .to(c.state, { shadow: 1, duration: 0.5 }, t);
    if (cut) gl.set(c.state, { show: 0 }, cut);
    if (!out) return;
    gl.to(c.state, { ...c.home, shadow: 0, duration: 0.45, ease: "power3.inOut" }, out + i * 0.03).set(c.state, { show: 0 }, out + i * 0.03 + 0.45);
  });
  if (out) gl.to(screen, { soft: 0, duration: 0.4, ease: "power2.inOut" }, out + 0.1);
}
