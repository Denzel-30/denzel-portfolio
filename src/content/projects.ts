/**
 * Selected work. Everything in [brackets] is a placeholder for Denzel's real content.
 * Plan: two product/app flows and one DTC purchase journey.
 */
export type Project = {
  slug: string;
  title: string;
  kind: string;
  tagline: string;
  tags: string[];
  concept?: boolean;
  year: string;
  problem: string;
  role: string;
  outcome: string;
  /** Card and panel cover. Falls back to a placeholder when absent. */
  cover?: { src: string; alt: string };
  /** Full case study, shown in the side panel. A section can carry one figure. */
  caseStudy: { heading: string; body: string; figure?: { src: string; alt: string; caption: string } }[];
  /** Rows of screens shown side by side in the panel, each scrolling sideways. */
  compare?: { title?: string; intro: string; rows: ScreenRow[] };
  /** Full-width shots stacked in the panel, for wide (desktop) layouts. */
  gallery?: { title: string; intro?: string; shots: { src: string; alt: string; caption: string }[] };
  /** Live artefacts for this project: a design canvas, a design system, a prototype. */
  links?: { label: string; href: string }[];
  /**
   * Optional per-project accent. The key maps to a [data-accent="…"] rule in
   * globals.css that overrides --accent-text for this project's card and panel.
   */
  theme?: { accent: string };
};

