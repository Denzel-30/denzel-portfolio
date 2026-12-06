"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { links } from "@/content/about";
import { ArrowUpRight } from "../Icons";
import { MagneticButton } from "../MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LINE_1 = ["Let’s", "work", "out", "what"];
const LINE_2 = ["your", "product", "needs."];

/** Local time in Manila, ticking each minute. */
function useManilaTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/**
 * Contact: the closing line rises word by word, an ember light follows the
 * pointer behind it, and the email is the biggest thing on the screen.
 */
export function Contact() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const time = useManilaTime();
  const ox = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const oy = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });

  function onMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ox.set(e.clientX - r.left - r.width / 2);
    oy.set(e.clientY - r.top - r.height / 2);
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-cw]", { yPercent: 110, rotate: 4, opacity: 0 }, {
          yPercent: 0, rotate: 0, opacity: 1, ease: "expo.out", duration: 1.2, stagger: 0.06,
          scrollTrigger: { trigger: "[data-contact-title]", start: "top 80%" },
        });
        gsap.fromTo("[data-contact-rest] > *", { y: 30, opacity: 0, filter: "blur(8px)" }, {
          y: 0, opacity: 1, filter: "blur(0px)", ease: "expo.out", duration: 1.2, stagger: 0.1, delay: 0.4,
          scrollTrigger: { trigger: "[data-contact-title]", start: "top 80%" },
        });
        gsap.fromTo("[data-orb]", { scale: 0.4, opacity: 0 }, {
          scale: 1, opacity: 1, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 20%", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const word = (w: string, i: number, ember = false) => (
    <span key={w + i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <span data-cw className={`inline-block ${ember ? "bg-[image:var(--gradient-ember)] bg-clip-text pr-[0.06em] text-transparent" : ""}`}>{w}</span>
      &nbsp;
    </span>
  );

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" onPointerMove={onMove} className="relative isolate overflow-hidden pt-28 md:pt-40">
      {/* Ember light that drifts toward the pointer */}
      <motion.div aria-hidden="true" style={{ x: ox, y: oy }} className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-0">
        <div data-orb className="contact-orb absolute -top-[300px] -left-[300px] size-[600px] rounded-full" />
      </motion.div>

      <div className="mx-auto max-w-page px-6 md:px-12">
        <p className="m-0 mb-6 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">Contact</p>
        <h2 id="contact-title" data-contact-title className="m-0 text-[44px] leading-[1.02] font-medium tracking-[-0.04em] md:text-[72px] lg:text-[104px]">
          <span className="block">{LINE_1.map((w, i) => word(w, i))}</span>
          <span className="block font-serif font-light tracking-[-0.02em] italic">{LINE_2.map((w, i) => word(w, i, i === 2))}</span>
        </h2>

        <div data-contact-rest className="mt-14 flex flex-col gap-10 md:mt-20">
          <a href={links.email} className="contact-email group relative inline-flex w-fit items-center gap-4 text-[26px] font-medium tracking-[-0.02em] text-text no-underline md:text-[44px]">
            <span className="relative">
              Email me
              <span aria-hidden="true" className="absolute -bottom-2 left-0 h-[2px] w-full origin-right scale-x-0 bg-[linear-gradient(90deg,#ff6a1a,#ff3d7f)] transition-transform duration-700 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
            </span>
            <span className="grid size-12 place-items-center rounded-full border border-line-strong transition-[background,border-color,rotate] duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-transparent group-hover:bg-ember-orange group-hover:text-on-ember md:size-16">
              <ArrowUpRight className="size-5 md:size-6" />
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-3">
            {/* Shows once the Cal.com link is added in src/content/about.ts. */}
            {links.call !== "#" && <MagneticButton href={links.call}>Book a call</MagneticButton>}
            <MagneticButton href={links.linkedin} variant="ghost" external>LinkedIn</MagneticButton>
            <MagneticButton href={links.cv} variant="ghost" external={links.cv !== "#"}>CV</MagneticButton>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mx-auto mt-28 flex max-w-page flex-col gap-4 border-t border-line px-6 py-8 text-caption text-text-subtle md:mt-40 md:flex-row md:items-center md:justify-between md:px-12">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-ember-orange shadow-[0_0_8px_#ff6a1a]" />
          Manila {time && <span className="tabular-nums">{time}</span>}
        </span>
        <span>© {new Date().getFullYear()} Denzel</span>
        <a href="#top" className="group inline-flex min-h-tap items-center gap-2 text-text-muted no-underline hover:text-text">
          Back to top
          <span className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">↑</span>
        </a>
      </footer>
    </section>
  );
}
