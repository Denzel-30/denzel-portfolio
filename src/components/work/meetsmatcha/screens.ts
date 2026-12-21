// Authored from the live Meets Matcha screens (Home → Menu → Cart → Pickup details
// → Pay → Confirmed).
// Static markup, rendered inert. Classes are prefixed mm-; all CSS is scoped
// under .mmp in mm-proto.css. Display type is Young Serif (var --font-young-serif),
// everything else Schibsted Grotesk (var --font-schibsted), as on the site.

const BASE = "/images/work/meetsmatcha/proto";

/** Rolling digits: each character rises from its own mask, left to right. */
function roll(text: string, delay = 0.35): string {
  return `<span class="mm-dig">${[...text]
    .map((ch, i) => `<span style="animation-delay:${(delay + i * 0.045).toFixed(2)}s">${ch === " " ? "&nbsp;" : ch}</span>`)
    .join("")}</span>`;
}

/** Words that rise out of their own mask, as the hero title does on the site. */
function rise(text: string, delay = 0.1, step = 0.07): string {
  return text
    .split(" ")
    .map((w, i) => `<span class="mm-w"><i style="animation-delay:${(delay + i * step).toFixed(2)}s">${w}</i></span>`)
    .join(" ");
}

/** Words that light up one by one, as the manifesto does when you scroll it. */
function lightUp(text: string, delay: number, step = 0.055): string {
  return text
    .split(" ")
    .map((w, i) => `<span class="mm-lw" style="animation-delay:${(delay + i * step).toFixed(2)}s">${w}</span>`)
    .join(" ");
}


/** The decorative payment QR: a fixed 9x9 pattern that fades in cell by cell. */
const QR_PATTERN = [
  "111011101",
  "100010001",
  "101101101",
  "000110010",
  "110101011",
  "010011000",
  "101101101",
  "100010001",
  "111010111",
];
const QR = QR_PATTERN.flatMap((row, y) =>
  [...row].map((cell, x) => `<i class="${cell === "1" ? "on" : ""}" style="animation-delay:${(0.35 + (x + y) * 0.03).toFixed(2)}s"></i>`),
).join("");

/** The bag icon from the site's Solar Linear set, drawn in currentColor. */
const BAG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5.2 8.5h13.6l.9 10a2 2 0 0 1-2 2.2H6.3a2 2 0 0 1-2-2.2l.9-10Z"/><path d="M8.8 10.5V7.2a3.2 3.2 0 0 1 6.4 0v3.3"/></svg>`;

/** The site's right arrow, used inside its calls to action. */
const ARROW = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12H20M20 12L14 6M20 12L14 18"/></svg>`;

// The cart button only exists once the cart has something in it, as on the site.
const HEAD = (count: number) => `
  <div class="mm-head mm-drop">
    <span class="mm-brand"><img src="${BASE}/mark.svg" alt="" /> Meets Matcha</span>
    <span style="display:flex;align-items:center;gap:14px">
      ${count ? `<span class="mm-cartpill">${BAG}<b>${count}</b></span>` : ""}
      <span class="mm-burger"><i></i><i></i><i></i></span>
    </span>
  </div>`;

const SHELL = (inner: string) =>
  `<div style="position:relative;width:390px;height:844px;box-sizing:border-box;overflow:hidden">${inner}</div>`;

/** 1 — Home: the landing page, scrolling itself down from the hero to the
 *  closing call to action. The scroll is one CSS animation on .mm-scroll,
 *  driven by --sy (distance), --sd (duration) and --sdelay (rest before it
 *  starts); the arrow keys of the real page are not in play, so the distance
 *  is authored to land the footer button under the tap. */
