/**
 * Selected work. Everything in [brackets] is a placeholder for Denzel's real content.
 * Plan: two product/app flows and one DTC purchase journey.
 */
/** An image with its real pixel size, so the browser reserves the right box
 *  before it loads and the panel does not jump as the screens come in. */
export type Shot = { src: string; alt: string; caption: string; w: number; h: number };

/** A video with sound, started by the visitor. */
export type Video = { src: string; poster: string; alt: string; caption: string; w: number; h: number };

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
  cover?: { src: string; alt: string; w: number; h: number };
  /** Silent looping film over the panel cover, 16:10 (sources in films/). */
  film?: string;
  /** The same film at card size, for the open Works card. */
  cardFilm?: string;
  /** Full case study, shown in the side panel. A section can carry one figure and one video. */
  caseStudy: { heading: string; body: string; figure?: Shot; video?: Video }[];
  /** Rows of screens shown side by side in the panel, each scrolling sideways. */
  compare?: { title?: string; intro: string; rows: ScreenRow[] };
  /** Full-width shots stacked in the panel, for wide (desktop) layouts. */
  gallery?: { title: string; intro?: string; shots: Shot[] };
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
  prototype?: { id: "wayfare" | "truline" | "meetsmatcha" | "samestack"; alt: string; caption: string };
  screens: Shot[];
};

