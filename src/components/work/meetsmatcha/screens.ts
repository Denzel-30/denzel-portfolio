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

/** The bag and menu icons from the site's header (Solar Linear), drawn in currentColor. */
const BAG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3.74181 20.5545C4.94143 22 7.17414 22 11.6395 22H12.3607C16.8261 22 19.0589 22 20.2585 20.5545M3.74181 20.5545C2.54219 19.1091 2.95365 16.9146 3.77657 12.5257C4.36179 9.40452 4.65441 7.84393 5.7653 6.92196M20.2585 20.5545C21.4581 19.1091 21.0466 16.9146 20.2237 12.5257C19.6385 9.40452 19.3459 7.84393 18.235 6.92196M18.235 6.92196C17.1241 6 15.5363 6 12.3607 6H11.6395C8.46398 6 6.8762 6 5.7653 6.92196"/><path d="M15 11L16 17" stroke-linecap="round"/><path d="M9 11L8 17" stroke-linecap="round"/><path d="M9 6V5C9 3.34315 10.3431 2 12 2C13.6569 2 15 3.34315 15 5V6" stroke-linecap="round"/></svg>`;
const MENU_ICON = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M20 7L4 7"/><path d="M20 12L4 12"/><path d="M20 17L4 17"/></svg>`;

/** The site's right arrow, used inside its calls to action. */
const ARROW = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12H20M20 12L14 6M20 12L14 18"/></svg>`;

/** The diagonal "go" arrow on the floating card and the yellow buttons. */
const GO = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18L18 6M18 6H9M18 6V15"/></svg>`;

/** The clock on the visit section, from the site's Solar Linear set. */
const CLOCK = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8V12L14.5 14.5"/></svg>`;

/** The message bubble on the visit section, from the site's Solar Linear set. */
const CHAT = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 12H8.009M11.991 12H12M15.991 12H16" stroke-width="2"/><path d="M12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 13.6 2.38 15.11 3.04 16.45C3.22 16.81 3.28 17.22 3.18 17.6L2.58 19.83C2.32 20.79 3.21 21.68 4.17 21.42L6.4 20.82C6.78 20.72 7.19 20.78 7.55 20.96C8.89 21.62 10.4 22 12 22Z"/></svg>`;

// The site's header at 390px: logo, the cart button only once the cart has
// something in it, and the menu button.
const HEAD = (count: number) => `
  <div class="mm-head mm-drop">
    <img class="mm-logo-dark" src="${BASE}/logo.svg" alt="" />
    <span class="mm-head__end">
      ${count ? `<span class="mm-cartpill">${BAG}<b>${count}</b></span>` : ""}
      <span class="mm-menubtn">${MENU_ICON}</span>
    </span>
  </div>`;

const SHELL = (inner: string) =>
  `<div style="position:relative;width:390px;height:844px;box-sizing:border-box;overflow:hidden">${inner}</div>`;

/** 1 — Home: the landing page, scrolling itself from the hero to the footer.
 *  Authored against the live site measured at 390px: the hero is 743px, the
 *  marquee 80, and every section keeps its own height, colour and type scale.
 *  The scroll is one CSS animation on .mm-scroll whose keyframes dwell on the
 *  parts worth reading and move quickly through the photography. */
