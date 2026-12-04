import { MagneticButton } from "../MagneticButton";
import { DotSphere } from "./DotSphere";

/** Wraps each word so it can rise out of a mask, staggered by index. */
function Words({ text, start }: { text: string; start: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.22em] -mb-[0.22em] align-bottom">
      <span className="hero-word inline-block" style={{ animationDelay: `${(start + i) * 70}ms` }}>
        {word}&nbsp;
      </span>
    </span>
  ));
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      {/* Visual layer: behind the text on mobile, to the right on desktop. Decorative. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-glow absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[image:var(--gradient-glow)] opacity-40 blur-3xl lg:left-[72%] lg:w-[62%]" />
        <div className="absolute top-[46%] left-1/2 aspect-square w-[135%] max-w-[560px] -translate-x-1/2 -translate-y-1/2 opacity-40 sm:max-w-[680px] lg:top-1/2 lg:left-[74%] lg:w-[min(50vw,760px)] lg:max-w-none lg:opacity-100">
          {/* Slow orbit rings */}
          <svg viewBox="0 0 100 100" className="hero-orbit absolute inset-[-6%] size-[112%] text-line-strong" fill="none">
            <ellipse cx="50" cy="50" rx="49" ry="49" stroke="currentColor" strokeWidth="0.12" strokeDasharray="0.4 1.6" />
          </svg>
          <svg viewBox="0 0 100 100" className="hero-orbit-rev absolute inset-[-14%] size-[128%] text-line" fill="none">
            <ellipse cx="50" cy="50" rx="49" ry="18" stroke="currentColor" strokeWidth="0.1" transform="rotate(-18 50 50)" />
            <circle cx="96" cy="44" r="0.7" fill="#ff6a1a" />
          </svg>
          <div className="hero-sphere relative size-full">
            <DotSphere className="size-full" />
          </div>
        </div>
        {/* Keeps text readable over the dots on small screens. */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_20%_55%,var(--bg)_10%,transparent_70%)] opacity-70 lg:hidden" />
      </div>

      <div className="mx-auto flex w-full max-w-page flex-1 items-center px-6 pt-28 pb-10 md:px-12 lg:pt-32">
        <div className="relative max-w-[720px]">
          <p
            className="hero-fade inline-flex items-center gap-2.5 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative flex size-2">
              <span className="pulse-dot absolute inset-0 rounded-full bg-ember-orange" />
              <span className="relative size-2 rounded-full bg-ember-orange" />
            </span>
            Product designer
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[44px] leading-[46px] font-medium tracking-[-0.035em] sm:text-[64px] sm:leading-[64px] lg:text-[80px] lg:leading-[80px] xl:text-[88px] xl:leading-[86px]"
          >
            <span className="block">
              <Words text="Every project" start={0} />
            </span>
            <span className="block">
              <Words text="is different." start={2} />
            </span>
            <span className="block">
              <Words text="My process" start={4} />
              <span className="inline-block overflow-hidden pr-[0.08em] pb-[0.22em] -mb-[0.22em] align-bottom">
                <span
                  className="hero-word inline-block bg-[image:var(--gradient-ember)] bg-clip-text pr-[0.04em] font-serif font-light tracking-[-0.01em] text-transparent italic"
                  style={{ animationDelay: `${6 * 70}ms` }}
                >
                  adapts.
                </span>
              </span>
            </span>
          </h1>

          <p
            className="hero-fade mt-7 max-w-[30ch] text-body-lg text-text-muted sm:max-w-measure"
            style={{ animationDelay: "520ms" }}
          >
            Product designer, 6 years. B2B products and fintech startups.
          </p>

          <div className="hero-fade mt-9 flex flex-wrap gap-3" style={{ animationDelay: "620ms" }}>
            <MagneticButton href="#work">See work</MagneticButton>
            <MagneticButton href="#process" variant="ghost">
              How I design
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom meta row */}
      <div className="hero-fade mx-auto w-full max-w-page px-6 pb-6 md:px-12" style={{ animationDelay: "800ms" }}>
        <div className="flex items-center justify-between gap-6 border-t border-line pt-5 text-body-sm text-text-subtle">
          <p className="m-0">
            Based in Metro Manila <span className="hidden font-serif text-[16px] font-light text-text-muted italic sm:inline">· working remotely across time zones</span>
          </p>
          <a href="#work" className="group hidden min-h-tap items-center gap-3 text-caption font-medium tracking-[0.06em] uppercase transition-colors hover:text-text sm:inline-flex">
            Scroll
            <span className="relative block h-8 w-px overflow-hidden bg-line">
              <span className="scroll-cue absolute inset-x-0 top-0 h-3 bg-text-muted" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
