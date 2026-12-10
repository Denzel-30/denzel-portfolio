/*
 * Freshfields customer buy flow: Home -> Product -> Basket -> Pay.
 * Placeholder recreation from Denzel's design-system brief, pending the real
 * screens. Authored at 390x844. All classes are ff-*; everything is scoped
 * under .ffp (see freshfields-proto.css). Sample data only.
 */

const FRAME =
  "width:390px;height:844px;display:flex;flex-direction:column;background:#F7F9F5;overflow:hidden";

const leaf =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20c0-8 6-14 16-14 0 10-6 16-16 14z" fill="#01743A" opacity=".18"/><path d="M4 20c0-8 6-14 16-14 0 10-6 16-16 14zM8 16c3-4 6-6 9-7" stroke="#01743A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const basketIco = (c = "#1F1F1F") =>
  `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 8h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const back =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 5l-7 7 7 7" stroke="#1F1F1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const star =
  '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.9 6.7 19.5l1.1-6L3.4 9.3l6-.8L12 3z" fill="#FFAF28"/></svg>';
const plus =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 6v12M6 12h12" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>';
const navIco = (d: string, on: boolean) =>
  `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">${d.replace(/COL/g, on ? "#01743A" : "#A4A8A0")}</svg>`;
const icHome = navIco('<path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1v-8z" stroke="COL" stroke-width="1.6" stroke-linejoin="round"/>', true);
const icMarket = navIco('<path d="M5 9h14l-1 10H6L5 9zM4 9l1.2-3.5h13.6L20 9" stroke="COL" stroke-width="1.6" stroke-linejoin="round"/>', false);
const icBasket = navIco('<path d="M6 9h12l-1 9H7L6 9zM9 9V7a3 3 0 0 1 6 0v2" stroke="COL" stroke-width="1.6" stroke-linejoin="round"/>', false);
const icUser = navIco('<circle cx="12" cy="8.5" r="3.3" stroke="COL" stroke-width="1.6"/><path d="M5.5 19a6.5 6.5 0 0 1 13 0" stroke="COL" stroke-width="1.6" stroke-linecap="round"/>', false);

const nav = `<nav class="ff-nav">
  <span class="ff-nav-i is-on">${icHome}Home</span>
  <span class="ff-nav-i">${icMarket}Market</span>
  <span class="ff-nav-i">${icBasket}Basket</span>
  <span class="ff-nav-i">${icUser}Account</span>
</nav>`;

function productCard(opts: { name: string; vendor: string; price: string; press?: boolean; delay: string }) {
  return `<div class="ff-card ff-rise ${opts.delay} ${opts.press ? "ff-press" : ""}" style="padding:10px;display:flex;flex-direction:column;gap:8px">
    <div class="ff-pic" style="height:96px;border-radius:11px">${opts.press ? '<span style="position:absolute;top:8px;left:8px">' + leaf + "</span>" : ""}</div>
    <div>
      <p style="font-size:14px;font-weight:700;line-height:1.2">${opts.name}</p>
      <p style="font-size:11px;color:#8E8E8E;margin-top:2px">${opts.vendor}</p>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between">
      <span class="ff-mn" style="font-size:15px;font-weight:800;color:#01743A">${opts.price}</span>
      <span class="ff-add" aria-hidden="true">${plus}</span>
    </div>
  </div>`;
}

const home = `<div style="${FRAME}">
  <header style="padding:26px 20px 12px">
    <div style="display:flex;align-items:flex-start;justify-content:space-between">
      <div>
        <p style="font-size:11px;font-weight:700;letter-spacing:.08em;color:#8E8E8E">GOOD MORNING</p>
        <p class="ff-fr" style="font-size:27px;color:#01743A;line-height:1.1;margin-top:2px">Freshfields</p>
      </div>
      <span style="position:relative;display:flex;width:44px;height:44px;align-items:center;justify-content:center;border-radius:13px;background:#FFFFFF;border:1px solid #E7EAE2">
        ${basketIco()}<span style="position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;padding:0 4px;border-radius:999px;background:#FFAF28;color:#3A2A00;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center">2</span>
      </span>
    </div>
    <div class="ff-rise ff-d1" style="margin-top:14px;display:flex;align-items:center;gap:10px;height:48px;padding:0 14px;border-radius:14px;background:#FFFFFF;border:1px solid #E7EAE2">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="#8E8E8E" stroke-width="1.7"/><path d="M16 16l4 4" stroke="#8E8E8E" stroke-width="1.7" stroke-linecap="round"/></svg>
      <span style="font-size:14px;color:#8E8E8E">Search produce, vendors&hellip;</span>
    </div>
  </header>
  <div style="flex:1 1 auto;overflow:hidden;padding:2px 20px 0">
    <div class="ff-rise ff-d2" style="display:flex;gap:8px;margin-bottom:14px">
      <span class="ff-chip is-on">Vegetables</span><span class="ff-chip">Fruit</span><span class="ff-chip">Dairy</span><span class="ff-chip">Bakery</span>
    </div>
    <div class="ff-card ff-rise ff-d3" style="position:relative;overflow:hidden;padding:16px 18px;border:0;background:linear-gradient(120deg,#01743A 0%,#018241 100%);box-shadow:0 12px 28px rgba(1,116,58,.26)">
      <span class="ff-amber" style="background:#FFAF28;color:#3A2A00">Premium</span>
      <p style="margin-top:10px;font-size:18px;font-weight:800;color:#FFFFFF;line-height:1.25">Free delivery &amp;<br/>monthly discounts</p>
      <p style="margin-top:4px;font-size:12px;color:rgba(255,255,255,.82)">Join Freshfields Premium</p>
    </div>
    <div class="ff-rise ff-d4" style="display:flex;align-items:baseline;justify-content:space-between;margin:16px 2px 10px">
      <p style="font-size:17px;font-weight:800">Fresh picks</p><span style="font-size:12px;font-weight:700;color:#01743A">See all</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      ${productCard({ name: "Organic Curly Kale", vendor: "Green Valley Farm", price: "€3.50", press: true, delay: "ff-d5" })}
      ${productCard({ name: "Heirloom Tomatoes", vendor: "Sunrise Growers", price: "€2.80", delay: "ff-d6" })}
    </div>
  </div>
  ${nav}
</div>`;

