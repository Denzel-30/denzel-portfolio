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
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-20 pb-16 md:pt-32"
    >
      {/* Ambient ember glow, slowly breathing. Decorative. */}
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute top-[-15%] right-[-20%] -z-10 aspect-square w-[90%] bg-[image:var(--gradient-glow)] opacity-40 blur-3xl md:right-[-10%] md:w-[60%]"
      />

      <div className="mx-auto grid w-full max-w-page grid-cols-1 items-center gap-4 px-6 lg:gap-10 md:px-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="relative z-10 order-2 lg:order-1">
          <p className="hero-fade text-eyebrow font-semibold tracking-[0.06em] text-accent-text uppercase" style={{ animationDelay: "0ms" }}>
            Product designer
          </p>

          <h1
            id="hero-title"
            className="mt-5 text-display-sm font-medium sm:text-[64px] sm:leading-[66px] lg:text-[76px] lg:leading-[78px] xl:text-display"
          >
            <span className="block">
              <Words text="Every project is different." start={0} />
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
            className="hero-fade mt-6 max-w-measure text-body-lg text-text-muted"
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

        <div className="hero-sphere relative order-1 -mr-4 -mb-10 aspect-square w-[46%] max-w-[220px] justify-self-end sm:max-w-[300px] lg:order-2 lg:mr-0 lg:mb-0 lg:justify-self-auto lg:w-full lg:max-w-[640px]">
          <DotSphere className="size-full" />
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#work"
        className="hero-fade group absolute bottom-6 left-1/2 hidden min-h-tap -translate-x-1/2 items-center gap-3 text-caption font-medium text-text-subtle md:inline-flex"
        style={{ animationDelay: "900ms" }}
      >
        <span className="relative block h-8 w-px overflow-hidden bg-line">
          <span className="scroll-cue absolute inset-x-0 top-0 h-3 bg-text-muted" />
        </span>
        Scroll
      </a>
    </section>
  );
}