const HOME = SHELL(`
  <div class="mm-scroll" style="--sy:-992px;--sd:3s;--sdelay:1.3s">
    ${HEAD(0)}
    <div class="mm-herowrap">
    <div class="mm-hero">
      <div class="mm-hero__bg"><img src="${BASE}/hero.webp" alt="" /></div>
      <span class="mm-hero__shade"></span>
      <div class="mm-hero__in">
        <h1 class="mm-dsp" style="font-size:52px">${rise("Matcha, whisked to order.")}</h1>
        <p class="mm-hero__lead mm-hrise" style="animation-delay:.45s">Good matcha, oat milk and a short menu. Order ahead and pick it up on your way.</p>
        <div class="mm-btnrow mm-hrise" style="animation-delay:.54s">
          <span class="mm-pill mm-pill--yellow">Order ahead ${ARROW}</span>
          <span class="mm-pill mm-pill--glass">For businesses</span>
        </div>
      </div>
    </div>
      <div class="mm-float mm-fcard">
        <img src="${BASE}/classic.webp" alt="" />
        <div>
          <p class="mm-float__tag">Most ordered</p>
          <p class="mm-float__name">Meet Classic Matcha</p>
          <p class="mm-float__price">&#8369;200</p>
        </div>
      </div>
    </div>

    <div class="mm-marq">
      <div class="mm-marq__track">
        <span class="mm-dsp">Matcha, whisked to order</span><span class="mm-dot"></span>
        <span class="mm-dsp">Matcha, whisked to order</span><span class="mm-dot"></span>
        <span class="mm-dsp">Matcha, whisked to order</span><span class="mm-dot"></span>
        <span class="mm-dsp">Matcha, whisked to order</span><span class="mm-dot"></span>
      </div>
    </div>
    <div class="mm-sec">
      <p class="mm-dsp mm-mani">${lightUp("Every cup is whisked the moment you order it. Good matcha, oat milk, nothing rushed.", 0.9)}</p>
      <div class="mm-stats">
        <div><p class="mm-cap">Drinks on the menu</p><p class="mm-dsp mm-stat">${roll("3", 1.7)}</p></div>
        <div><p class="mm-cap">Cup whisked at a time</p><p class="mm-dsp mm-stat">${roll("1", 1.8)}</p></div>
        <div><p class="mm-cap">Ounces in every cup</p><p class="mm-dsp mm-stat">${roll("12", 1.9)}</p></div>
      </div>
    </div>
    <div class="mm-sec mm-sec--mist">
      <h2 class="mm-dsp mm-h2 mm-rev" style="animation-delay:2.11s">the menu</h2>
      <p class="mm-sub mm-rev" style="animation-delay:2.2s">Three drinks, made one at a time.</p>
      <div class="mm-tiles">
        <div class="mm-rev" style="animation-delay:2.29s"><img src="${BASE}/classic.webp" alt="" /><p class="mm-tile__name">Classic</p><p class="mm-tile__price">&#8369;200</p></div>
        <div class="mm-rev" style="animation-delay:2.38s"><img src="${BASE}/spanish.webp" alt="" /><p class="mm-tile__name">Spanish</p><p class="mm-tile__price">&#8369;220</p></div>
        <div class="mm-rev" style="animation-delay:2.47s"><img src="${BASE}/ichigo.webp" alt="" /><p class="mm-tile__name">Ichigo</p><p class="mm-tile__price">&#8369;240</p></div>
      </div>
    </div>
    <div class="mm-sec">
      <h2 class="mm-dsp mm-h2 mm-rev" style="animation-delay:2.46s">how it works</h2>
      <ol class="mm-steps">
        <li class="mm-rev" style="animation-delay:2.55s"><b>1</b><div><p class="mm-name">Pick your drinks</p><p class="mm-desc">Choose from the menu and set a pickup time.</p></div></li>
        <li class="mm-rev" style="animation-delay:2.64s"><b>2</b><div><p class="mm-name">Pay by QR or cash</p><p class="mm-desc">Scan with GCash or your bank app, or pay when you pick up.</p></div></li>
        <li class="mm-rev" style="animation-delay:2.73s"><b>3</b><div><p class="mm-name">Pick up at your time</p><p class="mm-desc">We whisk it fresh and have it ready.</p></div></li>
      </ol>
    </div>
    <div class="mm-band">
      <p class="mm-dsp mm-band__text mm-rev" style="animation-delay:3.08s">More than a drink. It&#8217;s a pause.</p>
      <span class="mm-cta mm-cta--yellow mm-rev" style="animation-delay:3.17s">Order ahead ${ARROW}</span>
    </div>
  </div>
`);