const product = `<div style="${FRAME}">
  <header style="display:flex;align-items:center;justify-content:space-between;padding:24px 20px 8px">
    <span style="display:flex;width:40px;height:40px;align-items:center;justify-content:center;border-radius:12px;background:#FFFFFF;border:1px solid #E7EAE2">${back}</span>
    <p style="font-size:15px;font-weight:700">Product</p>
    <span style="display:flex;width:40px;height:40px;align-items:center;justify-content:center;border-radius:12px;background:#FFFFFF;border:1px solid #E7EAE2">${basketIco()}</span>
  </header>
  <div style="flex:1 1 auto;overflow:hidden;padding:6px 20px 0">
    <div class="ff-pic ff-rise ff-d1" style="height:252px;border-radius:20px">
      <span style="position:absolute;top:14px;left:14px" class="ff-amber">${leaf} Organic</span>
    </div>
    <div class="ff-rise ff-d3" style="margin-top:16px">
      <h1 style="font-size:24px;font-weight:800;line-height:1.15">Organic Curly Kale</h1>
      <div style="display:flex;align-items:center;gap:10px;margin-top:8px">
        <span style="font-size:13px;color:#4B4B4B">Green Valley Farm</span>
        <span style="display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:700;color:#1F1F1F">${star}4.9</span>
      </div>
      <p style="margin-top:12px;font-size:14px;line-height:1.5;color:#4B4B4B">Picked this morning. Crisp, slightly sweet leaves grown without synthetic pesticides, a short drive from the market.</p>
    </div>
    <div class="ff-rise ff-d4" style="display:flex;align-items:center;justify-content:space-between;margin-top:16px">
      <div class="ff-step"><button aria-hidden="true">&minus;</button><span class="ff-mn">1</span><button aria-hidden="true">+</button></div>
      <span class="ff-amber">In stock</span>
    </div>
  </div>
  <div class="ff-rise ff-d5" style="padding:12px 20px 22px;background:linear-gradient(to top,#F7F9F5 72%,rgba(247,249,245,0))">
    <button class="ff-cta ff-press">${basketIco("#FFFFFF")}Add to basket &middot; <span class="ff-amt ff-mn">€3.50</span></button>
  </div>
</div>`;

function basketRow(name: string, vendor: string, qty: string, price: string, delay: string) {
  return `<div class="ff-rise ${delay}" style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #EDEFE9">
    <div class="ff-pic" style="width:60px;height:60px;border-radius:13px;flex:0 0 auto"></div>
    <div style="flex:1 1 auto;min-width:0">
      <p style="font-size:14px;font-weight:700">${name}</p>
      <p style="font-size:11px;color:#8E8E8E;margin-top:2px">${vendor}</p>
    </div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
      <span class="ff-mn" style="font-size:15px;font-weight:800;color:#01743A">${price}</span>
      <span class="ff-mn" style="font-size:12px;color:#8E8E8E">Qty ${qty}</span>
    </div>
  </div>`;
}

