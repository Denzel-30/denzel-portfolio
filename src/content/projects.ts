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
  compare?: { intro: string; rows: ScreenRow[] };
  /** Live artefacts for this project: a design canvas, a design system, a prototype. */
  links?: { label: string; href: string }[];
};

export type ScreenRow = {
  label: string;
  tag: string;
  note: string;
  tone: "before" | "after";
  /** A live prototype shown first in the row, before the static screens. */
  prototype?: { id: "wayfare"; alt: string; caption: string };
  screens: { src: string; alt: string; caption: string }[];
};

const caseStudy = () => [
  { heading: "Summary", body: "[Two or three lines: what the product is, who it serves, what changed.]" },
  { heading: "Problem", body: "[What was broken or missing, and for whom.]" },
  { heading: "My role", body: "[Your title, team size, what you owned.]" },
  { heading: "Constraints", body: "[Time, tech, budget, access to users.]" },
  { heading: "Process", body: "[The steps you took, with one artifact each.]" },
  { heading: "Key decisions", body: "[Two or three choices and why you made them.]" },
  { heading: "Iterations", body: "[What you tried, what you learned, what changed.]" },
  { heading: "Result", body: "[Real outcomes only. No invented numbers.]" },
  { heading: "What I'd change", body: "[One honest reflection.]" },
  { heading: "Where AI helped, where I decided", body: "[Where AI sped things up, and the calls you made yourself.]" },
];