/** 2 — Menu: two drinks already added, the cart bar carrying the running total. */
const MENU = SHELL(`
  ${HEAD(3)}
  <div class="mm-wrap">
    <p class="mm-back mm-rise mm-d1">&larr; Home</p>
    <h1 class="mm-dsp mm-h1 mm-rise mm-d1" style="text-align:center;margin-top:18px">Menu</h1>
    <p class="mm-sub mm-rise mm-d2" style="text-align:center">Whisked to order. 12 oz, over ice.</p>
    <div class="mm-rule mm-rise mm-d2"></div>
    <div class="mm-item mm-rise mm-d3">
      <img src="${BASE}/classic.webp" alt="" />
      <div>
        <p class="mm-name">Meet Classic Matcha</p>
        <p class="mm-desc">Our everyday matcha. Matcha, oat milk and agave, over ice.</p>
        <div class="mm-row">
          <span class="mm-price">&#8369;200</span>
          <span class="mm-step">
            <span class="mm-ico mm-ico--minus">&minus;</span>
            <span class="mm-qty">2</span>
            <span class="mm-ico mm-ico--plus">+</span>
          </span>
        </div>
      </div>
    </div>
    <div class="mm-rule" style="margin:4px 0"></div>
    <div class="mm-item mm-rise mm-d4">
      <img src="${BASE}/spanish.webp" alt="" />
      <div>
        <p class="mm-name">Meet Spanish Matcha</p>
        <p class="mm-desc">Sweet and creamy. Matcha, oat milk and condensed cream, over ice.</p>
        <div class="mm-row">
          <span class="mm-price">&#8369;220</span>
          <span class="mm-step">
            <span class="mm-ico mm-ico--minus">&minus;</span>
            <span class="mm-qty">1</span>
            <span class="mm-ico mm-ico--plus">+</span>
          </span>
        </div>
      </div>
    </div>
    <div class="mm-rule" style="margin:4px 0"></div>
    <div class="mm-item mm-rise mm-d5">
      <img src="${BASE}/ichigo.webp" alt="" />
      <div>
        <p class="mm-name">Meet Ichigo Matcha</p>
        <p class="mm-desc">Strawberry and matcha. Strawberry pur&eacute;e, matcha and oat milk, layered over ice.</p>
      </div>
    </div>
  </div>
  <div class="mm-bar mm-up mm-d6"><span class="mm-cta">View cart &middot; ${roll("\u20B1620", 0.9)}</span></div>
`);

/** 3 — Cart: the lines, the total, and one way forward. */
const CART = SHELL(`
  ${HEAD(3)}
  <div class="mm-wrap">
    <p class="mm-back mm-rise mm-d1">&larr; Menu</p>
    <h1 class="mm-dsp mm-h1 mm-rise mm-d1" style="margin-top:14px">Your cart</h1>
    <div class="mm-rule mm-rise mm-d2"></div>
    <div class="mm-line mm-rise mm-d3">
      <img src="${BASE}/classic.webp" alt="" />
      <div>
        <p class="mm-name">Meet Classic Matcha</p>
        <p class="mm-each">&#8369;200 each</p>
        <div class="mm-row">
          <span class="mm-step">
            <span class="mm-ico mm-ico--minus">&minus;</span>
            <span class="mm-qty">2</span>
            <span class="mm-ico mm-ico--plus">+</span>
          </span>
          <span class="mm-price">&#8369;400</span>
        </div>
      </div>
    </div>
    <div class="mm-rule" style="margin:2px 0"></div>
    <div class="mm-line mm-rise mm-d4">
      <img src="${BASE}/spanish.webp" alt="" />
      <div>
        <p class="mm-name">Meet Spanish Matcha</p>
        <p class="mm-each">&#8369;220 each</p>
        <div class="mm-row">
          <span class="mm-step">
            <span class="mm-ico mm-ico--minus">&minus;</span>
            <span class="mm-qty">1</span>
            <span class="mm-ico mm-ico--plus">+</span>
          </span>
          <span class="mm-price">&#8369;220</span>
        </div>
      </div>
    </div>
    <div class="mm-rule" style="margin:2px 0 14px"></div>
    <div class="mm-total mm-rise mm-d5"><span>Total</span><b class="mm-count">&#8369;620</b></div>
  </div>
  <div class="mm-bar mm-up mm-d6"><span class="mm-cta">Checkout</span></div>
`);

/** 4 — Pickup details: name, number, pickup time and how to pay. The name
 *  types itself in; QR is the choice already made, as it is by default. */