export type ScreenRow = {
  label: string;
  tag: string;
  note: string;
  tone: "before" | "after";
  /** A live prototype shown first in the row, before the static screens. */
  prototype?: { id: "wayfare" | "truline"; alt: string; caption: string };
  screens: { src: string; alt: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "truline-journal",
    title: "Truline",
    kind: "Trading journal app",
    tagline: "A trading journal that grades every trade against your own rules, then asks instead of preaching.",
    tags: ["Trading", "Mobile & desktop", "Design system"],
    cover: {
      src: "/images/work/truline/cover.png",
      alt: "Truline's dark dashboard under the wordmark: total R over 46 trades with a green-and-red bar chart of R per trade, an 86% rules-kept ring, and a breakdown of win rate and average R by rule.",
    },
    year: "2026",
    problem: "Most trading journals hand out generic advice or sit there as a spreadsheet, and none check a trade against the rules you set for yourself.",
    role: "Research, the Night design system, hi-fi screens and the working prototype.",
    outcome: "Every trade is graded against your own rules, and the mentor stays quiet until the sample is large enough to mean anything.",
    caseStudy: [
      {
        heading: "Summary",
        body:
          "Truline is a free, local trading journal that grades each trade against your own written rules and acts as a quiet mentor. I designed it dark-only, with one violet accent and colour reserved for money.",
      },
      {
        heading: "Problem",
        body:
          "A journal only helps if you trust it. Most either preach with generic advice or are just a spreadsheet, and none of them check a trade against the rules you actually set. I wanted feedback that is specific, honest about small samples, and never scolding.",
      },
      {
        heading: "My role",
        body:
          "I owned it end to end: the research, the Night design system, the hi-fi screens across phone, tablet and desktop, and the working prototype. The screens shown use clearly labelled sample data.",
      },
      {
        heading: "Constraints",
        body:
          "Dark only, one violet accent, and green and red reserved for profit and loss — never decoration. Every figure is set in mono so numbers line up. It stays free and local: your data never leaves the device.",
      },
      {
        heading: "Process",
        body:
          "I built the Night design system first — tokens, type and components — so every screen was assembled from the same parts. Then I designed the core loop and the edge cases around it.",
        figure: {
          src: "/images/work/truline/system.png",
          alt: "The Truline Night design system sheet: surface and text colours with hex values, the violet and money palettes, the Geist and Chivo Mono type scale, and buttons, controls and rule-grade components.",
          caption: "The Night design system: the tokens, type and components every screen is built from.",
        },
      },
      {
        heading: "Key decisions",
        body:
          "Two calls shaped everything. Trades are graded against your own rules, not a generic checklist. And the mentor only counts and asks — it marks anything under a real sample size “Tentative” and never tells you what to trade.",
      },
      {
        heading: "Iterations",
        body:
          "I checked every colour pair against contrast ratios and added colour-blind and greyscale modes, so profit and loss never rest on colour alone. Correlations carry a standing footnote: they show what happened together, not what caused it.",
      },
      {
        heading: "Result",
        body:
          "The core loop is tight: log a trade, see it graded against your rules, and read the mentor's questions. Colour means one thing, figures stay legible, and the app is honest about how little a handful of trades can tell you.",
      },
      {
        heading: "What I’d change",
        body:
          "I'd add a weekly review that gathers the mentor's open questions in one place, so reflection has a natural home.",
      },
      {
        heading: "Where AI helped, where I decided",
        body:
          "AI sped up research and draft copy and pushed back on my assumptions. The design decisions — the colour discipline, the rules-based grading, the mentor's restraint — were mine.",
      },
    ],
    compare: {
      title: "A walk through the product",
      intro: "Phone screens at the same scale. Scroll each row sideways.",
      rows: [
        {
          label: "The core loop",
          tag: "Log → review → mentor",
          tone: "after",
          note: "The loop you run on every trade: log it, see it graded against your rules, then hear the mentor.",
          prototype: {
            id: "truline",
            alt: "Animated prototype of Truline's core loop: logging a trade with R computed to +1.50, the scorecard grading 2 of 3 rules kept, then the mentor's tentative stats and a question.",
            caption: "Interactive prototype",
          },
          screens: [
            { src: "/images/work/truline/rules.png", alt: "The Rules screen: entry, risk and management groups, each holding the trader's own written rules, graded across 46 trades.", caption: "Your rules" },
            { src: "/images/work/truline/log.png", alt: "The Log a trade sheet: R multiple computed to +1.50 R, direction Long selected, with instrument, entry, stop and exit prices.", caption: "Log a trade" },
            { src: "/images/work/truline/review.png", alt: "A trade review: result +1.50 R, a ring showing 2 of 3 rules kept with one N/A not counted, a mentor question and the scorecard.", caption: "Scorecard" },
          ],
        },
        {
          label: "The mentor earns its voice",
          tag: "14 → 26 → 46 trades",
          tone: "after",
          note: "With few trades it only counts. Averages and drift stay hidden and small samples read “Tentative”, until there is enough to mean something.",
          screens: [
            { src: "/images/work/truline/mentor-14.png", alt: "Mentor at 14 trades: counts only, with no averages, drift or advice shown yet.", caption: "14 trades" },
            { src: "/images/work/truline/mentor-26.png", alt: "Mentor at 26 trades: tentative averages appear, groups under ten trades still show counts only, and drift stays hidden.", caption: "26 trades" },
            { src: "/images/work/truline/mentor-46.png", alt: "Mentor at 46 trades: trade count, win rate, average R and an edge-drift note, every figure still marked Tentative.", caption: "46 trades" },
          ],
        },
        {
          label: "Colour that survives any eyes",
          tag: "Three P/L modes",
          tone: "after",
          note: "The same trade list in the default palette, a colour-blind-safe one, and greyscale where the sign and a triangle carry the meaning.",
          screens: [
            { src: "/images/work/truline/pl-default.png", alt: "A trade list in the default palette: gains in green, losses in red.", caption: "Green / red (default)" },
            { src: "/images/work/truline/pl-cvd.png", alt: "The same trade list in a colour-blind-safe palette: gains in blue, losses in orange.", caption: "Colour-blind-safe" },
            { src: "/images/work/truline/pl-greyscale.png", alt: "The same trade list in greyscale, where a sign and a triangle, not colour, carry profit and loss.", caption: "Greyscale" },
          ],
        },
        {
          label: "Everyday screens",
          tag: "Trades · Settings",
          tone: "after",
          note: "The trade list you live in, and settings that keep your data local with a reminder to export.",
          screens: [
            { src: "/images/work/truline/trades.png", alt: "The trade list: each row shows instrument, direction, result in R and how many rules were kept, with filters above.", caption: "Trade list" },
            { src: "/images/work/truline/settings.png", alt: "Settings: local storage use and an export reminder, since the data never leaves the device.", caption: "Settings & backup" },
          ],
        },
      ],
    },
    gallery: {
      title: "On the desktop",
      intro: "Key desktop screens at a normal window size; the longer ones also show a scrolled-down view.",
      shots: [
        { src: "/images/work/truline/desktop-trades-top.png", alt: "Trades on desktop: a sidebar, the trade list with result in R, rules kept and a thumbnail per row, and a detail panel grading the selected trade on the right.", caption: "Trade list, with the selected trade graded on the right." },
        { src: "/images/work/truline/desktop-log-top.png", alt: "Logging a trade on desktop: the trade form with instrument, direction, prices, and R computed live in a panel on the right.", caption: "Log a trade: the form, with R computed live on the right." },
        { src: "/images/work/truline/desktop-review-top.png", alt: "A trade reviewed on desktop: result in R, rules kept, a mentor question, and a panel explaining why a rule broke.", caption: "A trade reviewed: result, rules kept, and why a rule broke." },
        { src: "/images/work/truline/desktop-review-scroll.png", alt: "The review screen scrolled down to the full scorecard, a candlestick chart kept as evidence, and the trade note.", caption: "Scrolled down: the scorecard, chart evidence and note." },
        { src: "/images/work/truline/desktop-mentor-top.png", alt: "Mentor on desktop: total R over 46 trades with a green-and-red bar chart of R per trade, a rules-kept ring at 86 percent, win rate and average R, and a reflective question.", caption: "Mentor: R per trade, the rules-kept ring, and a question to sit with." },
      ],
    },
  },
  {
    slug: "wayfare-checkout",
    title: "Wayfare",
    kind: "DTC purchase journey",
    tagline: "A travel checkout that tells you the whole price up front, and never changes it before you pay.",
    tags: ["Travel", "Mobile web", "Checkout"],
    cover: {
      src: "/images/work/wayfare/cover.png",
      alt: "Phone screens of the Wayfare checkout: who is travelling with the all-in total at the top, how you pay with the same total unchanged, and the booked confirmation.",
    },
    year: "2025",
    problem: "Travel has the highest checkout abandonment of any category, mostly because of late fees and long forms.",
    role: "Research, UX strategy, design system, UI and prototype.",
    outcome: "A long required form becomes five fields, and the total never changes.",
    caseStudy: [
      {
        heading: "Summary",
        body:
          "Wayfare's checkout was one long form that showed the real price last. I redesigned it as a short flow where the all-in total is always the largest number on screen.",
      },
      {
        heading: "Problem",
        body:
          "Late extra costs are the top reason people abandon a checkout, and travel loses the most people of any category. Travellers can't see the real total until they've already filled in the form.",
      },
      {
        heading: "My role",
        body:
          "I owned the work end to end: research, low-fi directions, design system, hi-fi screens and the working prototype.",
      },
      {
        heading: "Constraints",
        body:
          "The total shown at the start has to equal the total charged, and guest checkout is the default. Phone first at 390px with 44px touch targets.",
      },
      {
        heading: "Process",
        body:
          "I started from published checkout research, mapped the original flow, then explored three directions for where price honesty should be enforced. The strongest became the final design.",
        figure: {
          src: "/images/work/wayfare/concepts.png",
          alt: "Low-fidelity wireframes of three directions: A total-first, B price-locked steps, C all-in results, each with its trade-off and dead end written beneath.",
          caption: "Three directions that enforce price honesty in different places.",
        },
      },
      {
        heading: "Key decisions",
        body:
          "The all-in total is the largest figure on every screen, and any fee Wayfare doesn't collect is labelled with who takes it and when. There are no countdowns, scarcity counters or red prices.",
        figure: {
          src: "/images/work/wayfare/hifi.png",
          alt: "Design system sheet: the blue colour tokens with contrast ratios, the Geist type scale with tabular numerals, and the core components (call to action, field, chip, payment tile) in their states.",
          caption: "Design system: the tokens and components every screen is built from.",
        },
      },
      {
        heading: "Iterations",
        body:
          "I checked every colour pair against contrast ratios and fixed four failures, including two on selected rows. I also reviewed the screens against the style spec and tightened it where it had gaps.",
      },
      {
        heading: "Result",
        body:
          "Booking now takes five fields instead of a long required form, and the total is identical from the first screen to the charge.",
      },
      {
        heading: "What I\u2019d change",
        body:
          "I'd put the all-in price in search results, so far fewer people reach checkout without knowing the real cost.",
      },
      {
        heading: "Where AI helped, where I decided",
        body:
          "AI sped up research and drafting and challenged my assumptions. The design decisions were mine.",
      },
    ],
    compare: {
      intro: "Same phone frame, same scale. Scroll each row sideways.",
      rows: [
        {
          label: "Before",
          tag: "Original flow",
          tone: "before",
          note: "One long page of required fields, and no total.",
          screens: [
            { src: "/images/work/wayfare/before-1.png", alt: "Top of the original checkout page: a nightly rate of 96 euros, taxes and fees calculated at the final step, then an account form with email and two password fields.", caption: "Top of the page" },
            { src: "/images/work/wayfare/before-2.png", alt: "Bottom of the original checkout page: guest details including passport number and billing address, a continue button, and four fees in small print beneath it.", caption: "Scrolled to the bottom" },
          ],
        },
        {
          label: "After",
          tag: "Redesign",
          tone: "after",
          note: "Five fields to book, and the same total at every step.",
          prototype: {
            id: "wayfare",
            alt: "Animated prototype of the checkout playing in order: the all-in total of 371.60 euros rolls in, stays marked unchanged at payment with Card selected, and the booked check draws in.",
            caption: "Interactive prototype",
          },
          screens: [
            { src: "/images/work/wayfare/after-1.png", alt: "First step, who is travelling: the all-in total of 371.60 euros with every fee itemised, then first name, last name, email and an optional arrival time.", caption: "1 \u00b7 Who\u2019s travelling" },
            { src: "/images/work/wayfare/after-2.png", alt: "Payment step, how you pay: the total marked unchanged, four payment method tiles with Card selected, card fields and a pay button showing the same amount.", caption: "2 \u00b7 How you pay" },
            { src: "/images/work/wayfare/after-3.png", alt: "Confirmation, booked: 350.60 euros charged to the card, 21 euros due at the hotel, a 371.60 euro total for the trip, and an optional account offer.", caption: "3 \u00b7 Booked" },
          ],
        },
      ],
    },
  },
  {
    slug: "freshfields",
    title: "Freshfields",
    kind: "Farmers market app",
    tagline: "One app that gets a local farmers market's vendors seen and paid, and gets buyers to them.",
    tags: ["Marketplace", "Mobile app", "Two-sided"],
    year: "2024",
    theme: { accent: "freshfields" },
    cover: {
      src: "/images/work/freshfields/cover.webp",
      alt: "Freshfields case-study cover: the app's pin-and-field logo and wordmark beside a fan of real screens — the market home, the get-started and login flow, the vendor dashboard and a lettuce product page — on a green backdrop.",
    },
    problem:
      "The market's website was outdated and hard to use, so vendors stayed invisible and buyers couldn't find produce, events or who was selling.",
    role: "Lead Designer — research, wireframes, design system and UI.",
    outcome:
      "One app serves both sides from a shared design system, with a wallet and digital payments answering the cash-only problem.",
    caseStudy: [
      {
        heading: "Summary",
        body:
          "Freshfields is a mobile app for a local farmers market. It helps vendors get seen and get paid, and helps buyers find produce, events and the people selling them — one product serving both sides.",
      },
      {
        heading: "Problem",
        body:
          "The market's existing website was outdated and hard to use, which kept online engagement low and vendors hard to find. Buyers had little to go on before a visit: who was selling, what they had, and when events were on.",
      },
      {
        heading: "My role",
        body:
          "A six-week freelance engagement for a real client. I was Lead Designer across the whole project — research, wireframes, the design system, and the final UI for both the buyer and vendor sides.",
      },
      {
        heading: "Constraints",
        body:
          "Six weeks, and two audiences in one product. Mobile app only: vendors manage stock and take payment at the stall, buyers browse on the go, so the phone fits both.",
      },
      {
        heading: "Process",
        body:
          "I ran interviews and surveys with visitors, vendors and community members, watched how people moved through the market, and read the site analytics. Vendors struggled with visibility, tracking stock on busy days and cash-only payments; buyers struggled with cash, thin information before a visit and crowds. Two personas anchored it: Carlos, an organic farmer who wants visibility and simpler sales, and Emma, a busy parent who wants fresh produce, faster.",
      },
      {
        heading: "Key decisions",
        body:
          "A few calls shaped it. One app for both roles, sharing a single design system. A wallet and digital payments to answer the cash-only pain on both sides. A premium tier — monthly discounts and free delivery — to bring buyers back. The main trade-off was density: simple browsing for buyers, denser data for vendors.",
        figure: {
          src: "/images/work/freshfields/ds/design-system.webp",
          alt: "The Freshfields design system in one sheet: the colour ramps (brand green plus Neutral, Primary, Auxiliary, Danger, Warning, Success and Info, each 50 to 700), the Mulish type scale, the outline icon library across eight categories, and the bottom navigation bar with each tab active.",
          caption: "The shared design system — colour, type, icons and navigation in one place.",
        },
      },
      {
        heading: "Result",
        body:
          "The final app covers six flows: sign-up and login, browsing and buying, the basket, the vendor side, order tracking, and the account. The designs were validated through user testing, refined, and handed off to developers.",
      },
      {
        heading: "What I’d measure next",
        body:
          "Vendor profile views, the share of payments made digitally, and completed orders — the signals that would show whether visibility and payments actually improved.",
      },
      {
        heading: "What I’d change",
        body:
          "I'd swap the purple accents on the vendor side for the brand green, keeping amber and red for order status, and use consistent sample addresses and a real map location across the tracking screens.",
      },
      {
        heading: "Where AI helped, where I decided",
        body:
          "AI helped turn my original project slides into this written case study. The design work and the decisions here are mine; I reviewed and approved the write-up.",
      },
    ],
    compare: {
      title: "From wireframes to the final UI",
      intro:
        "I sketched the whole app in low fidelity first, then built every flow in the final interface: onboarding, the customer journey, the basket, the vendor side, logistics and the account.",
      rows: [
        {
          label: "Wireframes",
          tag: "Low fidelity",
          tone: "before",
          note: "The full app sketched in grayscale — browsing, product, basket, payment, delivery, orders, tracking, the account and the vendor dashboard — before any colour or type.",
          screens: [
            { src: "/images/work/freshfields/wireframes/home.webp", alt: "Wireframe of the market home: a search field, a promo banner, category chips, and rows of vendor and produce cards grouped under Featured and Direct to Farmers Market.", caption: "Home" },
            { src: "/images/work/freshfields/wireframes/product.webp", alt: "Wireframe of a product page: a large image placeholder, title, category and rating, a quantity stepper, a description, related shops, and an Add to basket bar.", caption: "Product" },
            { src: "/images/work/freshfields/wireframes/basket.webp", alt: "Wireframe of the basket: stacked order cards, each with a shop, a rating, and View order and View shop actions.", caption: "Basket" },
            { src: "/images/work/freshfields/wireframes/payment.webp", alt: "Wireframe of payment methods: a linked wallet with a balance, bank accounts and other e-wallets in grouped lists.", caption: "Payment" },
            { src: "/images/work/freshfields/wireframes/shipping.webp", alt: "Wireframe of the shipping details screen.", caption: "Shipping" },
            { src: "/images/work/freshfields/wireframes/orders.webp", alt: "Wireframe of the orders tab, listing a buyer's past and active orders.", caption: "Orders" },
            { src: "/images/work/freshfields/wireframes/tracking.webp", alt: "Wireframe of live order tracking, following a delivery on its way.", caption: "Tracking" },
            { src: "/images/work/freshfields/wireframes/account.webp", alt: "Wireframe of the account details screen.", caption: "Account" },
            { src: "/images/work/freshfields/wireframes/services.webp", alt: "Wireframe of the services screen.", caption: "Services" },
            { src: "/images/work/freshfields/wireframes/vendor.webp", alt: "Wireframe of the vendor dashboard: summary tiles and a revenue chart for the seller side.", caption: "Vendor dashboard" },
          ],
        },
        {
          label: "Onboarding",
          tag: "High fidelity",
          tone: "after",
          note: "The entry flow in the final interface: a brand splash, a get-started screen, and sign-in with email or a social account.",
          screens: [
            { src: "/images/work/freshfields/hifi/splash.webp", alt: "Final splash screen: the white Freshfields pin-and-field logo and wordmark centred on the brand green.", caption: "Splash" },
            { src: "/images/work/freshfields/hifi/get-started.webp", alt: "Get-started screen: a photograph of fresh tomatoes with the Freshfields mark, the line Get started with Freshfields, and a green Continue button.", caption: "Get started" },
            { src: "/images/work/freshfields/hifi/login.webp", alt: "Sign-in screen: an email field with a green Continue button, and Continue with Apple, Google or Email below.", caption: "Sign in" },
          ],
        },
        {
          label: "Customer user flow",
          tag: "Browse",
          tone: "after",
          note: "Where a buyer starts: the home feed of featured produce and nearby markets, and the market list of local farms.",
          screens: [
            { src: "/images/work/freshfields/hifi/home.webp", alt: "Home: a search field, a free-delivery banner, category chips, and featured produce and farmers-market vendors.", caption: "Home" },
            { src: "/images/work/freshfields/hifi/market.webp", alt: "Market: a discount banner and a list of farmers-market vendors, each with a photo, rating and short description.", caption: "Market" },
          ],
        },
        {
          label: "Basket",
          tag: "Buy",
          tone: "after",
          note: "Choosing produce and checking out: a product page with quantity and price, then baskets grouped by farm.",
          screens: [
            { src: "/images/work/freshfields/hifi/product.webp", alt: "Product details for lettuce: photo, rating, a quantity stepper set to 3, a description, related shops and an Add 3 to basket button.", caption: "Product details" },
            { src: "/images/work/freshfields/hifi/basket.webp", alt: "Baskets: one card per farm, with upcoming orders or item count and View order or View basket buttons.", caption: "Basket details" },
          ],
        },
        {
          label: "Vendor user flow",
          tag: "Sell",
          tone: "after",
          note: "The seller side: a dashboard of sales at a glance, the vendor menu, and orders with every transaction and its status.",
          screens: [
            { src: "/images/work/freshfields/hifi/vendor-dashboard.webp", alt: "Vendor dashboard: tiles for revenue, products sold, customers, average order, store visitors and returned items, and a yearly revenue chart.", caption: "Vendor dashboard" },
            { src: "/images/work/freshfields/hifi/vendor-menu.webp", alt: "Vendor menu: Dashboard, Search, Orders, Products and Chat Support, then tools and settings, with Logout at the bottom.", caption: "Menu" },
            { src: "/images/work/freshfields/hifi/orders.webp", alt: "Orders tab: payment overview, a filterable transactions table with status for each product, and a product distribution bar.", caption: "Orders" },
          ],
        },
        {
          label: "Logistics user flow",
          tag: "Deliver",
          tone: "after",
          note: "After checkout: package details with a delivery timeline, and live tracking on a map.",
          screens: [
            { src: "/images/work/freshfields/hifi/package.webp", alt: "Package details: an on-the-way banner with a Live Tracking button, order, shipper and recipient details, and a timeline from order confirmed to delivery attempted.", caption: "Shipping details" },
            { src: "/images/work/freshfields/hifi/tracking.webp", alt: "Live tracking: a map with the delivery route in green to a red pin, an arrival notice, and the latest delivery steps.", caption: "Live tracking" },
          ],
        },
        {
          label: "Account details",
          tag: "Manage",
          tone: "after",
          note: "The buyer's account: profile, membership and settings, and payment methods with the FreshPay wallet.",
          screens: [
            { src: "/images/work/freshfields/hifi/account.webp", alt: "Account: a Subscribe to Premium banner, then My Account, Membership with accumulated points, General settings and Log out.", caption: "Account details" },
            { src: "/images/work/freshfields/hifi/payment.webp", alt: "Payment methods: the FreshPay wallet with its balance and Apple Card linked, bank accounts and cards, and other e-wallets.", caption: "Payment methods" },
          ],
        },
      ],
    },
  },
];