const basket = `<div style="${FRAME}">
  <header style="display:flex;align-items:center;justify-content:space-between;padding:24px 20px 8px">
    <span style="display:flex;width:40px;height:40px;align-items:center;justify-content:center;border-radius:12px;background:#FFFFFF;border:1px solid #E7EAE2">${back}</span>
    <p style="font-size:15px;font-weight:700">Your basket</p>
    <span style="font-size:12px;font-weight:700;color:#8E8E8E">2 items</span>
  </header>
  <div style="flex:1 1 auto;overflow:hidden;padding:6px 20px 0">
    ${basketRow("Organic Curly Kale", "Green Valley Farm", "2", "€7.00", "ff-d1")}
    ${basketRow("Sourdough Loaf", "Mill Lane Bakery", "1", "€4.50", "ff-d2")}
    <div class="ff-card ff-rise ff-d4" style="margin-top:18px;padding:16px 18px">
      <div style="display:flex;justify-content:space-between;font-size:14px;color:#4B4B4B"><span>Subtotal</span><span class="ff-mn">€11.50</span></div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:14px;color:#4B4B4B"><span>Delivery</span><span class="ff-amber">Free &middot; Premium</span></div>
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:14px;padding-top:14px;border-top:1px dashed #E1E5DB"><span style="font-size:15px;font-weight:800">Total</span><span class="ff-mn" style="font-size:22px;font-weight:800;color:#01743A">€11.50</span></div>
    </div>
  </div>
  <div class="ff-rise ff-d5" style="padding:12px 20px 22px;background:linear-gradient(to top,#F7F9F5 72%,rgba(247,249,245,0))">
    <button class="ff-cta ff-press">Checkout &middot; <span class="ff-amt ff-mn">€11.50</span></button>
  </div>
</div>`;

function payRow(label: string, sub: string, icon: string, on: boolean, delay: string) {
  return `<div class="ff-pm ${on ? "is-on" : ""} ff-rise ${delay}">
    <span class="ff-ic">${icon}</span>
    <div style="flex:1 1 auto"><p style="font-size:14px;font-weight:700">${label}</p><p style="font-size:12px;color:#8E8E8E;margin-top:1px">${sub}</p></div>
    <span class="ff-rad" aria-hidden="true"></span>
  </div>`;
}
const walletIco = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="3" stroke="#01743A" stroke-width="1.6"/><path d="M16 12h2" stroke="#01743A" stroke-width="1.8" stroke-linecap="round"/><path d="M3 9h12" stroke="#01743A" stroke-width="1.6"/></svg>';
const cardIco = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2.4" stroke="#01743A" stroke-width="1.6"/><path d="M3 10h18" stroke="#01743A" stroke-width="1.6"/></svg>';
const appleIco = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 12.5c0-2 1.6-3 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 7.9.6.9 1.4 2 2.4 1.9.9 0 1.3-.6 2.4-.6s1.4.6 2.4.6 1.7-.9 2.3-1.8c.5-.7.8-1.5.8-1.5s-1.5-.6-1.5-2.3z" fill="#01743A"/><path d="M14 6.5c.5-.6.8-1.5.7-2.3-.7 0-1.6.5-2.1 1.1-.5.5-.9 1.4-.8 2.2.8.1 1.6-.4 2.2-1z" fill="#01743A"/></svg>';

const pay = `<div style="${FRAME}">
  <header style="display:flex;align-items:center;justify-content:space-between;padding:24px 20px 8px">
    <span style="display:flex;width:40px;height:40px;align-items:center;justify-content:center;border-radius:12px;background:#FFFFFF;border:1px solid #E7EAE2">${back}</span>
    <p style="font-size:15px;font-weight:700">Payment</p>
    <span style="width:40px"></span>
  </header>
  <div style="flex:1 1 auto;overflow:hidden;padding:6px 20px 0">
    <div class="ff-card ff-rise ff-d1" style="padding:18px;display:flex;align-items:flex-end;justify-content:space-between">
      <div><p style="font-size:12px;font-weight:700;letter-spacing:.06em;color:#8E8E8E">TOTAL</p><p class="ff-mn" style="font-size:32px;font-weight:800;color:#01743A;line-height:1;margin-top:6px">€11.50</p></div>
      <span class="ff-amber">${leaf} 2 vendors</span>
    </div>
    <p class="ff-rise ff-d2" style="font-size:13px;font-weight:800;letter-spacing:.04em;color:#8E8E8E;margin:18px 2px 10px">PAY WITH</p>
    <div style="display:flex;flex-direction:column;gap:10px">
      ${payRow("Freshfields Wallet", "Balance €24.00", walletIco, true, "ff-d3")}
      ${payRow("Card", "Visa ···· 4291", cardIco, false, "ff-d4")}
      ${payRow("Apple Pay", "Default card", appleIco, false, "ff-d5")}
    </div>
    <div class="ff-rise ff-d6" style="display:flex;align-items:center;gap:8px;margin-top:16px;font-size:12px;color:#8E8E8E">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V6l7-3z" stroke="#8E8E8E" stroke-width="1.4"/></svg>
      Payments are encrypted and held in escrow until pickup.
    </div>
  </div>
  <div class="ff-rise ff-d7" style="padding:12px 20px 22px;background:linear-gradient(to top,#F7F9F5 72%,rgba(247,249,245,0))">
    <button class="ff-cta ff-press">Pay <span class="ff-amt ff-mn">€11.50</span></button>
  </div>
</div>`;

export const SCREENS = [home, product, basket, pay];
export const STEP_LABELS = ["Home", "Produce", "Basket", "Pay"];