export const projects: Project[] = [
  {
    slug: "project-a",
    title: "[Project A]",
    kind: "Product flow",
    tagline: "[One-line summary of the project]",
    tags: ["[Industry]", "[Platform]"],
    year: "[Year]",
    problem: "[The problem in one line]",
    role: "[Your role]",
    outcome: "[The outcome in one line]",
    caseStudy: caseStudy(),
  },
  {
    slug: "project-b",
    title: "[Project B]",
    kind: "App flow",
    tagline: "[One-line summary of the project]",
    tags: ["[Industry]", "[Platform]"],
    year: "[Year]",
    problem: "[The problem in one line]",
    role: "[Your role]",
    outcome: "[The outcome in one line]",
    caseStudy: caseStudy(),
  },
  {
    slug: "wayfare-checkout",
    title: "Wayfare",
    kind: "DTC purchase journey",
    tagline: "A travel checkout that tells you the whole price before it asks you for anything.",
    tags: ["Travel", "Mobile web", "Checkout"],
    cover: {
      src: "/images/work/wayfare/cover.png",
      alt: "Phone screens of the Wayfare checkout: who is travelling with the all-in total at the top, how you pay with the same total unchanged, and the booked confirmation.",
    },
    year: "2026",
    problem: "Travel is the worst-converting checkout category in e-commerce, and the causes are documented rather than mysterious.",
    role: "Self-initiated. Research, UX strategy, design system, UI and prototype.",
    outcome: "Base booking goes from 32 fields to 5, and the total stops moving. Neither is a measured result \u2014 nothing shipped.",
    caseStudy: [
      {
        heading: "Summary",
        body:
          "A self-initiated redesign of a travel booking checkout for a fictional brand, Wayfare. Automation and search already work; the checkout is where travel loses people. I framed the problem from published usability research and public reviews, built the \u201cbefore\u201d as a traceable reconstruction of documented industry patterns, then designed a checkout flow whose all-in total cannot change. No client, no interviews, no usability testing, no launch metrics.",
      },
      {
        heading: "Problem",
        body:
          "Travel and hospitality sits at 81\u201390% checkout abandonment, the highest of any category, because travel purchases carry the most complex flows. Three documented factors stack. Late extra costs are the most frequently self-reported reason people abandon a checkout, at 40%, and hidden fees are travellers\u2019 top reported booking frustration at 61%. Travel checkouts average 32 required fields against a general-ecommerce ideal of 12\u201314 elements, and four in five mobile users abandon a form that feels too long. Password creation is described as the single highest-friction element in any checkout, associated with 28% abandonment. My reading of the reviews, not a finding: a traveller cannot see the real total until they have already paid the cost of entering it.",
      },
      {
        heading: "My role",
        body:
          "Everything, and alone. Research, framing, low-fi directions, the design system, the hi-fi screens and states, a working prototype and the write-up. The project is self-initiated, so there was no stakeholder to push back on me \u2014 which is why I built review passes in to do it instead.",
      },
      {
        heading: "Constraints",
        body:
          "The total shown at entry must equal the total charged, with no line appearing after it. Guest checkout is the default and an account is only offered after payment. Travel\u2019s fields are real and cannot simply be deleted \u2014 names as they appear on ID, arrival time, and a passport in some markets \u2014 so the design sequences them rather than pretending they are absent. Phone first at 390px, 44px minimum targets. Assumed, not researched: the target is a leisure traveller comparing two or three options on a phone.",
      },
      {
        heading: "Process",
        body:
          "I started from published usability research and consumer surveys, numbering every figure so each claim later in the project could be traced back, and excluding two weakly sourced numbers from the argument entirely. Then the before: a reconstruction, not a copy of any real product, with every element annotated to its source and a published recipe table of pattern, source and rendering beside it. Then three low-fi directions differing on where price honesty gets enforced \u2014 at the bill, at the flow, or upstream at search. Then a locked style spec, and only then screens.",
        figure: {
          src: "/images/work/wayfare/concepts.png",
          alt: "Low-fidelity wireframes of three directions: A total-first, B price-locked steps, C all-in results, each with its trade-off and dead end written beneath.",
          caption: "Low-fi, structure only. Three directions that enforce price honesty in different places, so each fails differently.",
        },
      },
      {
        heading: "Key decisions",
        body:
          "First: the all-in total is the largest figure on every screen it appears on, and if a layout cannot hold that, the layout changes rather than the rule. Second: no urgency devices anywhere \u2014 no countdown, no scarcity count, no red price \u2014 because those are the patterns the product exists to refuse. Third: any amount Wayfare does not collect gets its own colour and a label naming who takes it and when, listed at step one or not existing at all. Fourth, and the one that cost me something: I chose the stepped flow over a bill-first screen as a design judgement, not a finding. Nothing I found establishes that a bill-first checkout would fail.",
        figure: {
          src: "/images/work/wayfare/hifi.png",
          alt: "Design system sheet: the blue colour tokens with contrast ratios, the Geist type scale with tabular numerals, and the core components (call to action, field, chip, payment tile) in their states.",
          caption: "Design system. The tokens and components every screen is built from.",
        },
      },
      {
        heading: "Iterations",
        body:
          "The style spec was sent back once for eight tokens the screens would have needed and it did not have \u2014 no selected-row fill, no focus ring, no destructive colour. Running the contrast numbers rather than trusting my eye then caught four genuine failures across this project and its predecessor, two of which were on a selected row and would have shipped. After the screens existed, a comparison against the locked spec found eleven contradictions; three were holes in the spec itself, so I amended the spec rather than working around it. I also cut four things from my own before screen \u2014 an urgency strip, a scarcity counter, an all-caps button and a deliberate contrast failure \u2014 because no source named any of them, and inventing extra sins would have made the comparison worthless.",
      },
      {
        heading: "Result",
        body:
          "Base booking goes from 32 fields to 5, and the total does not change between the first screen and the charge. Both are properties of the design, countable from the screens. Neither is a result: nobody has used this, nothing was measured, and there is no baseline. What exists instead is a written test plan \u2014 the instrument, sample size and pass threshold each claim would need, and a note that none of them were run.",
      },
      {
        heading: "What I\u2019d change",
        body:
          "Reviews show frustration, not how people work, and that is the cost of the method I chose. Two assumptions carry weight they have not earned: that travellers decide on total cost across tabs, and the shape of the fields a real property actually needs. I would also admit the obvious: the better fix lives upstream. If search results carried the all-in price, there would be almost no checkout left to design. I drew that direction rather than claiming it, and rejected it for scope, not for merit.",
      },
      {
        heading: "Where AI helped, where I decided",
        body:
          "AI ran the research, drafted to my brief, and \u2014 most usefully \u2014 argued with me. Review passes caught me claiming exceptions \u201ccost teams days\u201d with no source, presenting an unresearched persona as fact, and stating that a fee lawsuit was ongoing when it had been settled. Every design judgement is mine: rejecting the generated palette twice, choosing the stepped flow over bill-first, setting the total-is-largest rule, and deciding which of my own screens to throw away. The contrast script is the clearest division of labour \u2014 it told me four pairs failed; I decided what to do about each.",
      },
    ],
    compare: {
      intro:
        "Same phone frame, same scale. Scroll each row sideways. The top row is a reconstruction of documented checkout patterns, not any real company\u2019s screens, and nothing here has been tested with people.",
      rows: [
        {
          label: "Before",
          tag: "Reconstruction",
          tone: "before",
          note: "One page, 32 required fields, no total. Shown at the top, then scrolled to the bottom.",
          screens: [
            { src: "/images/work/wayfare/before-1.png", alt: "Top of the reconstructed checkout page: a nightly rate of 96 euros, taxes and fees calculated at the final step, then an account form with email and two password fields.", caption: "Top of the page" },
            { src: "/images/work/wayfare/before-2.png", alt: "Bottom of the reconstructed checkout page: guest details, a note that 22 more required fields follow, a continue button, and four fees in small print beneath it.", caption: "Scrolled to the bottom" },
          ],
        },
        {
          label: "After",
          tag: "Redesign",
          tone: "after",
          note: "Five fields to book. The same total is the largest figure at every step.",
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
];
