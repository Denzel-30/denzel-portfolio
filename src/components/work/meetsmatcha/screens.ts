// Authored from the live Meets Matcha screens (Menu → Cart → Pay → Confirmed).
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

/** 1 — Menu: two drinks already added, the cart bar carrying the running total. */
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

/** 2 — Cart: the lines, the total, and one way forward. */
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

/** 3 — Pay: the QR, the account name, and the reference number typing itself in. */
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

/** 4 — Confirmed: the shop checked the payment, so the page becomes a receipt. */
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

export const SCREENS: string[] = [MENU, CART, PAY, CONFIRMED];