export const projects: Project[] = [
  {
    slug: "samestack",
    title: "SameStack",
    kind: "Automation studio landing page",
    tagline: "Same tools. Smarter work.",
    tags: ["Automation", "Responsive web", "Motion"],
    cover: {
      src: "/images/work/samestack/cover.webp", w: 1600, h: 1000,
      alt: "The SameStack home page: the line Same tools. Smarter work. on warm ivory, a Book now button, and a mechanical kingfisher in teal and orange flying in from the right.",
    },
    film: "/images/work/samestack/film.mp4",
    cardFilm: "/images/work/samestack/film-card.mp4",
    year: "2026",
    problem:
      "Workflow automation is hard to picture. A list of services doesn't show a busy team what would change in their day.",
    role: "Brand direction, page design, motion and build.",
    outcome:
      "One page that shows automation running, from a messy inbox to a finished handoff, and ends on one action.",
    links: [{ label: "samestack.io", href: "https://samestack.io" }],
    caseStudy: [
      {
        heading: "Summary",
        body:
          "SameStack is a workflow automation studio that connects the tools a team already uses. I designed and built its landing page, where every section shows the work instead of describing it.",
      },
      {
        heading: "Problem",
        body:
          "Automation is invisible when it works, so most pages about it fall back on abstract graphics. Visitors needed to see a task they recognise get easier.",
      },
      {
        heading: "My role",
        body:
          "I set the brand direction and design system, shaped every section and its motion, and took the page to a live site. The names and figures inside the demos are sample data.",
      },
      {
        heading: "Constraints",
        body:
          "It is a static page with no backend, so Book now opens an email. Every animation also needs a still version for people who turn motion off.",
      },
      {
        heading: "Process",
        body:
          "I started from the Kingfisher brand kit: warm ivory, deep petrol, teal, blue and one orange. I compared a dark and a light version, chose light, then worked through the page section by section.",
        figure: {
          src: "/images/work/samestack/desktop-flight.webp", w: 1600, h: 1000,
          alt: "The hero part-way through a scroll: the whole kingfisher in flight on warm ivory with a trail of thin teal lines behind it, above a row of connected tool logos.",
          caption: "Scrolling the hero sends the kingfisher across the page, wings, body and tail moving separately.",
        },
      },
      {
        heading: "Key decisions",
        body:
          "Each service gets its own working example: an intake desk, a handoff log and an approval screen. The simulator starts with the tangle of manual copy-pasting, then clears it into one route.",
      },
      {
        heading: "Iterations",
        body:
          "The services section began as three floating glass layers that looked good but meant nothing. I replaced them with real examples that also work on a phone.",
        figure: {
          src: "/images/work/samestack/services-first-version.webp", w: 2048, h: 1166,
          alt: "The first services section: the heading One stack. Three layers. beside three glowing glass slabs stacked in space, with no link to the services listed.",
          caption: "The first version: a stack of layers that explained nothing about the services.",
        },
      },
      {
        heading: "Result",
        body:
          "A visitor can watch a request get sorted, routed and approved before reading a full paragraph. Text on orange went from 2.78:1 to 4.95:1 contrast, and the page still makes sense with motion off.",
      },
      {
        heading: "What I’d change",
        body:
          "I'd let people pick a time on the page instead of opening an email.",
      },
      {
        heading: "Where AI helped, where I decided",
        body:
          "AI helped with early prototypes and wrote most of the code. The brand, the direction and the call to drop what wasn't working were mine.",
      },
    ],
    compare: {
      title: "A walk through the page",
      intro: "Phone screens at the same scale, with sample data. Scroll each row sideways.",
      rows: [
        {
          label: "The landing page",
          tag: "Hero → footer",
          tone: "after",
          note: "One scroll from the promise to a booking, with a working example at every stop.",
          prototype: {
            id: "samestack",
            alt: "Animated prototype of the whole landing page: the kingfisher takes off as the page scrolls, the three services open one after another with their examples running, the workflow simulator clears a tangle into one route, the process scenes play, a question opens, and the page ends on the footer.",
            caption: "Interactive prototype",
          },
          screens: [
            { src: "/images/work/samestack/home-hero.webp", w: 780, h: 1688, alt: "Phone hero: the line Same tools. Smarter work. on a frosted card with Book now and See it in action, and the kingfisher's wing rising behind it.", caption: "Hero" },
            { src: "/images/work/samestack/home-services.webp", w: 780, h: 1688, alt: "The services section: the heading Less busywork. Better handoffs., three expandable services, and the top of the intake example.", caption: "Services" },
            { src: "/images/work/samestack/home-faq.webp", w: 780, h: 1688, alt: "The questions section: the heading Common questions. with What should we automate first? open and three more questions below.", caption: "Questions" },
            { src: "/images/work/samestack/home-closing.webp", w: 780, h: 1688, alt: "The closing section: Let's streamline your needs. with a Book now button over a band of pale feathers, then the footer with links, email and social icons.", caption: "Closing" },
          ],
        },
        {
          label: "What each service means",
          tag: "Digitize · Automate · Build",
          tone: "after",
          note: "Every service opens its own small example, so the offer is something you watch rather than read.",
          screens: [
            { src: "/images/work/samestack/service-digitize.webp", w: 780, h: 1688, alt: "The intake example: a chat message with Monday and laptop highlighted, above three tickets that each have an owner, a due date and a next step.", caption: "Digitize manual work" },
            { src: "/images/work/samestack/service-automate.webp", w: 780, h: 1688, alt: "The automation example: a new inquiry passes through HubSpot, Route, Calendar and Slack, with a log line for each and a by hand versus automated comparison.", caption: "Automate handoffs" },
            { src: "/images/work/samestack/service-build.webp", w: 780, h: 1688, alt: "The custom software example: an approval screen where an invoice for 12,000 dollars has just been approved.", caption: "Build custom software" },
          ],
        },
        {
          label: "The workflow simulator",
          tag: "By hand → one route",
          tone: "after",
          note: "The same apps shown twice: first tangled in copy-pasting, then joined by a single path.",
          screens: [
            { src: "/images/work/samestack/simulator-by-hand.webp", w: 780, h: 1688, alt: "The simulator at the start: orange lines criss-cross between six app blocks on an isometric board, above the list of steps still to run.", caption: "By hand" },
            { src: "/images/work/samestack/simulator-route.webp", w: 780, h: 1688, alt: "The simulator mid-run: app blocks light up along one road as a packet moves between them, with the current step highlighted in the list.", caption: "One route" },
          ],
        },
        {
          label: "How it works",
          tag: "Map → test → launch",
          tone: "after",
          note: "Three looping scenes explain the process, joined by a line that fills as you scroll.",
          screens: [
            { src: "/images/work/samestack/process-map.webp", w: 780, h: 1688, alt: "From first task to launch: the first scene maps a request between people, marking where it waits and which step needs a person.", caption: "Map the handoffs" },
            { src: "/images/work/samestack/process-test.webp", w: 780, h: 1688, alt: "The second and third scenes: test cases ride a conveyor through gates, then a team switches the workflow live.", caption: "Test, then hand over" },
          ],
        },
      ],
    },
    gallery: {
      title: "On the desktop",
      intro: "The same page at a normal window size.",
      shots: [
        { src: "/images/work/samestack/desktop-hero.webp", w: 1600, h: 1000, alt: "The home page on desktop: Same tools. Smarter work. on the left, the kingfisher filling the right side, and a row of connected tool logos below.", caption: "Hero: one promise, one main action." },
        { src: "/images/work/samestack/desktop-services.webp", w: 1600, h: 1000, alt: "Services on desktop: the three services listed on the left with Automate handoffs open, and its running example on the right.", caption: "Services: the page holds still while scrolling steps through the three examples." },
        { src: "/images/work/samestack/desktop-simulator.webp", w: 1600, h: 1000, alt: "The workflow simulator on desktop: an isometric board of app blocks beside the list of steps, with tabs for three workflows above.", caption: "Simulator: the board and the step list move together." },
        { src: "/images/work/samestack/desktop-process.webp", w: 1600, h: 1000, alt: "How it works on desktop: three numbered scenes side by side, joined by a line, with a heading and short text under each.", caption: "How it works: three scenes on one line." },
        { src: "/images/work/samestack/desktop-closing.webp", w: 1600, h: 1000, alt: "The closing section on desktop: Let's streamline your needs. with a Book now button over a wide band of pale feathers, above the footer.", caption: "Closing: back to the one action." },
      ],
    },
  },
  {
    slug: "coffee-run",
    title: "Coffee Run",
    kind: "3D driving game for the browser",
    tagline: "Deliver it hot. Don’t spill it.",
    tags: ["Game", "3D", "Phone & desktop"],
    cover: {
      src: "/images/work/coffeerun/cover.webp", w: 1600, h: 1000,
      alt: "Coffee Run at night: a dark teal sports car seen from behind on a lamp-lit highway, entering a glowing yellow lane that leads to a coffee sign and a parked customer.",
    },
    film: "/images/work/coffeerun/film.mp4",
    cardFilm: "/images/work/coffeerun/film-card.mp4",
    year: "2026",
    problem:
      "At highway speed nobody has time to read a screen. The road has to stay clear, and every instruction has to land in a glance.",
    role: "Game design, interface, the Macchiato car model and build.",
    outcome:
      "A 3D game that opens from a link on a phone or computer, with nothing to install.",
    links: [{ label: "Play Coffee Run", href: "https://coffeerungame.pages.dev" }],
    caseStudy: [
      {
        heading: "Summary",
        body:
          "Coffee Run is a 3D driving game about getting a hot coffee through highway traffic. I designed and built it to run in the browser.",
      },
      {
        heading: "Problem",
        body:
          "Driving games need a lot of controls and numbers, and a phone has little room for either. I wanted the picture to stay the biggest thing on screen.",
      },
      {
        heading: "My role",
        body:
          "I designed the rules, the interface and the look, modelled the Macchiato in Blender, and took the game live.",
      },
      {
        heading: "Constraints",
        body:
          "It has to run on a phone browser and load over a normal connection. It also has to work with thumbs on glass and with arrow keys.",
      },
      {
        heading: "It started with one car",
        body:
          "Before there was a game, I made an interactive 3D car: turn it, change the paint, switch from sunset to night.",
        figure: {
          src: "/images/work/coffeerun/early-car.webp", w: 1600, h: 1000,
          alt: "An early 3D scene: a silver sports car on wet paving under a concrete roof, with warm sunset light along its side.",
          caption: "First 3D scene: an unofficial study of a Porsche 911 in a wet courtyard.",
        },
      },
      {
        heading: "Then a street to drive down",
        body:
          "Next came a playable night street. I built its look one layer at a time, from plain boxes to textures, then wet reflections, neon and rain.",
        figure: {
          src: "/images/work/coffeerun/early-street.webp", w: 1920, h: 1000,
          alt: "The same driving scene at three stages, side by side: flat coloured boxes, a detailed grey street with brick and shop signs, and the finished street at night with neon, rain and reflections.",
          caption: "One street, three stages. The view from behind the car stayed for Coffee Run.",
        },
      },
      {
        heading: "Process",
        body:
          "I kept the type white, small and in the corners, with one big italic number for speed. Yellow is saved for what matters next: the main button, the combo and the delivery lane.",
        figure: {
          src: "/images/work/coffeerun/phone-drive.webp", w: 1688, h: 780,
          alt: "Coffee Run on a phone held sideways: a steering wheel under the left thumb, brake and gas pedals under the right, distance and coffee temperature in the top left, and 180 km/h in the top right.",
          caption: "On a phone: the wheel sits under one thumb and the pedals under the other.",
        },
      },
      {
        heading: "Key decisions",
        body:
          "The coffee is the health bar: it cools as you drive, and hard braking spills it. To deliver, you slow to 80 km/h inside a lane painted on the road, so the instruction is in the place you are already looking.",
      },
      {
        heading: "Iterations",
        body:
          "Cars used to lean in turns, which lifted their tyres off the road, so I made them sit flat. I also cut the night road reflections to a tenth and the first load from 27 MB to 22 MB.",
      },
      {
        heading: "Result",
        body:
          "There are two ways to play: an endless run that rewards close passes, and ten deliveries from 1 to 10 km. Each delivery is rated on how full and how hot the cup arrives.",
      },
      {
        heading: "What I’d change",
        body:
          "I'd get the first load smaller still, so the first drive starts sooner on mobile data.",
      },
      {
        heading: "Where AI helped, where I decided",
        body:
          "I built this with Claude Code, which wrote most of the code. The idea, the rules, the look and the call on what felt right were mine.",
      },
      {
        heading: "Credits",
        body:
          "Traffic is based on “Car Concept” by Eric Chadwick, Darmstadt Graphics Group (CC BY 4.0), and scenery is from Poly Haven (CC0). Other garage cars are based on models by Ricy (CC BY-NC 4.0), Allay Design and VTDAT23 (CC BY 4.0), all modified.",
      },
    ],
    gallery: {
      title: "A run, start to finish",
      intro: "Captured from the running game, with sample progress.",
      shots: [
        { src: "/images/work/coffeerun/phone-menu.webp", w: 1688, h: 780, alt: "The start screen on a phone: Endless and Delivery modes, a best score, a large yellow Drive button, and Garage and Options below it, beside the car on the road.", caption: "Start: pick a mode, then one big button." },
        { src: "/images/work/coffeerun/garage.webp", w: 1600, h: 1000, alt: "The garage: the Macchiato on a lit turntable, with eight paint colours in the top right, power, acceleration and top speed in the bottom left, and arrows to change car.", caption: "Garage: the car has the middle, and words and choices keep to the edges." },
        { src: "/images/work/coffeerun/endless.webp", w: 1600, h: 1000, alt: "An endless run at night: the car at 173 km/h on a wet, lamp-lit highway, with a score of 5,490 and a times-four combo at the top.", caption: "Endless: each close pass raises the combo, and a small bar shows how long it lasts." },
        { src: "/images/work/coffeerun/day.webp", w: 1600, h: 1000, alt: "The same highway by day: golden grassland, long shadows and the car at 220 km/h with a times-two combo.", caption: "The same road by day." },
        { src: "/images/work/coffeerun/zone.webp", w: 1600, h: 1000, alt: "Arriving at a customer: the right lane glows yellow beside a coffee sign and a parked car, with the message Hold it there, 30 m, and the cup at 73 degrees and 99 percent full.", caption: "Delivery: the lane lights up, and one line says what to do." },
        { src: "/images/work/coffeerun/delivered.webp", w: 1600, h: 1000, alt: "The result screen: Delivered, five stars, coffee 99 percent full at 73 degrees, a yellow Next: 3 km button, and a tilted photo of the handover with the top speed.", caption: "Delivered: stars for a full, hot cup, and a photo of the handover." },
        { src: "/images/work/coffeerun/wrecked.webp", w: 1600, h: 1000, alt: "The crash screen: Wrecked, a score of 4,424 with distance, overtakes and close passes, a Play again button, and a photo of the car against a white van at 231 km/h.", caption: "Wrecked: the crash photo makes losing worth a look, and Play again is one tap." },
      ],
    },
  },
  {
    slug: "meets-matcha",
    title: "Meets Matcha",
    kind: "Matcha bar site & ordering",
    tagline: "Order ahead, whisked to order.",
    tags: ["Food & drink", "Mobile web", "Ordering"],
    cover: {
      src: "/images/work/meetsmatcha/cover.webp", w: 1600, h: 1000,
      alt: "The Meets Matcha home page: a full-screen photo of a bowl of whisked matcha under the line More than a drink. It's a pause., with an Order ahead button and a card for the most ordered drink.",
    },
    year: "2026",
    problem:
      "A small matcha bar took every order over Instagram messages, so each one was retyped by hand and nothing told the customer whether their payment had gone through.",
    role: "Design and build: the design system, every screen, the ordering flow and the admin behind it.",
    outcome:
      "Customers order ahead and pay by QR or cash, and the shop confirms each order from a phone admin that the customer's page picks up on its own.",
    caseStudy: [
      {
        heading: "Summary",
        body:
          "Meets Matcha is a matcha bar that sells three drinks, whisked one at a time. I designed and built its site: a landing page, order ahead with pickup details and QR or cash payment, a business inquiry form, a list of other matcha places I have been to, and the admin the shop runs it all from.",
      },
      {
        heading: "Problem",
        body:
          "Orders arrived as Instagram messages and were copied out by hand, so drinks, pickup times and payment references lived in a chat thread. A customer who paid by QR had no way to know their payment had been checked.",
      },
      {
        heading: "My role",
        body:
          "I owned it end to end: the brand-led design system, every screen on phone and desktop, the ordering flow, and the admin for orders, inquiries and the matcha list. The screens here use sample orders and spots.",
      },
      {
        heading: "Constraints",
        body:
          "Phone first, checked at 390, 768 and 1280px. It runs as static pages with small functions behind them, so there is no app to install and nothing to log in to. The shop is one person on a phone between drinks, so the admin had to be as quick as reading a message.",
      },
      {
        heading: "Process",
        body:
          "I set the tokens and components first — Young Serif for display, Schibsted Grotesk for everything else, matcha green on cream with one yellow for calls to action, sampled from the shop's own logo — and then assembled every page from those parts. The flow came next: menu, cart, pickup details, payment, status.",
        figure: {
          src: "/images/work/meetsmatcha/desktop-home-menu.webp", w: 1600, h: 1075,
          alt: "The menu section on desktop: the oversized lowercase heading the menu beside a short paragraph, with three drink tiles showing a photo, name, description, price and an Add to cart button.",
          caption: "The same components at desktop width: display type, drink tiles, one yellow call to action.",
        },
      },
      {
        heading: "Key decisions",
        body:
          "Three calls shaped it. Payment is QR or cash, the two ways the shop already gets paid, so nothing new had to be signed up for. The order page keeps checking its own status, so a confirmed order turns into a receipt without anyone being messaged. And the admin is a phone screen with two buttons per order — confirm or reject — not a dashboard.",
      },
      {
        heading: "The matcha list",
        body:
          "The shop also reviews other matcha places. Each entry is written in the first person, carries what I ordered and what it cost, and says plainly that nobody pays to be on the list. Entries are drafted and published from the same admin.",
      },
      {
        heading: "Iterations",
        body:
          "Colour went through the most passes. Yellow earns its place on photos and dark green but never as body text on cream, where it fails contrast. Every state the customer can land in — waiting, confirmed, rejected, empty cart, no spots yet — got its own screen rather than an error message.",
      },
      {
        heading: "Result",
        body:
          "An order takes a menu tap, a cart, four fields and a reference number. The shop sees it on a phone, confirms it, and the customer's page turns into a receipt to show at the counter.",
      },
      {
        heading: "What I’d change",
        body:
          "I'd let the shop set pickup times it can actually hit, so a time outside opening hours is never offered in the first place.",
      },
      {
        heading: "Where AI helped, where I decided",
        body:
          "I built this with Claude Code, which wrote most of the markup and the functions behind it. The brand, the design system, the flow and every call above were mine, and I reviewed what it produced screen by screen.",
      },
    ],
    compare: {
      title: "A walk through the site",
      intro: "Phone screens at the same scale, with sample data. Scroll each row sideways.",
      rows: [
        {
          label: "The landing page",
          tag: "Home",
          tone: "after",
          note: "A full-screen photo, the short menu, the story and where to find the shop — one scroll from hero to address.",
          screens: [
            { src: "/images/work/meetsmatcha/home-hero.webp", w: 780, h: 1688, alt: "Home hero: a bowl of whisked matcha behind the line More than a drink. It's a pause., an Order ahead button, a For businesses button, and a floating card for the most ordered drink at 200 pesos.", caption: "Hero" },
            { src: "/images/work/meetsmatcha/home-menu.webp", w: 780, h: 1688, alt: "The menu section: an oversized lowercase heading the menu, a short paragraph, and drink tiles with photo, name, description, price and Add to cart.", caption: "The menu" },
            { src: "/images/work/meetsmatcha/home-story.webp", w: 780, h: 1688, alt: "Our story: a square photo above the heading Started with one whisk and a short paragraph about whisking every cup to order.", caption: "Our story" },
            { src: "/images/work/meetsmatcha/home-visit.webp", w: 780, h: 1688, alt: "The visit section: an Open today pill with hours, the display heading meetcha?, three rows for hours, ordering ahead and Instagram, and a yellow Order ahead button beside a photo.", caption: "Visit" },
          ],
        },
        {
          label: "Order ahead",
          tag: "Home → menu → cart → pay",
          tone: "after",
          note: "Add drinks, give a name, number and pickup time, then pay by QR or at the counter. A sticky bar carries the running total.",
          prototype: {
            id: "meetsmatcha",
            alt: "Animated prototype of the whole flow: the landing page scrolling from the hero down to its Order ahead button, the menu with two drinks added and a View cart bar showing 620 pesos, the cart with its total, the pickup details with GCash or bank QR chosen, paying 620 pesos by QR with the reference number typed in, then the confirmed receipt for order #004.",
            caption: "Interactive prototype",
          },
          screens: [
            { src: "/images/work/meetsmatcha/menu-cart-bar.webp", w: 780, h: 1759, alt: "The menu page with two drinks added: each row shows a photo, name, description and price, with a quantity stepper, and a sticky View cart bar with the total at the bottom.", caption: "Menu" },
            { src: "/images/work/meetsmatcha/cart.webp", w: 780, h: 1534, alt: "The cart: two lines with quantity steppers, the total, and a Checkout button.", caption: "Cart" },
            { src: "/images/work/meetsmatcha/details.webp", w: 780, h: 1876, alt: "Pickup details: name, mobile number and pickup time fields, then a choice between GCash or bank QR and cash on pickup, with a Continue button.", caption: "Pickup details" },
            { src: "/images/work/meetsmatcha/payment.webp", w: 780, h: 1779, alt: "The payment page: the amount to pay as the heading, a QR code to scan, the account name, and a reference number field above a Send order button.", caption: "Pay by QR" },
          ],
        },
        {
          label: "After you send",
          tag: "Waiting → confirmed",
          tone: "after",
          note: "The page checks its own status, so the order turns into a receipt without anyone being messaged.",
          screens: [
            { src: "/images/work/meetsmatcha/sent-waiting.webp", w: 780, h: 1688, alt: "Order sent: the heading Order #004 sent, the line We are checking your payment now, a summary of the drinks, total, pickup time and payment, and a note to keep the page open.", caption: "Waiting" },
            { src: "/images/work/meetsmatcha/sent-confirmed.webp", w: 780, h: 2222, alt: "Order confirmed: a green check, the heading Order #004 confirmed, and a thermal-style receipt with the order number, status, name, pickup time, drink lines, payment, reference and total.", caption: "Confirmed receipt" },
          ],
        },
        {
          label: "The matcha list",
          tag: "Browse → one spot",
          tone: "after",
          note: "Places the shop has been to, filtered by area, each with a score, what was ordered and what it cost.",
          screens: [
            { src: "/images/work/meetsmatcha/home-list.webp", w: 780, h: 1623, alt: "The matcha list section on the home page: the heading Where else to try matcha, a short line saying nobody pays to be on the list, and spot cards with a photo, area and score.", caption: "On the home page" },
            { src: "/images/work/meetsmatcha/list.webp", w: 780, h: 3254, alt: "The matcha list page: the heading Where to try matcha, area filter chips, and spot cards with photo, shop name, area, score out of five and a one-line summary.", caption: "The full list" },
            { src: "/images/work/meetsmatcha/spot.webp", w: 780, h: 3784, alt: "A single spot: a photo, the shop name, area, visit date and score, what was ordered and its price, the notes, a Go if box and links to Instagram and the map.", caption: "One spot" },
          ],
        },
        {
          label: "For businesses",
          tag: "Inquiry",
          tone: "after",
          note: "Classes and promotion on a green band, then a short form that asks for a business, a contact and what they need.",
          screens: [
            { src: "/images/work/meetsmatcha/business.webp", w: 780, h: 3794, alt: "The business page: a deep green band with Work with us and cards for Matcha classes and Promotion, then an inquiry form with business name, contact, what you need and a message.", caption: "Business inquiry" },
            { src: "/images/work/meetsmatcha/home-business.webp", w: 780, h: 1688, alt: "The for-businesses section on the home page: a green panel with the heading Matcha classes and promotion, two feature cards and a Send an inquiry button beside a photo.", caption: "On the home page" },
          ],
        },
        {
          label: "Running the shop",
          tag: "Admin",
          tone: "after",
          note: "The shop's own phone screens: today at a glance, orders to confirm or reject, inquiries to mark replied, and the matcha list editor.",
          screens: [
            { src: "/images/work/meetsmatcha/admin-today.webp", w: 780, h: 1331, alt: "The admin home: the heading Today with the date, order count and takings, then links to orders waiting, new inquiries and the matcha list, and a New matcha spot button.", caption: "Today" },
            { src: "/images/work/meetsmatcha/admin-orders.webp", w: 780, h: 2408, alt: "Admin orders: Waiting, Confirmed and Rejected chips, then a card per order with pickup time, name and number, the drinks, total, payment reference, and Money received, confirm and Reject buttons.", caption: "Orders" },
            { src: "/images/work/meetsmatcha/admin-inquiries.webp", w: 780, h: 2047, alt: "Admin inquiries: a card per business with a New or Replied badge, the contact, what they need, their message and a Mark as replied button.", caption: "Inquiries" },
            { src: "/images/work/meetsmatcha/admin-spot-edit.webp", w: 780, h: 4182, alt: "The matcha list editor: fields for shop name, area, visit date, score, drink ordered, price, summary, notes and links, with photo slots and Publish and Save as draft buttons.", caption: "Spot editor" },
          ],
        },
      ],
    },
    gallery: {
      title: "On the desktop",
      intro: "The same pages at a normal window size.",
      shots: [
        { src: "/images/work/meetsmatcha/desktop-home-hero.webp", w: 1600, h: 1033, alt: "The home page on desktop: a full-width photo of whisked matcha under the display line More than a drink. It's a pause., with Order ahead and For businesses buttons and a most-ordered card.", caption: "Home: one photo, one yellow call to action." },
        { src: "/images/work/meetsmatcha/desktop-menu.webp", w: 1600, h: 927, alt: "The menu page on desktop: the heading Menu, the line Whisked to order, 12 oz, over ice, and three drink rows with photo, name, description, price and an add button.", caption: "Menu: three drinks, one add button each." },
        { src: "/images/work/meetsmatcha/desktop-list.webp", w: 1600, h: 1075, alt: "The matcha list on desktop: the heading Where to try matcha, area filter chips, and spot cards side by side with photo, score and summary.", caption: "The matcha list, filtered by area." },
        { src: "/images/work/meetsmatcha/desktop-business.webp", w: 1600, h: 800, alt: "The business page on desktop: a deep green band with Work with us and the classes and promotion cards, above the inquiry form.", caption: "Business: what's offered, then the form." },
        { src: "/images/work/meetsmatcha/desktop-admin-orders.webp", w: 1600, h: 947, alt: "Admin orders on desktop: status chips above order cards showing pickup time, customer, drinks, total, payment reference and the confirm and reject buttons.", caption: "Admin: confirm or reject, nothing else." },
      ],
    },
  },
  {
    slug: "truline-journal",
    title: "Truline",
    kind: "Trading journal app",
    tagline: "A rules first trading journal.",
    tags: ["Trading", "Mobile & desktop", "Design system"],
    cover: {
      src: "/images/work/truline/cover.webp", w: 1600, h: 1000,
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
          src: "/images/work/truline/system.png", w: 2560, h: 3770,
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
            { src: "/images/work/truline/rules.png", w: 780, h: 1688, alt: "The Rules screen: entry, risk and management groups, each holding the trader's own written rules, graded across 46 trades.", caption: "Your rules" },
            { src: "/images/work/truline/log.png", w: 780, h: 1688, alt: "The Log a trade sheet: R multiple computed to +1.50 R, direction Long selected, with instrument, entry, stop and exit prices.", caption: "Log a trade" },
            { src: "/images/work/truline/review.png", w: 780, h: 1688, alt: "A trade review: result +1.50 R, a ring showing 2 of 3 rules kept with one N/A not counted, a mentor question and the scorecard.", caption: "Scorecard" },
          ],
        },
        {
          label: "The mentor earns its voice",
          tag: "14 → 26 → 46 trades",
          tone: "after",
          note: "With few trades it only counts. Averages and drift stay hidden and small samples read “Tentative”, until there is enough to mean something.",
          screens: [
            { src: "/images/work/truline/mentor-14.png", w: 780, h: 1688, alt: "Mentor at 14 trades: counts only, with no averages, drift or advice shown yet.", caption: "14 trades" },
            { src: "/images/work/truline/mentor-26.png", w: 780, h: 1688, alt: "Mentor at 26 trades: tentative averages appear, groups under ten trades still show counts only, and drift stays hidden.", caption: "26 trades" },
            { src: "/images/work/truline/mentor-46.png", w: 780, h: 1688, alt: "Mentor at 46 trades: trade count, win rate, average R and an edge-drift note, every figure still marked Tentative.", caption: "46 trades" },
          ],
        },
        {
          label: "Colour that survives any eyes",
          tag: "Three P/L modes",
          tone: "after",
          note: "The same trade list in the default palette, a colour-blind-safe one, and greyscale where the sign and a triangle carry the meaning.",
          screens: [
            { src: "/images/work/truline/pl-default.png", w: 780, h: 1688, alt: "A trade list in the default palette: gains in green, losses in red.", caption: "Green / red (default)" },
            { src: "/images/work/truline/pl-cvd.png", w: 780, h: 1688, alt: "The same trade list in a colour-blind-safe palette: gains in blue, losses in orange.", caption: "Colour-blind-safe" },
            { src: "/images/work/truline/pl-greyscale.png", w: 780, h: 1688, alt: "The same trade list in greyscale, where a sign and a triangle, not colour, carry profit and loss.", caption: "Greyscale" },
          ],
        },
        {
          label: "Everyday screens",
          tag: "Trades · Settings",
          tone: "after",
          note: "The trade list you live in, and settings that keep your data local with a reminder to export.",
          screens: [
            { src: "/images/work/truline/trades.png", w: 780, h: 800, alt: "The trade list: each row shows instrument, direction, result in R and how many rules were kept, with filters above.", caption: "Trade list" },
            { src: "/images/work/truline/settings.png", w: 780, h: 1688, alt: "Settings: local storage use and an export reminder, since the data never leaves the device.", caption: "Settings & backup" },
          ],
        },
      ],
    },
    gallery: {
      title: "On the desktop",
      intro: "Key desktop screens at a normal window size; the longer ones also show a scrolled-down view.",
      shots: [
        { src: "/images/work/truline/desktop-trades-top.png", w: 2000, h: 1143, alt: "Trades on desktop: a sidebar, the trade list with result in R, rules kept and a thumbnail per row, and a detail panel grading the selected trade on the right.", caption: "Trade list, with the selected trade graded on the right." },
        { src: "/images/work/truline/desktop-log-top.png", w: 2000, h: 1143, alt: "Logging a trade on desktop: the trade form with instrument, direction, prices, and R computed live in a panel on the right.", caption: "Log a trade: the form, with R computed live on the right." },
        { src: "/images/work/truline/desktop-review-top.png", w: 2000, h: 1143, alt: "A trade reviewed on desktop: result in R, rules kept, a mentor question, and a panel explaining why a rule broke.", caption: "A trade reviewed: result, rules kept, and why a rule broke." },
        { src: "/images/work/truline/desktop-review-scroll.png", w: 2000, h: 1143, alt: "The review screen scrolled down to the full scorecard, a candlestick chart kept as evidence, and the trade note.", caption: "Scrolled down: the scorecard, chart evidence and note." },
        { src: "/images/work/truline/desktop-mentor-top.png", w: 2000, h: 1143, alt: "Mentor on desktop: total R over 46 trades with a green-and-red bar chart of R per trade, a rules-kept ring at 86 percent, win rate and average R, and a reflective question.", caption: "Mentor: R per trade, the rules-kept ring, and a question to sit with." },
      ],
    },
  },
  {
    slug: "wayfare-checkout",
    title: "Wayfare",
    kind: "DTC purchase journey",
    tagline: "Book a trip with transparency.",
    tags: ["Travel", "Mobile web", "Checkout"],
    cover: {
      src: "/images/work/wayfare/cover.webp", w: 1600, h: 1000,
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
          src: "/images/work/wayfare/concepts.png", w: 1600, h: 718,
          alt: "Low-fidelity wireframes of three directions: A total-first, B price-locked steps, C all-in results, each with its trade-off and dead end written beneath.",
          caption: "Three directions that enforce price honesty in different places.",
        },
      },
      {
        heading: "Key decisions",
        body:
          "The all-in total is the largest figure on every screen, and any fee Wayfare doesn't collect is labelled with who takes it and when. There are no countdowns, scarcity counters or red prices.",
        figure: {
          src: "/images/work/wayfare/hifi.png", w: 1600, h: 731,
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
            { src: "/images/work/wayfare/before-1.png", w: 780, h: 1688, alt: "Top of the original checkout page: a nightly rate of 96 euros, taxes and fees calculated at the final step, then an account form with email and two password fields.", caption: "Top of the page" },
            { src: "/images/work/wayfare/before-2.png", w: 780, h: 1621, alt: "Bottom of the original checkout page: guest details including passport number and billing address, a continue button, and four fees in small print beneath it.", caption: "Scrolled to the bottom" },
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
            { src: "/images/work/wayfare/after-1.png", w: 780, h: 1688, alt: "First step, who is travelling: the all-in total of 371.60 euros with every fee itemised, then first name, last name, email and an optional arrival time.", caption: "1 \u00b7 Who\u2019s travelling" },
            { src: "/images/work/wayfare/after-2.png", w: 780, h: 1688, alt: "Payment step, how you pay: the total marked unchanged, four payment method tiles with Card selected, card fields and a pay button showing the same amount.", caption: "2 \u00b7 How you pay" },
            { src: "/images/work/wayfare/after-3.png", w: 780, h: 1688, alt: "Confirmation, booked: 350.60 euros charged to the card, 21 euros due at the hotel, a 371.60 euro total for the trip, and an optional account offer.", caption: "3 \u00b7 Booked" },
          ],
        },
      ],
    },
  },
  {
    slug: "freshfields",
    title: "Freshfields",
    kind: "Farmers market app",
    tagline: "A local farmers market app.",
    tags: ["Marketplace", "Mobile app", "Two-sided"],
    year: "2024",
    theme: { accent: "freshfields" },
    cover: {
      src: "/images/work/freshfields/cover.webp", w: 1800, h: 1053,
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
          src: "/images/work/freshfields/ds/design-system.webp", w: 2000, h: 2546,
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
            { src: "/images/work/freshfields/wireframes/home.webp", w: 390, h: 844, alt: "Wireframe of the market home: a search field, a promo banner, category chips, and rows of vendor and produce cards grouped under Featured and Direct to Farmers Market.", caption: "Home" },
            { src: "/images/work/freshfields/wireframes/product.webp", w: 390, h: 844, alt: "Wireframe of a product page: a large image placeholder, title, category and rating, a quantity stepper, a description, related shops, and an Add to basket bar.", caption: "Product" },
            { src: "/images/work/freshfields/wireframes/basket.webp", w: 390, h: 844, alt: "Wireframe of the basket: stacked order cards, each with a shop, a rating, and View order and View shop actions.", caption: "Basket" },
            { src: "/images/work/freshfields/wireframes/payment.webp", w: 390, h: 844, alt: "Wireframe of payment methods: a linked wallet with a balance, bank accounts and other e-wallets in grouped lists.", caption: "Payment" },
            { src: "/images/work/freshfields/wireframes/shipping.webp", w: 390, h: 844, alt: "Wireframe of the shipping details screen.", caption: "Shipping" },
            { src: "/images/work/freshfields/wireframes/orders.webp", w: 390, h: 844, alt: "Wireframe of the orders tab, listing a buyer's past and active orders.", caption: "Orders" },
            { src: "/images/work/freshfields/wireframes/tracking.webp", w: 390, h: 844, alt: "Wireframe of live order tracking, following a delivery on its way.", caption: "Tracking" },
            { src: "/images/work/freshfields/wireframes/account.webp", w: 390, h: 844, alt: "Wireframe of the account details screen.", caption: "Account" },
            { src: "/images/work/freshfields/wireframes/services.webp", w: 390, h: 844, alt: "Wireframe of the services screen.", caption: "Services" },
            { src: "/images/work/freshfields/wireframes/vendor.webp", w: 390, h: 844, alt: "Wireframe of the vendor dashboard: summary tiles and a revenue chart for the seller side.", caption: "Vendor dashboard" },
          ],
        },
        {
          label: "Onboarding",
          tag: "High fidelity",
          tone: "after",
          note: "The entry flow in the final interface: a brand splash, a get-started screen, and sign-in with email or a social account.",
          screens: [
            { src: "/images/work/freshfields/hifi/splash.webp", w: 390, h: 844, alt: "Final splash screen: the white Freshfields pin-and-field logo and wordmark centred on the brand green.", caption: "Splash" },
            { src: "/images/work/freshfields/hifi/get-started.webp", w: 390, h: 844, alt: "Get-started screen: a photograph of fresh tomatoes with the Freshfields mark, the line Get started with Freshfields, and a green Continue button.", caption: "Get started" },
            { src: "/images/work/freshfields/hifi/login.webp", w: 390, h: 844, alt: "Sign-in screen: an email field with a green Continue button, and Continue with Apple, Google or Email below.", caption: "Sign in" },
          ],
        },
        {
          label: "Customer user flow",
          tag: "Browse",
          tone: "after",
          note: "Where a buyer starts: the home feed of featured produce and nearby markets, and the market list of local farms.",
          screens: [
            { src: "/images/work/freshfields/hifi/home.webp", w: 780, h: 1688, alt: "Home: a search field, a free-delivery banner, category chips, and featured produce and farmers-market vendors.", caption: "Home" },
            { src: "/images/work/freshfields/hifi/market.webp", w: 780, h: 1688, alt: "Market: a discount banner and a list of farmers-market vendors, each with a photo, rating and short description.", caption: "Market" },
          ],
        },
        {
          label: "Basket",
          tag: "Buy",
          tone: "after",
          note: "Choosing produce and checking out: a product page with quantity and price, then baskets grouped by farm.",
          screens: [
            { src: "/images/work/freshfields/hifi/product.webp", w: 780, h: 1688, alt: "Product details for lettuce: photo, rating, a quantity stepper set to 3, a description, related shops and an Add 3 to basket button.", caption: "Product details" },
            { src: "/images/work/freshfields/hifi/basket.webp", w: 780, h: 1688, alt: "Baskets: one card per farm, with upcoming orders or item count and View order or View basket buttons.", caption: "Basket details" },
          ],
        },
        {
          label: "Vendor user flow",
          tag: "Sell",
          tone: "after",
          note: "The seller side: a dashboard of sales at a glance, the vendor menu, and orders with every transaction and its status.",
          screens: [
            { src: "/images/work/freshfields/hifi/vendor-dashboard.webp", w: 780, h: 1688, alt: "Vendor dashboard: tiles for revenue, products sold, customers, average order, store visitors and returned items, and a yearly revenue chart.", caption: "Vendor dashboard" },
            { src: "/images/work/freshfields/hifi/vendor-menu.webp", w: 780, h: 1688, alt: "Vendor menu: Dashboard, Search, Orders, Products and Chat Support, then tools and settings, with Logout at the bottom.", caption: "Menu" },
            { src: "/images/work/freshfields/hifi/orders.webp", w: 780, h: 1688, alt: "Orders tab: payment overview, a filterable transactions table with status for each product, and a product distribution bar.", caption: "Orders" },
          ],
        },
        {
          label: "Logistics user flow",
          tag: "Deliver",
          tone: "after",
          note: "After checkout: package details with a delivery timeline, and live tracking on a map.",
          screens: [
            { src: "/images/work/freshfields/hifi/package.webp", w: 780, h: 1688, alt: "Package details: an on-the-way banner with a Live Tracking button, order, shipper and recipient details, and a timeline from order confirmed to delivery attempted.", caption: "Shipping details" },
            { src: "/images/work/freshfields/hifi/tracking.webp", w: 780, h: 1688, alt: "Live tracking: a map with the delivery route in green to a red pin, an arrival notice, and the latest delivery steps.", caption: "Live tracking" },
          ],
        },
        {
          label: "Account details",
          tag: "Manage",
          tone: "after",
          note: "The buyer's account: profile, membership and settings, and payment methods with the FreshPay wallet.",
          screens: [
            { src: "/images/work/freshfields/hifi/account.webp", w: 780, h: 1688, alt: "Account: a Subscribe to Premium banner, then My Account, Membership with accumulated points, General settings and Log out.", caption: "Account details" },
            { src: "/images/work/freshfields/hifi/payment.webp", w: 780, h: 1688, alt: "Payment methods: the FreshPay wallet with its balance and Apple Card linked, bank accounts and cards, and other e-wallets.", caption: "Payment methods" },
          ],
        },
      ],
    },
  },
];
