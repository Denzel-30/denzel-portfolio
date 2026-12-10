import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mulish } from "next/font/google";

/**
 * Freshfields design-system reference page.
 *
 * A standalone static route styled to match the portfolio (dark theme,
 * Manrope/Fraunces, ember/green accents). The content is the real Freshfields
 * system exported from Figma: colour ramps, the Mulish type scale, the icon
 * set and the bottom navigation bar. Colour, type and nav are recreated as
 * live markup so they stay crisp; the icon library is shown as the exported
 * sheet. Accent is the Freshfields brand green via data-accent="freshfields".
 */

// Mulish is the Freshfields product font. Loaded only for the type specimen and
// the recreated nav bar so the rest of the page keeps the portfolio's Manrope.
const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
  preload: false,
});

const BRAND_GREEN = "#0C9D61";
const NEUTRAL_500 = "#8E8E8E";

export const metadata: Metadata = {
  title: "Freshfields · Design System",
  description:
    "The design system behind Freshfields: colour ramps, the Mulish type scale, iconography and navigation — a reference from Denzel Escoto's case study.",
  alternates: { canonical: "/freshfields/design-system/" },
  openGraph: {
    type: "article",
    url: "/freshfields/design-system/",
    title: "Freshfields · Design System",
    description:
      "Colour, type, iconography and navigation for the Freshfields farmers-market app.",
  },
};

type Ramp = {
  name: string;
  use: string;
  base: string; // the step marked "P" (primary/base) in the system
  steps: [string, string][]; // [step, hex], light → dark
};

const RAMPS: Ramp[] = [
  {
    name: "Neutral",
    use: "Text, surfaces and borders",
    base: "600",
    steps: [
      ["50", "#FAFAFA"],
      ["100", "#F5F5F5"],
      ["200", "#EEEEEE"],
      ["300", "#E1E1E1"],
      ["400", "#CACACA"],
      ["500", "#8E8E8E"],
      ["600", "#4B4B4B"],
      ["700", "#1F1F1F"],
    ],
  },
  {
    name: "Primary",
    use: "Interactive accents and highlights",
    base: "600",
    steps: [
      ["50", "#F9FFFF"],
      ["100", "#EEFCFC"],
      ["200", "#DFF7F7"],
      ["300", "#B0EBEC"],
      ["400", "#7DDDE1"],
      ["500", "#47CFD6"],
      ["600", "#15C5CE"],
      ["700", "#00ABB6"],
    ],
  },
  {
    name: "Auxiliary",
    use: "Secondary emphasis and tags",
    base: "600",
    steps: [
      ["50", "#FFFCFC"],
      ["100", "#FFF6F3"],
      ["200", "#FFF2EE"],
      ["300", "#FFE1D6"],
      ["400", "#FFC8B6"],
      ["500", "#FFA487"],
      ["600", "#FF8156"],
      ["700", "#FE632F"],
    ],
  },
  {
    name: "Danger",
    use: "Errors and destructive actions",
    base: "600",
    steps: [
      ["50", "#FFFBFB"],
      ["100", "#FEF2F2"],
      ["200", "#FFEBEE"],
      ["300", "#FFCCD2"],
      ["400", "#F49898"],
      ["500", "#EB6F70"],
      ["600", "#F64C4C"],
      ["700", "#EC2D30"],
    ],
  },
  {
    name: "Warning",
    use: "Cautions and pending states",
    base: "600",
    steps: [
      ["50", "#FFFDFA"],
      ["100", "#FFF9EE"],
      ["200", "#FFF7E1"],
      ["300", "#FFEAB3"],
      ["400", "#FFDD82"],
      ["500", "#FFC62B"],
      ["600", "#FFAD0D"],
      ["700", "#FE9B0E"],
    ],
  },
  {
    name: "Success",
    use: "Confirmations and the brand mark",
    base: "600",
    steps: [
      ["50", "#FBFEFC"],
      ["100", "#F2FAF6"],
      ["200", "#E5F5EC"],
      ["300", "#C0E5D1"],
      ["400", "#97D4B4"],
      ["500", "#6BC497"],
      ["600", "#47B881"],
      ["700", "#0C9D61"],
    ],
  },
  {
    name: "Info",
    use: "Informational notices and links",
    base: "600",
    steps: [
      ["50", "#F8FCFF"],
      ["100", "#F1F8FF"],
      ["200", "#E4F2FF"],
      ["300", "#BDDDFF"],
      ["400", "#93C8FF"],
      ["500", "#4BA1FF"],
      ["600", "#3B82F6"],
      ["700", "#3A70E2"],
    ],
  },
];