const HOME = SHELL(`
  <div class="mm-scroll">
    <div class="mm-hero">
      <div class="mm-hero__bg"><img src="${BASE}/hero.webp" alt="" /></div>
      <span class="mm-hero__shade"></span>
      <div class="mm-head mm-head--over mm-drop">
        <img class="mm-logo" src="${BASE}/logo-white.svg" alt="" />
        <span class="mm-burger mm-burger--light"><i></i><i></i><i></i></span>
      </div>
      <div class="mm-hero__in">
        <h1 class="mm-dsp mm-hero__title">${rise("More than a drink. It\u2019s a pause.")}</h1>
        <p class="mm-hero__lead mm-hrise" style="animation-delay:.45s">Good matcha, oat milk and a short menu. Order ahead and pick it up on your way.</p>
        <div class="mm-btnrow mm-hrise" style="animation-delay:.54s">
          <span class="mm-pill mm-pill--yellow">Order ahead ${ARROW}</span>
          <span class="mm-pill mm-pill--glass">For businesses</span>
        </div>
      </div>
      <div class="mm-float mm-fcard">
        <img src="${BASE}/classic.webp" alt="" />
        <div class="mm-float__body">
          <p class="mm-float__tag">Most ordered</p>
          <p class="mm-float__name">Meet Classic Matcha</p>
          <p class="mm-float__price">&#8369;200</p>
        </div>
        <span class="mm-float__go">${GO}</span>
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

    <div class="mm-sec mm-sec--mani">
      <p class="mm-dsp mm-mani">${lightUp("Every cup is whisked the moment you order it. Good matcha, oat milk, nothing rushed.", 1.70)}</p>
      <div class="mm-stats">
        <div><p class="mm-dsp mm-stat">${roll("3", 2.20)}</p><p class="mm-cap">Drinks on the menu</p></div>
        <div><p class="mm-dsp mm-stat">${roll("1", 2.30)}</p><p class="mm-cap">Cup whisked at a time</p></div>
        <div><p class="mm-dsp mm-stat">${roll("12", 2.40)}</p><p class="mm-cap">Ounces in every cup</p></div>
      </div>
    </div>

    <div class="mm-sec mm-sec--mist">
      <h2 class="mm-dsp mm-h2 mm-rev" style="animation-delay:2.82s">the menu</h2>
      <p class="mm-lead mm-rev" style="animation-delay:2.91s">Three drinks, made one at a time. Add what you like and pick it up when it suits you.</p>
      <p class="mm-link mm-rev" style="animation-delay:3.00s">See the full menu ${ARROW}</p>
      <div class="mm-rail mm-rev" style="animation-delay:3.09s">
        <div class="mm-tile"><img src="${BASE}/classic.webp" alt="" /><div class="mm-tile__b"><p class="mm-tname">Meet Classic Matcha</p><p class="mm-ttext">Our everyday matcha. Matcha, oat milk and agave, over ice.</p><div class="mm-trow"><span class="mm-tprice">&#8369;200</span><span class="mm-add">Add to cart</span></div></div></div>
        <div class="mm-tile"><img src="${BASE}/spanish.webp" alt="" /><div class="mm-tile__b"><p class="mm-tname">Meet Spanish Matcha</p><p class="mm-ttext">Sweet and creamy. Matcha, oat milk and condensed cream, over ice.</p><div class="mm-trow"><span class="mm-tprice">&#8369;220</span><span class="mm-add">Add to cart</span></div></div></div>
        <div class="mm-tile"><img src="${BASE}/ichigo.webp" alt="" /><div class="mm-tile__b"><p class="mm-tname">Meet Ichigo Matcha</p><p class="mm-ttext">Strawberry and matcha. Strawberry pur&eacute;e, matcha and oat milk, layered over ice.</p><div class="mm-trow"><span class="mm-tprice">&#8369;240</span><span class="mm-add">Add to cart</span></div></div></div>
      </div>
    </div>

    <div class="mm-sec">
      <h2 class="mm-dsp mm-h2 mm-rev" style="animation-delay:4.42s">how it works</h2>
      <p class="mm-lead mm-rev" style="animation-delay:4.51s">Order on your phone, pay by QR or cash, and skip the wait.</p>
      <ol class="mm-steps">
        <li class="mm-rev" style="animation-delay:4.60s"><p class="mm-sname">Pick your drinks</p><p class="mm-stext">Choose from the menu and set a pickup time.</p></li>
        <li class="mm-rev" style="animation-delay:4.69s"><p class="mm-sname">Pay by QR or cash</p><p class="mm-stext">Scan with GCash or your bank app, or pay when you pick up.</p></li>
        <li class="mm-rev" style="animation-delay:4.78s"><p class="mm-sname">Pick up at your time</p><p class="mm-stext">We whisk it fresh and have it ready.</p></li>
      </ol>
    </div>

    <div class="mm-sec mm-story">
      <div class="mm-shot mm-shot--story" style="animation-delay:5.76s"><img src="${BASE}/story.webp" alt="" /></div>
      <p class="mm-eyebrow mm-rev" style="animation-delay:5.85s">Our story</p>
      <h2 class="mm-dsp mm-h3 mm-rev" style="animation-delay:5.94s">Started with one whisk.</h2>
      <p class="mm-lead mm-rev" style="animation-delay:6.03s">Meets Matcha began as a small matcha bar with one rule: whisk every cup to order. We use good matcha, keep the menu short, and take the time to get each drink right.</p>
    </div>

    <div class="mm-sec mm-sec--mist mm-list">
      <p class="mm-eyebrow mm-rev" style="animation-delay:6.95s">The matcha list</p>
      <h2 class="mm-dsp mm-h3 mm-rev" style="animation-delay:7.04s">Where else to try matcha</h2>
      <p class="mm-lead mm-rev" style="animation-delay:7.13s">Places I have been to and what I thought. Nobody pays to be on this list.</p>
      <p class="mm-link mm-rev" style="animation-delay:7.22s">See the full list ${ARROW}</p>
    </div>

    <div class="mm-sec mm-band">
      <p class="mm-eyebrow mm-eyebrow--quiet mm-rev" style="animation-delay:7.70s">For businesses</p>
      <h2 class="mm-dsp mm-h3 mm-rev" style="animation-delay:7.79s">Matcha classes and promotion</h2>
      <div class="mm-fcards">
        <div class="mm-rev" style="animation-delay:7.88s"><p class="mm-name">Matcha classes</p><p class="mm-desc">Hands-on training for cafes and brands that want to serve matcha well.</p></div>
        <div class="mm-rev" style="animation-delay:7.97s"><p class="mm-name">Promotion</p><p class="mm-desc">Content creation, features and curation for matcha products and shops.</p></div>
      </div>
      <span class="mm-pill mm-pill--accent mm-rev" style="animation-delay:8.06s">Send an inquiry ${ARROW}</span>
      <p class="mm-quiet mm-rev" style="animation-delay:8.15s">We reply with a quote after a quick chat.</p>
      <div class="mm-shot mm-shot--business" style="animation-delay:8.24s"><img src="${BASE}/business.webp" alt="" /></div>
    </div>

    <div class="mm-sec mm-visit">
      <p class="mm-status mm-rev" style="animation-delay:9.52s"><i></i>Open today, 8 AM to 7 PM</p>
      <h2 class="mm-dsp mm-h2 mm-rev" style="animation-delay:9.61s">meetcha?</h2>
      <div class="mm-facts">
        <div class="mm-rev" style="animation-delay:9.70s"><span class="mm-fico">${CLOCK}</span><div><p class="mm-flabel">Hours</p><p class="mm-hrow"><span>Tue to Sun</span><b>8 AM to 7 PM</b></p><p class="mm-hrow"><span>Mon</span><b>Closed</b></p></div></div>
        <div class="mm-rev" style="animation-delay:9.79s"><span class="mm-fico">${BAG}</span><div><p class="mm-flabel">Order ahead</p><p>Pick your drinks, pay by QR or cash, and collect them ready.</p></div></div>
        <div class="mm-rev" style="animation-delay:9.88s"><span class="mm-fico">${CHAT}</span><div><p class="mm-flabel">Say hi</p><p>Message us on <u>Instagram</u> for anything off the menu.</p></div></div>
      </div>
      <span class="mm-pill mm-pill--yellow mm-rev" style="animation-delay:9.97s">Order ahead ${GO}</span>
      <div class="mm-shot mm-shot--visit" style="animation-delay:10.06s"><img src="${BASE}/visit.webp" alt="" /></div>
    </div>

    <div class="mm-foot">
      <p class="mm-dsp mm-foot__text mm-rev" style="animation-delay:11.75s">More than a drink. It&#8217;s a pause.</p>
      <span class="mm-pill mm-pill--yellow mm-rev" style="animation-delay:11.84s">Order ahead ${GO}</span>
      <div class="mm-foot__rule"></div>
      <div class="mm-foot__grid">
        <img class="mm-logo mm-rev" src="${BASE}/logo-white.svg" alt="" style="animation-delay:11.93s" />
        <div class="mm-foot__links mm-rev" style="animation-delay:12.02s"><span>Order online</span><span>The matcha list</span><span>Business inquiry</span></div>
        <div class="mm-foot__links mm-rev" style="animation-delay:12.02s"><span>Instagram</span></div>
      </div>
      <p class="mm-foot__small mm-rev" style="animation-delay:12.11s">&copy; 2026 Meets Matcha</p>
    </div>
  </div>
`);

