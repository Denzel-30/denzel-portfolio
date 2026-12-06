"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { registerSnap } from "@/lib/snap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { steps } from "@/content/process";
import { Reveal } from "../Reveal";
import { ART } from "./art/Art";
import { ArtDefs } from "./art/kit";
import { drawDust, sampleSvg, type Particle } from "./ArtDust";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const n = steps.length;

/**
 * "How I design": the centerpiece. Desktop pins the section and scrubs
 * through the 8 steps with GSAP ScrollTrigger. Phones get a stacked list.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const st = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const texts = gsap.utils.toArray<HTMLElement>("[data-step-text]");
        const arts = gsap.utils.toArray<HTMLElement>("[data-step-art]");
        const canvas = root.current!.querySelector<HTMLCanvasElement>("[data-dust]")!;
        const ctx = canvas.getContext("2d")!;
        gsap.set(texts.slice(1), { autoAlpha: 0, yPercent: 30, filter: "blur(12px)" });

        // Artwork: the outgoing step breaks into dust, the next one settles in.
        const dust = new Map<number, Particle[] | "loading">();
        let w = 0, h = 0;
        function size() {
          const r = canvas.parentElement!.getBoundingClientRect();
          w = r.width; h = r.height;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          dust.clear();
        }
        function particles(i: number) {
          const got = dust.get(i);
          if (got === "loading") return null;
          if (got) return got;
          dust.set(i, "loading");
          const svg = arts[i]?.querySelector<SVGSVGElement>("[data-art-svg]");
          if (!svg || !w) return null;
          sampleSvg(svg, w, h).then((p) => { dust.set(i, p); render(); }).catch(() => dust.delete(i));
          return null;
        }
        size();
        particles(0); particles(1);

        let tl: gsap.core.Timeline | null = null;
        let exit = 0; // 0..1 as the section scrolls away after the last step
        function render() {
          if (!tl) return;
          const t = Math.min(n - 1, tl.time()) + exit;
          const seg = Math.min(n - 1, Math.floor(t));
          const local = t - seg;
          arts.forEach((el, i) => {
            let o = 0, s = 1, b = 0;
            if (i === seg) { o = Math.max(0, 1 - local * 4); s = 1 - local * 0.06; }
            else if (i === seg + 1) {
              const k = Math.min(1, Math.max(0, (local - 0.4) / 0.5));
              const e = k * k * (3 - 2 * k);
              o = e; s = 1.06 - 0.06 * e; b = (1 - e) * 8;
            }
            el.style.opacity = String(o);
            el.style.visibility = o > 0.001 ? "visible" : "hidden";
            el.style.transform = `scale(${s})`;
            el.style.filter = b > 0.05 ? `blur(${b}px)` : "none";
            el.classList.toggle("anim-off", o <= 0.001);
          });
          ctx.clearRect(0, 0, w, h);
          if (local > 0.001) {
            const parts = particles(seg);
            if (parts) drawDust(ctx, parts, Math.min(1, local / 0.75));
          }
          if (seg + 1 < n) particles(seg + 1);
        }

        tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          onUpdate: render,
          scrollTrigger: {
            trigger: "[data-pin]",
            start: "top top",
            end: () => `+=${window.innerHeight * (n - 1) * 0.9}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActive(Math.round(self.progress * (n - 1))),
            onRefresh: () => { size(); render(); },
          },
        });
        st.current = tl.scrollTrigger ?? null;
        // The page settles on whole steps (see SmoothScroll).
        const unSnap = registerSnap("process", () => {
          const t = st.current;
          return t ? steps.map((_, i) => t.start + ((t.end - t.start) * i) / (n - 1)) : [];
        });
        const timeline = tl;

        for (let i = 1; i < n; i++) {
          const at = i - 1;
          timeline.to(texts[i - 1], { autoAlpha: 0, yPercent: -30, filter: "blur(12px)" }, at)
            .to(texts[i], { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 0.85 }, at + 0.15);
        }
        timeline.fromTo("[data-rail-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", duration: n - 1 }, 0);

        // After the pin releases, the last artwork dusts away too.
        const out = ScrollTrigger.create({
          trigger: "[data-pin]",
          start: () => (st.current ? st.current.end : 0),
          end: () => (st.current ? st.current.end + window.innerHeight * 0.7 : 1),
          onUpdate: (self) => { exit = self.progress * 0.999; render(); },
          onLeaveBack: () => { exit = 0; render(); },
        });
        render();

        return () => { st.current = null; out.kill(); unSnap(); };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  function jump(i: number) {
    const t = st.current;
    if (!t) return;
    const y = t.start + ((t.end - t.start) * i) / (n - 1);
    if (window.__lenis) window.__lenis.scrollTo(y + 1, { duration: 1.2 });
    else window.scrollTo({ top: y + 1, behavior: "smooth" });
  }

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="relative">
      <ArtDefs />
      {/* Desktop: pinned sequence */}
      <div data-pin className="relative hidden h-svh overflow-hidden lg:block">
        <div className="mx-auto grid h-full max-w-page grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-16 px-12">
          <div className="relative">
            <p className="m-0 mb-3 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">How I design</p>
            <h2 id="process-title" className="m-0 text-h2 font-medium">
              Eight steps, <span className="font-serif font-light tracking-[-0.01em] italic">one thread.</span>
            </h2>

            <div className="relative mt-14 h-[260px]">
              {steps.map((s, i) => (
                <div key={s.title} data-step-text className="absolute inset-0">
                  <p className="m-0 bg-[image:var(--gradient-ember)] bg-clip-text font-serif text-[96px] leading-none font-light text-transparent italic">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="m-0 mt-4 text-h3 font-medium">{s.title}</h3>
                  <p className="m-0 mt-3 max-w-[40ch] text-body-lg text-text-muted">{s.what}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full">
            {ART.map((A, i) => (
              <div key={i} data-step-art className="absolute inset-0 will-change-[opacity,transform,filter]" style={i ? { opacity: 0, visibility: "hidden" } : undefined}>
                <A />
              </div>
            ))}
            <canvas data-dust aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
          </div>
        </div>

        {/* Progress rail */}
        <nav aria-label="Process steps" className="absolute top-1/2 right-6 -translate-y-1/2 xl:right-10">
          <div className="relative flex flex-col items-center">
            <span className="absolute top-3 bottom-3 left-1/2 w-px -translate-x-1/2 bg-line" />
            <span data-rail-fill className="absolute top-3 bottom-3 left-1/2 w-px origin-top -translate-x-1/2 scale-y-0 bg-[linear-gradient(180deg,#ff6a1a,#ff3d7f)]" />
            {steps.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => jump(i)}
                aria-label={`Step ${i + 1}: ${s.title}`}
                aria-current={active === i ? "step" : undefined}
                className="group relative flex size-tap items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-500 ease-out-expo ${
                    active === i ? "size-3 bg-ember-orange shadow-glow-ember" : i < active ? "size-2 bg-ember-peach" : "size-2 bg-line-strong group-hover:bg-text-muted"
                  }`}
                />
                <span className="pointer-events-none absolute right-full mr-2 rounded-pill border border-line bg-surface px-3 py-1 text-caption font-medium whitespace-nowrap text-text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {s.title}
                </span>
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Phones and tablets: stacked steps */}
      <div className="mx-auto max-w-page px-6 py-24 md:px-12 lg:hidden">
        <Reveal>
          <p className="m-0 mb-3 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">How I design</p>
          <h2 className="m-0 text-[32px] leading-9 font-medium tracking-[-0.03em]">
            Eight steps, <span className="font-serif font-light tracking-[-0.01em] italic">one thread.</span>
          </h2>
        </Reveal>
        <ol className="m-0 mt-12 flex list-none flex-col gap-16 p-0">
          {steps.map((s, i) => (
            <li key={s.title}>
              {/* Wider screens (tablets, phones on their side): text beside the art, so a step fits on screen. */}
              <Reveal className="md:grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center md:gap-10">
                <div>
                  <p className="m-0 bg-[image:var(--gradient-ember)] bg-clip-text font-serif text-[56px] leading-none font-light text-transparent italic">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="m-0 mt-3 text-h4 font-medium">{s.title}</h3>
                  <p className="m-0 mt-2 text-body text-text-muted">{s.what}</p>
                </div>
                <div data-anim className="mt-6 aspect-[4/3] md:mt-0 [@media(max-height:500px)]:mx-auto [@media(max-height:500px)]:w-[min(100%,calc(70svh*4/3))]">
                  {(() => { const A = ART[i]; return <A />; })()}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {/* Reduced motion on desktop: the pinned view stays static, so show the list instead. */}
      <style>{`@media (min-width:1024px) and (prefers-reduced-motion: reduce){#process [data-pin]{display:none}#process .lg\\:hidden{display:block}}`}</style>
    </section>
  );
}