const TYPE: { label: string; px: number; weight: 500 | 700; kind: string }[] = [
  { label: "Header 1", px: 32, weight: 700, kind: "Bold" },
  { label: "Header 2", px: 24, weight: 700, kind: "Bold" },
  { label: "Header 3", px: 20, weight: 700, kind: "Bold" },
  { label: "Header 4", px: 18, weight: 700, kind: "Bold" },
  { label: "Header 5", px: 16, weight: 700, kind: "Bold" },
  { label: "Header 6", px: 12, weight: 700, kind: "Bold" },
  { label: "Header 7", px: 10, weight: 700, kind: "Bold" },
  { label: "Sub Header 1", px: 20, weight: 500, kind: "Medium" },
  { label: "Sub Header 2", px: 18, weight: 500, kind: "Medium" },
  { label: "Sub Header 3", px: 16, weight: 500, kind: "Medium" },
  { label: "Content 1", px: 12, weight: 500, kind: "Medium" },
  { label: "Content 2", px: 10, weight: 500, kind: "Medium" },
];

const ICON_CATEGORIES = [
  "Action",
  "Arrow",
  "Editor",
  "File + content",
  "Hardware + system",
  "Maps + nature",
  "Multimedia",
  "Food",
];

// Bottom-nav glyphs, drawn to match the Freshfields tab bar.
const NAV_ICONS = {
  Home: (
    <>
      <rect x="3.6" y="3.6" width="7" height="7" rx="2" />
      <rect x="13.4" y="3.6" width="7" height="7" rx="2" />
      <rect x="3.6" y="13.4" width="7" height="7" rx="2" />
      <rect x="13.4" y="13.4" width="7" height="7" rx="2" />
    </>
  ),
  Market: (
    <>
      <path d="M3.6 8.4h16.8l-1.1-3.9H4.7z" />
      <path d="M5 8.4V20h14V8.4" />
      <path d="M9.5 20v-5h5v5" />
    </>
  ),
  Basket: (
    <>
      <circle cx="9" cy="20" r="1.25" />
      <circle cx="17.5" cy="20" r="1.25" />
      <path d="M2.5 4h2.3l2.2 11a1.4 1.4 0 0 0 1.4 1.1h8.1a1.4 1.4 0 0 0 1.4-1.1L21 7.2H6" />
    </>
  ),
  Account: (
    <>
      <circle cx="12" cy="6" r="2.2" />
      <circle cx="6" cy="17.5" r="2.2" />
      <circle cx="18" cy="17.5" r="2.2" />
      <path d="M12 8.2v2.6M10.4 12.6 7.5 15.5M13.6 12.6l2.9 2.9" />
    </>
  ),
} as const;

const NAV_ORDER = ["Home", "Market", "Basket", "Account"] as const;