/** 2 — Menu: two drinks already added, the sticky bar carrying the running total. */
const MENU = SHELL(`
  ${HEAD(3)}
  <div class="mm-wrap">
    <p class="mm-back mm-rise mm-d1">&larr; Home</p>
    <h1 class="mm-dsp mm-h1 mm-rise mm-d1" style="text-align:center">Menu</h1>
    <p class="mm-sub mm-sub--cap mm-rise mm-d2" style="text-align:center">Whisked to order. 12 oz, over ice.</p>
    <div class="mm-rows">
    <div class="mm-item mm-rise mm-d3">
      <img src="${BASE}/classic.webp" alt="" />
      <div class="mm-item__body">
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
    <div class="mm-item mm-rise mm-d4">
      <img src="${BASE}/spanish.webp" alt="" />
      <div class="mm-item__body">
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
    <div class="mm-item mm-rise mm-d5">
      <img src="${BASE}/ichigo.webp" alt="" />
      <div class="mm-item__body">
        <p class="mm-name">Meet Ichigo Matcha</p>
        <p class="mm-desc">Strawberry and matcha. Strawberry pur&eacute;e, matcha and oat milk, layered over ice.</p>
        <div class="mm-row">
          <span class="mm-price">&#8369;230</span>
          <span class="mm-ico mm-ico--plus">+</span>
        </div>
      </div>
    </div>
    </div>
  </div>
  <div class="mm-bar mm-up mm-d6"><span class="mm-cta">View cart &middot;&nbsp;${roll("\u20B1620", 0.9)}</span></div>
`);

