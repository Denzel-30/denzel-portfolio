/* A cup is whisked; orders pile up in chat; then the order goes ahead: pick, time, pay, confirm, receipt.
   At the end every piece of it drops into the bowl and is whisked into the logo. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => gsap.utils.toArray(s);
const tl = gsap.timeline({ paused: true }); // the one HyperFrames seeks
const T = { chat: 3.65, order: 6.75, time: 10.75, shop: 14.15, sum: 17.95, name: 22.05, end: 25.6 };
gsap.set(".title, #tap, #word, #tag span, #veil", { opacity: 0 });

const beat = (el, at, out) => tl.fromTo(el, { opacity: 0, y: 36, filter: "blur(13px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "power3.out" }, at)
  .to(el, { opacity: 0, y: -20, filter: "blur(12px)", duration: 0.24, ease: "power2.in" }, out);
const add = (cls, html, id) => { const d = document.createElement("div"); d.className = cls; if (id) d.id = id; d.innerHTML = html; $("#cards").append(d); return d; };
const PIC = [1, 2, 3].map((i) => `background-image: url(assets/drink-${i}.png)`);

/* ---- the bowl. Same parts and moves as the site's loader, but every frame is a pure function of time ---- */
const PIVOT = "1480 640", OUT = { x: 330, y: -430 };
const hand = { ...OUT, r: 18, on: 0 }, stir = { a: 0 }, sweep = { t: 0, laps: 3.5 };
gsap.set(".b-froth, .b-weave path, .b-spoon, .b-grains circle, .b-ripple, .b-steam path, .b-bubbles circle", { opacity: 0 });
gsap.set(".b-mound", { opacity: 0, scale: 0.4, transformOrigin: "50% 100%" });
gsap.set(".b-ripple", { transformOrigin: "50% 50%" });
gsap.set(".b-bubbles circle", { scale: 0, transformOrigin: "50% 50%" });
gsap.set(".b-steam path", { transformOrigin: "50% 100%" });
gsap.set(".b-fill", { attr: { y: 1454, height: 0 } });
const level = (k, at, duration, ease = "power1.inOut") => tl.to(".b-fill", { attr: { y: 1454 - 738 * k, height: 738 * k }, duration, ease }, at);
const ripple = (at) => $$(".b-ripple").forEach((r, i) => tl.fromTo(r, { opacity: 0.55, scale: 0.12 }, { opacity: 0, scale: 1.05, duration: 0.7, ease: "power2.out", immediateRender: false }, at + i * 0.14));
const whisk = (at, seconds, laps, dip = 0.42) => { // in, a run of figure eights, and it stays in the bowl, as in the logo
  tl.set(hand, { ...OUT, r: 18 }, at).set(sweep, { t: 0, laps }, at).to(hand, { on: 1, duration: 0.15, ease: "none" }, at)
    .to(hand, { x: 0, y: 0, duration: dip, ease: "back.out(1.4)" }, at).to(hand, { r: 0, duration: dip, ease: "power3.out" }, at)
    .to(stir, { a: 1, duration: 0.35, ease: "power1.out" }, at + dip - 0.16)
    .to(sweep, { t: 1, duration: seconds, ease: "none" }, at + dip)
    .fromTo(".b-froth", { opacity: 0 }, { opacity: 1, duration: seconds, ease: "power1.in", immediateRender: false }, at + dip)
    .to(stir, { a: 0, duration: 0.7, ease: "power2.out" }, at + dip + seconds);
  const done = at + dip + seconds;
  $$(".b-bubbles circle").forEach((b, i) => tl.fromTo(b, { scale: 0, opacity: 0, y: 0 }, { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(3)", immediateRender: false }, done - 0.25 + i * 0.06)
    .to(b, { scale: 1.45, opacity: 0, y: -36, duration: 0.22, ease: "power2.out" }, done + 0.02 + i * 0.06));
  steam(done);
};
const steam = (at) => $$(".b-steam path").forEach((s, i) => tl.fromTo(s, { opacity: 0, y: 0, scaleX: 0.7 }, { opacity: 0.5, duration: 0.3, ease: "sine.out", immediateRender: false }, at + i * 0.14)
  .to(s, { y: -230 - i * 40, scaleX: 1.25, duration: 1.15, ease: "sine.out" }, at + i * 0.14).to(s, { opacity: 0, duration: 0.6, ease: "sine.in" }, at + 0.55 + i * 0.14));
const strokeAt = (t) => { // slow at both ends, quick through the middle
  const th = (t - Math.sin(2 * Math.PI * t) / (2 * Math.PI * 1.6)) * sweep.laps * Math.PI * 2, swell = Math.sin(Math.PI * Math.min(1, Math.max(0, t))) ** 0.4;
  return { x: 96 * swell * Math.sin(th), y: -20 * swell * Math.abs(Math.sin(2 * th)), r: -5.5 * swell * Math.cos(th) };
};
const RINGS = [[0.32, 0], [0.56, 1.9], [0.8, 3.7]], weave = $$(".b-weave path"), N = 28;
const paintBowl = () => {
  const s = strokeAt(sweep.t), late = strokeAt(sweep.t - 0.04), phase = tl.time() * 6.3, a = stir.a;
  gsap.set(".b-bob", { x: hand.x + s.x, y: hand.y + s.y, opacity: hand.on });
  gsap.set(".b-whisk", { rotation: hand.r + s.r, svgOrigin: PIVOT });
  gsap.set(".b-liquid", { x: late.x * 0.3, rotation: late.x * -0.01, svgOrigin: "1004 1085" });
  weave.forEach((path, i) => {
    const [scale, off] = RINGS[i], pts = [];
    for (let k = 0; k < N; k++) {
      const t = (k / N) * Math.PI * 2, x = 1004 + 744 * scale * Math.cos(t), wake = Math.exp(-(((x - 1000 - s.x) / 230) ** 2));
      const r = 1 + a * (0.05 * Math.sin(3 * t + phase * 1.7 + off) + 0.03 * Math.sin(5 * t - phase * 2.2 + off * 1.3)) + a * 0.1 * wake * Math.sin(phase * 2.6 + off);
      pts.push([1004 + 744 * scale * r * Math.cos(t), 1085 + 368.6 * scale * r * Math.sin(t)]);
    }
    let d = `M${pts[0]}`;
    for (let k = 0; k < N; k++) {
      const [p, q, u, v] = [pts[(k + N - 1) % N], pts[k], pts[(k + 1) % N], pts[(k + 2) % N]];
      d += `C${q[0] + (u[0] - p[0]) / 6} ${q[1] + (u[1] - p[1]) / 6} ${u[0] - (v[0] - q[0]) / 6} ${u[1] - (v[1] - q[1]) / 6} ${u[0]} ${u[1]}`;
    }
    path.setAttribute("d", d + "Z");
    path.style.opacity = a * (0.55 - i * 0.1);
  });
};

/* ---- 1. one cup, made properly ---- */
tl.fromTo("#bowl", { x: 0, y: 190, scale: 0.86, opacity: 0 }, { y: 120, scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.05)
  .fromTo(".b-spoon", { opacity: 0, x: -660, y: -240, rotation: -6, svgOrigin: "214 406" }, { opacity: 1, x: 0, y: 0, duration: 0.34, ease: "power3.out" }, 0.3)
  .to(".b-spoon", { rotation: 34, duration: 0.28, ease: "power2.inOut" }, 0.6)
  .to(".b-spoon", { rotation: 26, duration: 0.09, ease: "sine.inOut", yoyo: true, repeat: 3 }, 0.88)
  .to(".b-spoon", { x: -660, y: -240, rotation: -6, opacity: 0, duration: 0.32, ease: "power2.in" }, 1.18);
$$(".b-grains circle").forEach((g, i) => {
  const t = 0.68 + i * 0.035, drift = ((i % 3) - 1) * (16 + i * 4);
  tl.fromTo(g, { y: -640, x: -drift }, { y: 0, x: drift, duration: 0.34 + (i % 4) * 0.03, ease: "power2.in" }, t).to(g, { opacity: 0.9, duration: 0.06, ease: "none" }, t).to(g, { opacity: 0, duration: 0.1, ease: "none" }, t + 0.32 + (i % 4) * 0.03);
});
tl.to(".b-mound", { opacity: 1, scale: 1, duration: 0.46, ease: "power2.out" }, 0.85)
  .fromTo(".b-jet", { attr: { y: -280, height: 0 } }, { attr: { y: -280, height: 1460 }, duration: 0.26, ease: "power2.in" }, 1.35)
  .to(".b-jet", { attr: { y: 1180, height: 0 }, duration: 0.28, ease: "power2.in" }, 1.8)
  .to(".b-mound", { opacity: 0, scale: 0.5, duration: 0.3, ease: "power1.in" }, 1.45);
level(1, 1.42, 0.6); ripple(1.6);
whisk(1.95, 0.95, 3);
beat("#a1", 0.25, 1.55); beat("#a2", 1.85, T.chat - 0.05);

/* ---- 2. then the orders come in, all at once ---- */
const CHAT = [ // text, x, y from centre (chat boxes are placed by their middle), tilt, sent by the shop
  ["Hi! 2 Classic please", -470, -190, -3], ["And 1 Spanish", -500, 20, 2], ["Pickup at 3:30?", 480, -120, 3], ["That’s ₱620", 510, 80, -2, 1],
  ["Paid! Ref 1234567890", -400, 235, -2], ["Is it confirmed?", 420, 270, 3], ["Checking…", 80, 395, -1, 1], ["Hello?", -130, -205, 4], ["Did you get it?", 250, 150, -4],
];
const chats = CHAT.map(([text, x, y, r, out], i) => {
  const c = add(`card chat${out ? " out" : ""}`, text), at = T.chat + 0.2 + 1.75 * (1 - (1 - i / 9) ** 1.7); // faster and faster
  gsap.set(c, { xPercent: -50, yPercent: -50 });
  tl.fromTo(c, { x: x * 1.12, y: y + 90, scale: 0.4, rotation: r * 3, opacity: 0, filter: "blur(8px)" }, { x, y, scale: 1, rotation: r, opacity: 1, filter: "blur(0px)", duration: 0.42, ease: "back.out(1.5)" }, at)
    .to(c, { x: 0, y: 40, scale: 0.08, rotation: -r * 6, filter: "blur(5px)", duration: 0.42, ease: "power3.in" }, T.order - 0.42 + i * 0.02)
    .to(c, { opacity: 0, duration: 0.06, ease: "none" }, T.order - 0.04 + i * 0.02);
  return at;
});
tl.to("#bowl", { y: 70, scale: 0.62, duration: 0.8, ease: "power3.inOut" }, T.chat - 0.1);
chats.slice(3).forEach((at) => tl.to("#bowl", { rotation: 2.4, duration: 0.05, ease: "power1.out" }, at + 0.1).to("#bowl", { rotation: 0, duration: 0.16, ease: "power2.inOut" }, at + 0.15));
beat("#b1", T.chat + 0.2, T.order - 0.35);

/* ---- 3. order ahead: the same three cups, now a tap each ---- */
const tap = $("#tap"), press = (at, x, y, el) => {
  tl.to(tap, { x, y, opacity: 1, duration: 0.42, ease: "power3.inOut" }, at - 0.44).to(tap, { scale: 0.74, duration: 0.09, ease: "power2.in" }, at - 0.09).to(tap, { scale: 1, duration: 0.28, ease: "power2.out" }, at)
    .to(el, { scale: 0.94, duration: 0.09, ease: "power2.in" }, at - 0.09).to(el, { scale: 1, duration: 0.45, ease: "back.out(3)" }, at);
};
const DRINK = [["Meet Classic Matcha", 200], ["Meet Spanish Matcha", 220], ["Meet Ichigo Matcha", 230]];
const drinks = DRINK.map(([name, price], i) => {
  const d = add("card drink", `<div class="pic" style="${PIC[i]}"></div><b>${name}</b><i>₱${price}</i><div class="buy"><div class="add">Add to cart</div><div class="step"><span>−</span><span class="n"><span>1</span><span class="two">2</span></span><span>+</span></div></div>`);
  tl.fromTo(d, { x: 0, y: 70, scale: 0.1, rotation: (i - 1) * -14, opacity: 0 }, { x: (i - 1) * 470, y: 40, scale: 1, rotation: 0, duration: 0.95, ease: "power4.out" }, T.order + 0.02 + i * 0.07)
    .to(d, { opacity: 1, duration: 0.12, ease: "none" }, T.order + 0.02 + i * 0.07)
    .to(d, { y: 1100, rotation: (i - 1) * 9, duration: 0.6, ease: "power3.in" }, T.time - 0.45 + i * 0.05);
  return d;
});
gsap.set(".two", { opacity: 0 });
tl.to("#bowl", { scale: 0.7, duration: 0.1, ease: "power2.out" }, T.order - 0.02).to("#bowl", { scale: 0.05, opacity: 0, duration: 0.3, ease: "power2.in" }, T.order + 0.08);
const pill = add("", `<span>View cart</span><span>·</span><span class="n">${[200, 400, 620].map((n) => `<span class="sum">₱${n}</span>`).join("")}</span>`, "pill");
const sums = $$(".sum"); gsap.set(sums.slice(1), { opacity: 0 });
[[0, 1.35], [0, 1.95], [1, 2.6]].forEach(([i, wait], k) => {
  const at = T.order + wait, bx = (i - 1) * 470 + (k === 1 ? 150 : 79), by = 271, buy = drinks[i].querySelector(".buy");
  press(at, bx, by, buy);
  if (k !== 1) tl.set(buy.querySelector(".add"), { opacity: 0 }, at).set(buy.querySelector(".step"), { opacity: 1 }, at);
  else tl.set(drinks[0].querySelector(".n span"), { opacity: 0 }, at).set(drinks[0].querySelector(".two"), { opacity: 1 }, at);
  const f = add("fly", ""); f.style.cssText = PIC[i];
  tl.fromTo(f, { x: (i - 1) * 470, y: -70, scale: 2.2, opacity: 0 }, { x: 0, duration: 0.5, ease: "power1.in" }, at).to(f, { y: 418, duration: 0.5, ease: "back.in(1.6)" }, at).to(f, { scale: 0.3, duration: 0.5, ease: "power2.in" }, at)
    .to(f, { opacity: 1, duration: 0.06, ease: "none" }, at).to(f, { opacity: 0, duration: 0.05, ease: "none" }, at + 0.47)
    .set(sums, { opacity: 0 }, at + 0.48).set(sums[k], { opacity: 1 }, at + 0.48)
    .fromTo(sums[k], { y: 26 }, { y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: false }, at + 0.48)
    .to(pill, { scale: 1.07, duration: 0.09, ease: "power2.out" }, at + 0.48).to(pill, { scale: 1, duration: 0.3, ease: "power2.inOut" }, at + 0.57);
});
tl.fromTo(pill, { x: 0, y: 640, opacity: 1 }, { y: 420, duration: 0.6, ease: "back.out(1.3)" }, T.order + 1.35);
press(T.time - 0.55, 110, 424, pill);
tl.to(tap, { opacity: 0, duration: 0.25 }, T.time - 0.35).to(pill, { y: 660, duration: 0.45, ease: "power3.in" }, T.time - 0.35);
beat("#c1", T.order + 0.1, T.time - 0.35);

/* ---- 4. a time, and a payment ---- */
const QR = ["111011101", "100010001", "101101101", "000110010", "110101011", "010011000", "101101101", "100010001", "111010111"].join("").split("").map((c) => `<i${c === "1" ? ' class="on"' : ""}></i>`).join("");
const HOURS = ["2:30", "2:45", "3:00", "3:15", "3:30", "3:45", "4:00"];
const when = add("card panel", `<small>Pickup time</small><div id="slot"></div><div id="drum"><div id="hours">${HOURS.map((h) => `<p>${h} PM</p>`).join("")}</div></div>`);
const pay = add("card panel", `<small style="text-align:center">Scan to pay ₱620</small><div id="qr">${QR}</div><div id="scan"></div><div class="swap"><span class="ask">Account name: Meets Matcha</span><span class="sent hi">Order #004 sent</span></div>`);
gsap.set("#scan, .sent", { opacity: 0 });
tl.fromTo(when, { x: -160, y: 820, rotation: -8, opacity: 1 }, { x: -340, y: 50, rotation: 0, duration: 0.9, ease: "power4.out" }, T.time)
  .fromTo("#hours", { y: 150 }, { y: -330, duration: 1.15, ease: "back.out(1.15)" }, T.time + 0.35)
  .to("#hours p:nth-child(5)", { color: "#3a5a36", duration: 0.2 }, T.time + 1.25)
  .fromTo("#slot", { scale: 1 }, { scale: 1.05, duration: 0.1, ease: "power2.out", yoyo: true, repeat: 1 }, T.time + 1.25)
  .fromTo(pay, { x: 160, y: 860, rotation: 8, opacity: 1 }, { x: 340, y: 50, rotation: 0, duration: 0.9, ease: "power4.out" }, T.time + 0.95)
  .fromTo("#qr i.on", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.32, ease: "back.out(2)", stagger: (i, el) => { const n = [...el.parentNode.children].indexOf(el); return ((n % 9) + Math.floor(n / 9)) * 0.028; } }, T.time + 1.3)
  .to("#scan", { opacity: 1, duration: 0.1 }, T.time + 2.0).fromTo("#scan", { y: 0 }, { y: 374, duration: 0.7, ease: "sine.inOut" }, T.time + 2.0).to("#scan", { opacity: 0, duration: 0.15 }, T.time + 2.62)
  .to("#qr i.on", { backgroundColor: "#79a83c", duration: 0.18, stagger: { each: 0.004 } }, T.time + 2.55)
  .to(".ask", { opacity: 0, y: -18, duration: 0.18 }, T.time + 2.6).fromTo(".sent", { opacity: 0, y: 22, scale: 0.9 }, { opacity: 1, y: 0, scale: 1.12, duration: 0.4, ease: "back.out(2)" }, T.time + 2.7)
  .to(when, { x: -1300, rotation: -8, duration: 0.55, ease: "power3.in" }, T.shop - 0.32).to(pay, { scale: 0.2, y: -20, opacity: 0, duration: 0.42, ease: "power3.in" }, T.shop - 0.2);
beat("#d1", T.time + 0.05, T.time + 1.3); beat("#d2", T.time + 1.45, T.shop - 0.3);

/* ---- 5. the shop taps once, and the customer's page becomes a receipt ---- */
const admin = add("card", `<h3>#004 · 3:30 PM pickup</h3><div class="state"><i class="no">Waiting</i><i class="yes">Confirmed</i></div>
  <dl><div><dt>Order</dt><dd>2× Meet Classic Matcha</dd></div><div><dt></dt><dd>1× Meet Spanish Matcha</dd></div><div><dt>Total</dt><dd>₱620</dd></div><div><dt>Pay</dt><dd>QR ref 1234567890</dd></div></dl>
  <div class="go"><span class="no">Money received, confirm</span><span class="yes">Confirmed</span></div>`, "admin");
const wait = add("card", "<b>Order #004 sent</b><span>We are checking your payment now.</span>", "wait");
const slip = add("", `<div id="mouth"><div class="receipt"><h4>#004</h4><p><span>Status</span>Confirmed</p><p><span>Pickup</span>3:30 PM</p><hr /><p><span>2 × Classic</span>₱400</p><p><span>1 × Spanish</span>₱220</p><hr /><p class="sum"><span>Total</span>₱620</p><em>Show this at the counter</em></div></div><div id="printer"></div>`, "slip");
slip.className = "drop";
const OK = T.shop + 1.45, OUTRO = T.sum - 0.25;
tl.fromTo(admin, { x: -1250, y: 70, rotation: -6 }, { x: -365, y: 55, rotation: 0, duration: 0.85, ease: "power4.out" }, T.shop)
  .fromTo(wait, { x: 340, y: 30, scale: 0.4, opacity: 0 }, { x: 390, y: 30, scale: 1, opacity: 1, duration: 0.6, ease: "power3.out" }, T.shop + 0.15)
  .set("#admin .no", { opacity: 0 }, OK).set("#admin .yes", { opacity: 1 }, OK)
  .fromTo("#admin .go", { boxShadow: "0 0 0 0px rgba(127,176,74,0.6)" }, { boxShadow: "0 0 0 40px rgba(127,176,74,0)", duration: 0.7, ease: "power2.out", immediateRender: false }, OK)
  .to("#admin .go", { backgroundColor: "#6b9a38", duration: 0.2 }, OK)
  .to(wait, { scaleY: 0.1, y: -240, opacity: 0, duration: 0.3, ease: "power3.in" }, OK + 0.15)
  .fromTo("#printer", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.3, ease: "power3.out" }, OK + 0.35)
  .fromTo(".receipt", { y: -680 }, { y: 0, duration: 1.05, ease: "steps(14)" }, OK + 0.5)
  .to(tap, { opacity: 0, y: 420, duration: 0.4, ease: "power2.in" }, OK + 0.35)
  .to(admin, { x: -1300, rotation: -6, duration: 0.5, ease: "power3.in" }, OUTRO).to(slip, { x: 1350, rotation: 7, duration: 0.5, ease: "power3.in" }, OUTRO + 0.05);
gsap.set(slip, { x: 390, y: -235 });
tl.set(tap, { x: -60, y: 480 }, T.shop + 0.6);
press(OK, -330, 268, "#admin .go");
beat("#e1", T.shop + 0.1, OK - 0.1); beat("#e2", OK + 0.3, OUTRO);

/* ---- 6. everything goes in the bowl ---- */
tl.set(".b-fill", { attr: { y: 1454, height: 0 } }, T.sum - 0.4).set(".b-froth", { opacity: 0 }, T.sum - 0.4).set(hand, { on: 0 }, T.sum - 0.4)
  .fromTo("#bowl", { x: 0, y: 760, scale: 1.12, opacity: 1 }, { y: 140, duration: 0.8, ease: "power4.out", immediateRender: false }, T.sum - 0.05);
const FALL = [ // group, where it hangs, tilt, markup
  [0, -520, -110, -8, `<div class="chip pic" style="${PIC[0]}"></div>`], [0, 0, -165, 5, `<div class="chip pic" style="${PIC[1]}"></div>`], [0, 520, -110, 8, `<div class="chip pic" style="${PIC[2]}"></div>`],
  [1, -430, -150, -6, `<div class="chip card time">3:30 PM</div>`], [1, 430, -150, 6, `<div class="chip card paid">#004 · Confirmed</div>`],
  [2, -430, -140, -7, `<div class="chip card code"><div>${QR}</div></div>`], [2, 0, -190, 4, `<div class="chip card paid">Total ₱620</div>`], [2, 430, -140, 7, `<div class="chip card paid">Paid by QR</div>`],
];
const STEP = 0.82;
FALL.forEach(([g, x, y, r, html], i) => {
  const d = add("drop", html), at = T.sum + 0.45 + g * STEP + (i % 3) * 0.05, fall = at + 0.52;
  tl.fromTo(d, { x: x * 1.5, y: y - 190, scale: 0.5, rotation: r * 3, opacity: 0, filter: "blur(10px)" }, { x, y, scale: 1, rotation: r, opacity: 1, filter: "blur(0px)", duration: 0.5, ease: "power3.out" }, at)
    .to(d, { x: 0, duration: 0.36, ease: "power1.in" }, fall).to(d, { y: 112, duration: 0.36, ease: "back.in(1.8)" }, fall).to(d, { scale: 0.14, rotation: -r * 5, duration: 0.36, ease: "power2.in" }, fall)
    .to(d, { opacity: 0, duration: 0.05, ease: "none" }, fall + 0.33);
});
[0, 1, 2].forEach((g) => {
  const at = T.sum + 0.45 + g * STEP + 0.88;
  level((g + 1) / 3, at - 0.02, 0.35, "power2.out"); ripple(at);
  tl.to("#bowl", { y: 154, duration: 0.08, ease: "power2.out" }, at).to("#bowl", { y: 140, duration: 0.35, ease: "back.out(2.5)" }, at + 0.08);
});
beat("#f1", T.sum + 0.35, T.sum + 0.94); beat("#f2", T.sum + 0.35 + STEP, T.sum + 0.94 + STEP); beat("#f3", T.sum + 0.35 + STEP * 2, T.sum + 0.94 + STEP * 2);
const MIX = T.sum + 0.45 + STEP * 2 + 0.92;
whisk(MIX, 0.95, 3.5, 0.32); beat("#f4", MIX + 0.05, T.name - 0.1);

/* ---- 7. the bowl steps back and takes its name ---- */
tl.to("#bowl", { x: -506, y: -30, scale: 0.3608, duration: 0.95, ease: "power3.inOut" }, T.name - 0.15)
  .to("#shade", { opacity: 0, duration: 0.5 }, T.name)
  .set("#word", { opacity: 1 }, T.name + 0.4)
  .fromTo("#word", { "--w": "0%", x: -26 }, { "--w": "118%", x: 0, duration: 0.95, ease: "power2.inOut", immediateRender: false }, T.name + 0.4)
  .fromTo("#tag span", { opacity: 0, y: 34, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out", stagger: 0.32 }, T.name + 1.0);
steam(T.name + 0.95);
tl.to("#veil", { opacity: 1, duration: 0.45, ease: "power2.inOut" }, T.end - 0.47);

tl.eventCallback("onUpdate", paintBowl);
paintBowl();
window.__timelines = window.__timelines || {};
window.__timelines.main = tl;
