import { ArrowUpRight } from "../Icons";
import { MagneticButton } from "../MagneticButton";
import { BustDissolve } from "./BustDissolve";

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

/** Look-alike of MagneticButton for the magnified copy inside the lens. */
function StaticButton({ children, variant }: { children: React.ReactNode; variant: "primary" | "ghost" }) {
  const styles =
    variant === "primary"
      ? "bg-[image:var(--gradient-ember)] text-on-ember shadow-glow-ember"
      : "border border-line-strong text-text";
  return (
    <span className={`inline-flex min-h-tap items-center gap-3 rounded-sm py-3 pl-[22px] pr-[18px] text-label font-semibold ${styles}`}>
      <span>{children}</span>
      <span className="flex items-center border-l border-current/35 pl-3">
        <ArrowUpRight className="size-4" />
      </span>
    </span>
  );
}

const srcSet = (ext: string) =>
  [640, 960, 1440, 2000].map((w) => `/images/hero/bust-${w}.${ext} ${w}w`).join(", ");
// The bust is sized by height (it fills the hero below the nav), so its
// width follows the viewport height: 3328/4864 ≈ 0.69 of its height.
const sizes = "(min-width: 1024px) calc((100vh - 96px) * 0.69), 100vw";

/**
 * Everything visible in the hero. Rendered twice: once for real, and once,
 * magnified and hidden from assistive tech, inside the ember lens.
 */
export function HeroContent({ lens = false }: { lens?: boolean }) {
  const Heading = lens ? "p" : "h1";
  return (
    <div className="relative flex h-full min-h-svh flex-col">
      {/* The bust. Behind the text on mobile, to the right on desktop. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-glow absolute top-[40%] left-1/2 aspect-square w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[image:var(--gradient-glow)] opacity-25 blur-3xl lg:left-[70%] lg:w-[55%]" />
        <picture>
          <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
          <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
          <img
            src="/images/hero/bust-1440.jpg"
            srcSet={srcSet("jpg")}
            sizes={sizes}
            alt=""
            width={3328}
            height={4864}
            fetchPriority={lens ? "low" : "high"}
            decoding="async"
            className="hero-bust bust-mask absolute top-[4%] left-1/2 h-[88%] w-auto max-w-none -translate-x-1/2 object-contain [--base:0.4] opacity-[calc(var(--base)*var(--fade,1))] lg:top-24 lg:left-auto lg:right-[2%] lg:h-[calc(100%-96px)] lg:translate-x-0 lg:[--base:0.95]"
          />
        </picture>
        {!lens && <BustDissolve src="/images/hero/bust-960.jpg" />}
        {/* Keeps the headline readable over the bust. */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,var(--bg)_98%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_20%_60%,var(--bg)_0%,transparent_75%)] opacity-80 lg:bg-[linear-gradient(90deg,var(--bg)_30%,transparent_60%)] lg:opacity-100" />
      </div>

      <div className="mx-auto flex w-full max-w-page flex-1 items-center px-6 pt-28 pb-10 md:px-12 lg:pt-32 [@media(max-height:700px)]:pt-20 [@media(max-height:700px)]:pb-6">
        <div className="hero-vanish relative max-w-[720px] 3xl:max-w-[880px] 4xl:max-w-[1060px]">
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

          <Heading
            id={lens ? undefined : "hero-title"}
            className="mt-6 [@media(max-height:700px)]:mt-4 text-[44px] leading-[46px] max-[359px]:text-[40px] max-[359px]:leading-[42px] font-medium tracking-[-0.035em] sm:text-[64px] sm:leading-[64px] lg:text-[80px] lg:leading-[80px] xl:text-[88px] xl:leading-[86px] 3xl:text-[108px] 3xl:leading-[104px] 4xl:text-[132px] 4xl:leading-[126px]"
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
          </Heading>

          <p
            className="hero-fade mt-7 [@media(max-height:700px)]:mt-5 max-w-[30ch] text-body-lg text-text-muted sm:max-w-measure"
            style={{ animationDelay: "520ms" }}
          >
            Product designer, 6 years. B2B products and fintech startups.
          </p>

          <div className="hero-fade mt-9 [@media(max-height:700px)]:mt-6 flex flex-wrap gap-3" style={{ animationDelay: "620ms" }}>
            {lens ? (
              <>
                <StaticButton variant="primary">See work</StaticButton>
                <StaticButton variant="ghost">How I design</StaticButton>
              </>
            ) : (
              <>
                <MagneticButton href="#work">See work</MagneticButton>
                <MagneticButton href="#process" variant="ghost">
                  How I design
                </MagneticButton>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom meta row */}
      <div className="hero-vanish">
      <div className="hero-fade mx-auto w-full max-w-page px-6 pb-24 md:px-12 md:pb-6" style={{ animationDelay: "800ms" }}>
        <div className="flex items-center justify-between gap-6 border-t border-line pt-5 text-body-sm text-text-subtle">
          <p className="m-0">
            Based in Metro Manila{" "}
            <span className="hidden font-serif text-[16px] font-light text-text-muted italic sm:inline">
              · working remotely across time zones
            </span>
          </p>
          {lens ? (
            <span className="hidden min-h-tap items-center text-caption font-medium tracking-[0.06em] uppercase sm:inline-flex">Scroll</span>
          ) : (
            <a
              href="#work"
              className="hidden min-h-tap items-center gap-3 text-caption font-medium tracking-[0.06em] uppercase transition-colors hover:text-text sm:inline-flex"
            >
              Scroll
              <span className="relative block h-8 w-px overflow-hidden bg-line">
                <span className="scroll-cue absolute inset-x-0 top-0 h-3 bg-text-muted" />
              </span>
            </a>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