const DETAILS = SHELL(`
  ${HEAD(3)}
  <div class="mm-wrap">
    <p class="mm-back mm-rise mm-d1">&larr; Cart</p>
    <h1 class="mm-dsp mm-h1 mm-rise mm-d1" style="font-size:40px;margin-top:10px">Pickup details</h1>
    <p class="mm-label mm-rise mm-d2" style="margin-top:18px">Name</p>
    <div class="mm-field mm-rise mm-d2"><span class="mm-type mm-type--name">Denzel Escoto</span></div>
    <p class="mm-label mm-rise mm-d3">Mobile number</p>
    <div class="mm-field mm-rise mm-d3"><span class="mm-ph">09XXXXXXXXX</span></div>
    <p class="mm-label mm-rise mm-d4">Pickup time</p>
    <div class="mm-field mm-rise mm-d4"><span class="mm-mono">3:30 PM</span></div>
    <p class="mm-label mm-rise mm-d5">How do you want to pay?</p>
    <div class="mm-choices mm-rise mm-d5">
      <span class="mm-choice is-on"><i></i><span>GCash or bank QR<small>Scan and pay now.</small></span></span>
      <span class="mm-choice"><i></i><span>Cash on pickup<small>Pay at the counter.</small></span></span>
    </div>
  </div>
  <div class="mm-bar mm-up mm-d6"><span class="mm-cta">Continue</span></div>
`);

/** 5 — Pay: the QR, the account name, and the reference number typing itself in. */
const PAY = SHELL(`
  ${HEAD(3)}
  <div class="mm-wrap">
    <p class="mm-back mm-rise mm-d1">&larr; Pickup details</p>
    <h1 class="mm-dsp mm-h1 mm-rise mm-d1" style="margin-top:12px">Pay &#8369;620</h1>
    <p class="mm-sub mm-rise mm-d2">Scan with GCash or your bank app.</p>
    <div class="mm-qrcard mm-rise mm-d3">
      <div class="mm-qr">${QR}</div>
      <p class="mm-acct">Account name: <b>Meets Matcha</b></p>
    </div>
    <p class="mm-label mm-rise mm-d4">Reference number</p>
    <div class="mm-field mm-rise mm-d4"><span class="mm-type">1234567890</span></div>
    <p class="mm-hint mm-rise mm-d5">Find it in your GCash or bank receipt.</p>
  </div>
  <div class="mm-bar mm-up mm-d6"><span class="mm-cta">Send order</span></div>
`);

/** 6 — Confirmed: the shop checked the payment, so the page becomes a receipt. */
const CONFIRMED = SHELL(`
  ${HEAD(0)}
  <div class="mm-wrap" style="text-align:center">
    <div class="mm-check mm-pop" style="margin-top:12px">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5 L10 18 L19.5 6.5" /></svg>
    </div>
    <h1 class="mm-dsp mm-rise mm-d3" style="font-size:34px;margin-top:16px">Order #004 confirmed</h1>
    <p class="mm-sub mm-rise mm-d4">See you at pickup. Show this receipt at the counter.</p>
    <div class="mm-receipt mm-up mm-d5" style="text-align:left">
      <p class="mm-rbrand"><img src="${BASE}/mark.svg" alt="" /> Meets Matcha</p>
      <p class="mm-rdate mm-mono">Mon, Dec 21, 2026, 3:36 PM</p>
      <div class="mm-token"><small>Order</small><b class="mm-mono">${roll("#004", 0.95)}</b></div>
      <div style="margin-top:14px">
        <p class="mm-rrow mm-mono"><span>Status</span>Confirmed</p>
        <p class="mm-rrow mm-mono"><span>Name</span>Denzel Escoto</p>
        <p class="mm-rrow mm-mono"><span>Pickup</span>3:30 PM</p>
      </div>
      <div class="mm-rsep"></div>
      <p class="mm-rrow mm-mono"><span>2 &times; Meet Classic Matcha</span>&#8369;400</p>
      <p class="mm-rrow mm-mono"><span>1 &times; Meet Spanish Matcha</span>&#8369;220</p>
      <div class="mm-rsep"></div>
      <p class="mm-rrow mm-mono"><span>Payment</span>GCash or bank QR</p>
      <p class="mm-rrow mm-mono"><span>Reference</span>1234567890</p>
      <div class="mm-rsep"></div>
      <p class="mm-rtotal"><span>Total</span>&#8369;620</p>
      <p class="mm-rfoot mm-dsp">Show this at the counter</p>
    </div>
  </div>
`);

export const SCREENS: string[] = [HOME, MENU, CART, DETAILS, PAY, CONFIRMED];
