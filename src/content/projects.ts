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
];