/** 3 — Cart: the lines, the total, and Checkout right under it, as on the site. */
const CART = SHELL(`
  ${HEAD(3)}
  <div class="mm-wrap">
    <p class="mm-back mm-rise mm-d1">&larr; Menu</p>
    <h1 class="mm-dsp mm-h1 mm-rise mm-d1">Your cart</h1>
    <div class="mm-rows">
    <div class="mm-item mm-item--line mm-rise mm-d3">
      <img src="${BASE}/classic.webp" alt="" />
      <div class="mm-item__body">
        <p class="mm-name">Meet Classic Matcha</p>
        <p class="mm-desc">&#8369;200 each</p>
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
    <div class="mm-item mm-item--line mm-rise mm-d4">
      <img src="${BASE}/spanish.webp" alt="" />
      <div class="mm-item__body">
        <p class="mm-name">Meet Spanish Matcha</p>
        <p class="mm-desc">&#8369;220 each</p>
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
    </div>
    <div class="mm-total mm-rise mm-d5"><span>Total</span><b class="mm-count">&#8369;620</b></div>
    <span class="mm-cta mm-cta--inline mm-rise mm-d6">Checkout</span>
  </div>
  <div class="mm-footpeek"></div>
`);

/** 4 — Pickup details: name, number, pickup time and how to pay. The name
 *  types itself in; QR is the choice already made, as it is by default. The
 *  page then scrolls to Continue, which sits below the fold on a phone. */
const DETAILS = SHELL(`
  <div class="mm-pan mm-pan--details">
  ${HEAD(3)}
  <div class="mm-wrap">
    <p class="mm-back mm-rise mm-d1">&larr; Cart</p>
    <h1 class="mm-dsp mm-h1 mm-rise mm-d1">Pickup details</h1>
    <div class="mm-form">
      <div class="mm-fld mm-rise mm-d2"><p class="mm-label">Name</p><div class="mm-field"><span class="mm-type mm-type--name">Denzel Escoto</span></div></div>
      <div class="mm-fld mm-rise mm-d3"><p class="mm-label">Mobile number</p><div class="mm-field"><span class="mm-ph">09XXXXXXXXX</span></div><p class="mm-hint">We text you if something changes.</p></div>
      <div class="mm-fld mm-rise mm-d4"><p class="mm-label">Pickup time</p><div class="mm-field mm-field--time"><span>3:30 PM</span></div></div>
      <div class="mm-rise mm-d5">
        <p class="mm-label mm-legend">How do you want to pay?</p>
        <div class="mm-choices">
          <span class="mm-choice is-on"><i></i><span>GCash or bank QR<small>Scan and pay now.</small></span></span>
          <span class="mm-choice"><i></i><span>Cash on pickup<small>Pay at the counter.</small></span></span>
        </div>
      </div>
      <span class="mm-cta mm-cta--inline mm-rise mm-d6">Continue</span>
    </div>
  </div>
  </div>
`);

/** 5 — Pay: the QR, the account name, and the reference number typing itself in.
 *  Then a short scroll brings Send order into view. */
const PAY = SHELL(`
  <div class="mm-pan mm-pan--pay">
  ${HEAD(3)}
  <div class="mm-wrap">
    <p class="mm-back mm-rise mm-d1">&larr; Pickup details</p>
    <h1 class="mm-dsp mm-h1 mm-rise mm-d1">Pay &#8369;620</h1>
    <p class="mm-sub mm-sub--lead mm-rise mm-d2">Scan with GCash or your bank app.</p>
    <div class="mm-qrcard mm-rise mm-d3">
      <div class="mm-qr">${QR}</div>
      <p class="mm-acct">Account name: <b>Meets Matcha</b></p>
    </div>
    <div class="mm-form" style="margin-top:32px">
      <div class="mm-fld mm-rise mm-d4"><p class="mm-label">Reference number</p><div class="mm-field"><span class="mm-type">1234567890</span></div><p class="mm-hint">Find it in your GCash or bank receipt.</p></div>
      <span class="mm-cta mm-cta--inline mm-rise mm-d5">Send order</span>
    </div>
  </div>
  </div>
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
