"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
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
      const glow = root.current!.querySelector<HTMLElement>("[data-glow]")!;
      const items = gsap.utils.toArray<HTMLElement>("[data-work-item]");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let current = -1;

      /** Moves the single ember ring onto the card nearest the middle of the screen. */
      function follow(horizontal: boolean) {
        const mid = horizontal ? window.innerWidth / 2 : window.innerHeight / 2;
        let best = 0, dist = Infinity;
        items.forEach((el, i) => {
          const r = el.getBoundingClientRect();
          const c = horizontal ? r.left + r.width / 2 : r.top + r.height / 2;
          const d = Math.abs(c - mid);
          if (d < dist) { dist = d; best = i; }
        });
        if (best === current) return;
        const first = current === -1;
        current = best;
        const el = items[best];
        gsap.to(glow, {
          x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight,
          autoAlpha: 1,
          duration: first || reduce ? 0 : 0.8,
          ease: "expo.out",
          overwrite: true,
        });
      }
      const onResize = () => { current = -1; follow(window.innerWidth >= 1024); };
      window.addEventListener("resize", onResize);

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        const distance = () => track.scrollWidth - window.innerWidth;

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          onUpdate: () => follow(true),
          scrollTrigger: {
            trigger: "[data-work-pin]",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onRefresh: () => { current = -1; follow(true); },
          },
        });

        // Each card eases in from a slight tilt and depth as it enters from the right,
        // and its big number drifts for parallax.
        gsap.utils.toArray<HTMLElement>("[data-work-item]").forEach((item) => {
          gsap.fromTo(
            item,
            { opacity: 0.25, scale: 0.9, rotateY: -12, filter: "blur(6px)" },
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
      });

      // Phones (and reduced motion): the ring follows the vertical scroll.
      mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
        current = -1;
        follow(false);
        ScrollTrigger.create({ trigger: "[data-track]", start: "top bottom", end: "bottom top", onUpdate: () => follow(false) });
      });

      // Phones: cards rise in as they enter.
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-work-item]").forEach((item) => {
          gsap.fromTo(item, { opacity: 0, y: 60, filter: "blur(8px)" }, {
            opacity: 1, y: 0, filter: "blur(0px)", ease: "power3.out", duration: 1,
            scrollTrigger: { trigger: item, start: "top 88%" },
          });
        });
      });

      return () => { mm.revert(); window.removeEventListener("resize", onResize); };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="relative">
      <div data-work-pin className="relative lg:flex lg:h-svh lg:items-center lg:overflow-hidden">
        <div data-track className="relative flex flex-col gap-6 px-6 py-24 md:px-12 lg:mt-12 lg:h-[74svh] lg:flex-row lg:gap-8 lg:py-0 lg:pr-[8vw] lg:[perspective:1400px]">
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
              <span>{String(projects.length).padStart(2, "0")} projects</span>
            </div>
          </div>

          {/* The one ember ring. It slides from card to card. */}
          <div aria-hidden="true" data-glow className="pointer-events-none invisible absolute top-0 left-0 z-10 rounded-lg">
            <div className="work-ring absolute inset-0 rounded-[inherit]" />
            <div className="absolute inset-0 rounded-[inherit] shadow-[0_0_48px_rgba(255,106,26,0.35),0_0_14px_rgba(255,61,127,0.35)]" />
          </div>

          {projects.map((p, i) => (
            <div key={p.slug} data-work-item className="shrink-0 lg:h-full lg:w-[38vw] lg:max-w-[600px] lg:min-w-[440px]">
              <WorkCard
                project={p}
                index={i}
                total={projects.length}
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
