"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { registerSnap } from "@/lib/snap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { projects, type Project } from "@/content/projects";
import { CasePanel } from "./CasePanel";
import { WorkCard } from "./WorkCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Selected work. Desktop: the section pins and the projects glide past
 * horizontally as you scroll down. Phones: a vertical stack.
 * Clicking a project opens its case study in a side panel.
 */
export function Work() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const [opener, setOpener] = useState<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      /**
       * Each card's glow fades in as it reaches the middle and fades out as it leaves,
       * so neighbours crossfade. Meanwhile the light slides along its border (--gx).
       */
      function glow(item: HTMLElement, st: ScrollTrigger.Vars) {
        const g = item.querySelector("[data-card-glow]");
        if (!g) return;
        gsap.timeline({ scrollTrigger: { trigger: item, scrub: 0.6, ...st } })
          .fromTo(g, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "sine.inOut" }, 0)
          .to(g, { autoAlpha: 0, duration: 0.35, ease: "sine.inOut" }, 0.65)
          .fromTo(item, { "--gx": "-20%" }, { "--gx": "120%", duration: 1, ease: "none" }, 0);
      }

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        const distance = () => track.scrollWidth - window.innerWidth;

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: "[data-work-pin]",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // The page settles on the intro or with a card centred (see SmoothScroll).
        const unSnap = registerSnap("work", () => {
          const t = slide.scrollTrigger;
          if (!t) return [];
          const d = Math.max(1, distance());
          const items = gsap.utils.toArray<HTMLElement>("[data-work-item]");
          return [t.start, t.end, ...items.map((it) => t.start + gsap.utils.clamp(0, d, it.offsetLeft + it.offsetWidth / 2 - window.innerWidth / 2))];
        });

        // Each card eases in from a slight tilt and depth as it enters from the right,
        // and its big number drifts for parallax.
        gsap.utils.toArray<HTMLElement>("[data-work-item]").forEach((item) => {
          glow(item, { containerAnimation: slide, start: "left 85%", end: "right 15%" });
          // Softer entrance: a gentle blur and a higher start opacity, so a card
          // caught mid-scroll (this reveal is scrubbed to the horizontal track)
          // never looks like a render glitch. The depth and tilt are kept.
          gsap.fromTo(
            item,
            { opacity: 0.5, scale: 0.9, rotateY: -12, filter: "blur(2px)" },
            {
              opacity: 1, scale: 1, rotateY: 0, filter: "blur(0px)", ease: "power2.out",
              scrollTrigger: { trigger: item, containerAnimation: slide, start: "left 100%", end: "left 55%", scrub: true },
            },
          );
        });

        gsap.to("[data-work-progress]", {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: "[data-work-pin]", start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
        });
        return () => unSnap();
      });

      // Phones: glow follows the vertical scroll the same way.
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-work-item]").forEach((item) =>
          glow(item, { start: "top 80%", end: "bottom 20%" }),
        );
      });
      // Reduced motion: every card keeps a still glow off; nothing animates.

      // Phones: cards rise in as they enter.
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-work-item]").forEach((item) => {
          gsap.fromTo(item, { opacity: 0, y: 60, filter: "blur(8px)" }, {
            opacity: 1, y: 0, filter: "blur(0px)", ease: "power3.out", duration: 1,
            scrollTrigger: { trigger: item, start: "top 88%" },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="relative">
      <div data-work-pin className="relative lg:flex lg:h-svh lg:items-center lg:overflow-hidden">
        {/* On desktop the whole track is pushed in so its left edge lines up with
            the max-w-page container the other sections use, while still bleeding
            full-width to the right for the horizontal scroll. */}
        <div data-track className="relative flex flex-col gap-6 px-6 py-24 md:px-12 lg:mt-12 lg:h-[62svh] lg:max-h-[600px] lg:flex-row lg:gap-8 lg:py-0 lg:pr-[8vw] lg:pl-[max(3rem,calc((100vw-var(--container-page))/2+3rem))] lg:[perspective:1400px]">
          {/* Intro panel */}
          <div className="flex shrink-0 flex-col justify-between lg:w-[34vw] lg:max-w-[520px] lg:pr-8">
            <div>
              <p className="m-0 mb-3 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">Work snapshot</p>
              <h2 id="work-title" className="m-0 text-[40px] leading-[44px] font-medium tracking-[-0.03em] lg:text-[72px] lg:leading-[72px]">
                Works
              </h2>
              <p className="m-0 mt-5 max-w-[36ch] text-body-lg text-text-muted">
                Problem, role and outcome for each. Open one to read the full case study right here.
              </p>
            </div>
            <div className="mt-10 hidden items-center gap-4 text-caption font-medium tracking-[0.06em] text-text-subtle uppercase lg:flex">
              <span>Scroll</span>
              <span className="relative h-px w-40 overflow-hidden bg-line">
                <span data-work-progress className="absolute inset-0 origin-left scale-x-0 bg-[linear-gradient(90deg,#ff6a1a,#ff3d7f)]" />
              </span>
              <span>Projects</span>
            </div>
          </div>

          {projects.map((p) => (
            <div key={p.slug} data-work-item data-accent={p.theme?.accent} className="shrink-0 lg:h-full lg:w-[28vw] lg:max-w-[440px] lg:min-w-[360px]">
              <WorkCard
                project={p}
                onOpen={(el) => { setOpener(el); setOpen(p); }}
              />
            </div>
          ))}
        </div>
      </div>

      <CasePanel project={open} returnFocus={opener} onClose={() => setOpen(null)} />
    </section>
  );
}
