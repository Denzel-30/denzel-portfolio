"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onIdle } from "@/lib/idle";
import { useRef } from "react";
import { situations } from "@/content/adapt";
import { Reveal } from "../Reveal";
import { Glyph } from "./Glyph";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * "How I adapt": four situations. As each row reaches the middle of the
 * screen it lights up: the ember line draws across, the question sharpens,
 * the answer resolves word by word out of a blur, and its glyph starts moving.
 */
export function Adapt() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Below the fold: set up once the page is idle, not during hydration.
      let mm: gsap.MatchMedia | undefined;
      const cancel = onIdle(() => {
        mm = gsap.matchMedia(root.current ?? undefined);
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.utils.toArray<HTMLElement>("[data-adapt-row]").forEach((row) => {
            const words = row.querySelectorAll("[data-word]");
            const tl = gsap.timeline({
              scrollTrigger: { trigger: row, start: "top 95%", end: "top 62%", scrub: 0.6 },
            });
            tl.fromTo(row.querySelector("[data-line]"), { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0)
              .fromTo(row.querySelector("[data-q]"), { opacity: 0.55, filter: "blur(6px)", y: 24 }, { opacity: 1, filter: "blur(0px)", y: 0, ease: "power2.out", duration: 0.6 }, 0)
              .fromTo(row.querySelector("[data-tile]"), { opacity: 0, scale: 0.7, rotate: -8 }, { opacity: 1, scale: 1, rotate: 0, ease: "back.out(1.6)", duration: 0.5 }, 0.1)
              .fromTo(words, { opacity: 0.65, filter: "blur(8px)", yPercent: 40 }, { opacity: 1, filter: "blur(0px)", yPercent: 0, ease: "power2.out", duration: 0.4, stagger: 0.06 }, 0.3);

            ScrollTrigger.create({
              trigger: row,
              start: "top 55%",
              end: "bottom 55%",
              toggleClass: "is-active",
            });
          });
        });
        // Reduced motion: every row is simply shown, lit.
        mm.add("(prefers-reduced-motion: reduce)", () => {
          gsap.utils.toArray<HTMLElement>("[data-adapt-row]").forEach((r) => r.classList.add("is-active"));
        });
      });
      return () => { cancel(); mm?.revert(); };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="adapt" aria-labelledby="adapt-title" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-page px-6 md:px-12">
        <Reveal>
          <p className="m-0 mb-3 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">How I adapt</p>
          <h2 id="adapt-title" className="m-0 text-[32px] leading-9 font-medium tracking-[-0.03em] lg:text-h2">
            Same care, <span className="font-serif font-light tracking-[-0.01em] italic">different route.</span>
          </h2>
        </Reveal>

        <ul className="m-0 mt-16 list-none p-0 md:mt-24">
          {situations.map((s) => (
            <li key={s.id} data-adapt-row className="adapt-row group relative py-10 md:py-14">
              {/* Hairline, with an ember line drawn over it on scroll. */}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
              <span aria-hidden="true" data-line className="adapt-line absolute inset-x-0 top-0 h-px origin-left bg-[linear-gradient(90deg,#ff6a1a,#ff3d7f_40%,transparent)]" />

              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-5 md:gap-x-10 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)]">
                <span data-tile className="block">
                  <Glyph id={s.id} />
                </span>
                <h3 data-q className="adapt-q m-0 text-[28px] leading-tight font-medium tracking-[-0.02em] md:text-h3">
                  {s.q}
                </h3>
                <p className="m-0 font-serif text-[24px] leading-snug font-light italic col-span-2 md:col-span-1 md:col-start-2 md:text-[30px] lg:col-start-auto lg:text-right">
                  {s.a.split(" ").map((w, i) => (
                    <span key={i} data-word className="adapt-word inline-block">
                      {w}&nbsp;
                    </span>
                  ))}
                </p>
              </div>
            </li>
          ))}
          <li aria-hidden="true" className="relative h-px bg-line" />
        </ul>
      </div>
    </section>
  );
}