function NavBar({ active }: { active: (typeof NAV_ORDER)[number] }) {
  return (
    <div
      className={`${mulish.className} flex w-full max-w-[340px] items-center justify-between rounded-[20px] bg-white px-5 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.5)]`}
    >
      {NAV_ORDER.map((name) => {
        const on = name === active;
        const color = on ? BRAND_GREEN : NEUTRAL_500;
        return (
          <div key={name} className="flex flex-col items-center gap-1.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke={color}
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {NAV_ICONS[name]}
            </svg>
            <span
              className="text-[11px] leading-none"
              style={{ color, fontWeight: on ? 700 : 500 }}
            >
              {name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Section({
  id,
  index,
  title,
  lead,
  children,
}: {
  id: string;
  index: string;
  title: string;
  lead: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-page px-6 md:px-12">
        <div className="flex flex-col gap-4 md:max-w-measure">
          <span className="text-eyebrow font-semibold tracking-[0.06em] text-text-subtle uppercase">
            {index} · {title}
          </span>
          <p className="text-body-lg text-text-muted">{lead}</p>
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

export default function FreshfieldsDesignSystem() {
  return (
    <div data-accent="freshfields" id="top" className="relative min-h-svh">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-line bg-surface/70 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-16 max-w-page items-center justify-between px-6 md:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm text-[17px] font-semibold tracking-[-0.02em] text-text"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 text-text-muted" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 3 5 8l5 5" />
            </svg>
            denzel<em className="font-serif font-light not-italic text-accent-text">.</em>
          </Link>
          <span className="text-caption font-medium tracking-[0.04em] text-text-subtle uppercase">
            Freshfields · Design System
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-page px-6 pt-20 pb-6 md:px-12 md:pt-28">
        <span className="text-eyebrow font-semibold tracking-[0.06em] text-accent-text uppercase">
          Design System
        </span>
        <h1 className="mt-5 max-w-[14ch] text-display-sm font-semibold tracking-[-0.03em] text-text md:text-display">
          Freshfields <em className="font-serif font-light tracking-[-0.01em]">system</em>
        </h1>
        <p className="mt-6 max-w-measure text-body-lg text-text-muted">
          The foundations behind the Freshfields farmers-market app — colour,
          type, iconography and navigation — pulled together as one reference.
          Built on an eight-step colour scale, the Mulish typeface and a shared
          icon library.
        </p>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
          {[
            ["Typeface", "Mulish"],
            ["Colour ramps", "8 × 50–700"],
            ["Icon groups", "8 categories"],
            ["Brand", "Success 700"],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1">
              <dt className="text-caption text-text-subtle">{k}</dt>
              <dd className="text-h4 font-semibold tracking-[-0.01em] text-text">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Colour */}
      <Section
        id="colour"
        index="01"
        title="Colour"
        lead="Colour expresses hierarchy, carries brand identity and signals state. One brand green anchors eight functional ramps, each running from 50 to 700 with a 600 base."
      >
        {/* Brand */}
        <div className="mb-14">
          <h3 className="text-caption font-semibold tracking-[0.04em] text-text-subtle uppercase">
            Brand
          </h3>
          <div className="mt-4 flex flex-col gap-5 rounded-lg border border-line bg-surface p-5 sm:flex-row sm:items-center sm:gap-7">
            <div
              className="h-24 w-full shrink-0 rounded-md border border-white/10 sm:w-40"
              style={{ background: BRAND_GREEN }}
            />
            <div className="flex flex-col gap-1">
              <span className="text-h4 font-semibold tracking-[-0.01em] text-text">
                Freshfields Green
              </span>
              <span className="text-body-sm text-text-muted">
                Success 700 — the brand colour, used for the logo, primary
                buttons and the active navigation state.
              </span>
              <span className="mt-1 font-mono text-body-sm text-text-subtle">
                {BRAND_GREEN}
              </span>
            </div>
          </div>
        </div>

        {/* Ramps */}
        <div className="flex flex-col gap-10">
          {RAMPS.map((ramp) => (
            <div key={ramp.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-h4 font-semibold tracking-[-0.01em] text-text">
                  {ramp.name}
                </h3>
                <p className="text-body-sm text-text-subtle">{ramp.use}</p>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-8">
                {ramp.steps.map(([step, hex]) => {
                  const isBase = step === ramp.base;
                  return (
                    <div key={step} className="flex flex-col gap-2">
                      <div
                        className={`h-14 rounded-md border md:h-16 ${
                          isBase
                            ? "border-transparent ring-2 ring-accent-text ring-offset-2 ring-offset-bg"
                            : "border-white/10"
                        }`}
                        style={{ background: hex }}
                      />
                      <div className="flex flex-col">
                        <span className="text-caption text-text">
                          {step}
                          {isBase && (
                            <span className="text-accent-text"> · Base</span>
                          )}
                        </span>
                        <span className="font-mono text-[11px] text-text-subtle">
                          {hex}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section
        id="type"
        index="02"
        title="Typography"
        lead="One typeface — Mulish — across the whole product. A bold header scale from 32 down to 10px, a medium sub-header set, and two content sizes for body copy."
      >
        <div className="mb-8 flex flex-col gap-2 rounded-lg border border-line bg-surface p-6">
          <span className="text-caption text-text-subtle">Typeface</span>
          <span
            className={`${mulish.className} text-[44px] leading-none font-extrabold text-text`}
          >
            Mulish
          </span>
          <span className={`${mulish.className} text-body text-text-muted`}>
            Regular · Medium · Bold · Extra-bold — ABCDEFGHIJKLM nopqrstuvwxyz
            0123456789
          </span>
        </div>

        <div className={`${mulish.className} rounded-lg border border-line bg-surface px-6`}>
          {TYPE.map((t) => (
            <div
              key={t.label}
              className="flex flex-col gap-1.5 border-b border-line py-5 last:border-b-0 md:flex-row md:items-baseline md:gap-10"
            >
              <div
                className="shrink-0 font-sans text-caption text-text-subtle md:w-56"
              >
                {t.label} · {t.px}px · {t.kind}
              </div>
              <div
                className="truncate text-text"
                style={{ fontSize: t.px, fontWeight: t.weight, lineHeight: 1.25 }}
              >
                Fresh from the field, to your door
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Icons */}
      <Section
        id="icons"
        index="03"
        title="Iconography"
        lead="A single outline icon library gives the product one visual language. Eight categories cover everything from core actions to food and marketplace wayfinding."
      >
        <div className="mb-6 flex flex-wrap gap-2">
          {ICON_CATEGORIES.map((c) => (
            <span
              key={c}
              className="rounded-pill border border-line px-3 py-1.5 text-body-sm text-text-muted"
            >
              {c}
            </span>
          ))}
        </div>
        <figure className="overflow-hidden rounded-lg border border-line bg-white p-4 md:p-8">
          <Image
            src="/images/work/freshfields/ds/icons.png"
            alt="The Freshfields icon library: eight categories of outline icons — Action, Arrow, Editor, File and content, Hardware and system, Maps and nature, Multimedia and Food."
            width={1600}
            height={2107}
            className="h-auto w-full"
            sizes="(min-width: 1024px) 900px, 100vw"
          />
        </figure>
      </Section>

      {/* Navigation */}
      <Section
        id="navigation"
        index="04"
        title="Navigation"
        lead="A persistent bottom tab bar is the backbone of the app — Home, Market, Basket and Account. The active tab is set in brand green; the rest stay neutral."
      >
        <div className="mb-10 flex justify-center rounded-lg border border-line bg-surface-raised px-6 py-14">
          <NavBar active="Home" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {NAV_ORDER.map((name) => (
            <div
              key={name}
              className="flex flex-col items-center gap-5 rounded-lg border border-line bg-surface px-6 py-10"
            >
              <NavBar active={name} />
              <span className="text-caption text-text-subtle">
                {name} active
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-12">
          <p className="text-body-sm text-text-subtle">
            Freshfields design system · part of{" "}
            <Link href="/" className="text-text-muted underline-offset-4 hover:underline">
              Denzel Escoto&rsquo;s portfolio
            </Link>
          </p>
          <a
            href="#top"
            className="text-body-sm text-text-muted underline-offset-4 hover:underline"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
