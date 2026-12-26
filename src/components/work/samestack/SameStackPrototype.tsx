"use client";

import gsap from "gsap";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** The site's own files, copied from the samestack repo (see CLAUDE.md). */
const SRC = "/demos/samestack/index.html";
/** The page runs at 390 x 844; the frame is 258px inside its 1px border. */
const SCALE = 258 / 390;
const EASE = [0.32, 0.72, 0, 1] as const;

/** One stop of the tour: scroll until `el` sits `top` px below the frame's top
 *  edge, rest there for `hold` seconds, after tapping `tap` if there is one. */
type Stop = { el: string; top: number; scroll: number; tap?: string; hold: number };

const STOPS: Stop[] = [
  { el: "#services", top: 0, scroll: 5, hold: 1 },
  { el: ".flow", top: 290, scroll: 1.2, hold: 5.6 },
  { el: ".flow", top: 290, scroll: 0.8, tap: ".services article:nth-child(2) button", hold: 6.4 },
  { el: ".flow", top: 290, scroll: 0.8, tap: ".services article:nth-child(3) button", hold: 3.8 },
  { el: ".console", top: 16, scroll: 2.2, hold: 13 },
  { el: "#process", top: 0, scroll: 2, hold: 4 },
  { el: ".phase:nth-child(2)", top: 60, scroll: 1.4, hold: 4.4 },
  { el: "#faq", top: 40, scroll: 1.6, tap: "#faq details:first-of-type summary", hold: 2.4 },
  { el: "footer", top: 480, scroll: 1.6, hold: 3.2 },
];

type SiteWindow = Window & { gsap?: typeof gsap };

/**
 * The SameStack landing page as a live prototype: the real site in a phone
 * frame, touring itself from the hero to the footer with a tap on each service
 * and the first question. Its own GSAP and canvas code does the animating; this
 * only scrolls and taps. It reloads to loop, so the intro replays, and rests
 * while off screen. With reduced motion the site shows its finished states and
 * the tour cuts between stops with a plain fade, no scroll or tap ring.
 */
export function SameStackPrototype({ alt, caption }: { alt: string; caption: string }) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const tour = useRef<gsap.core.Timeline | null>(null);
  const reduce = useReducedMotion();
  const inView = useInView(root, { amount: 0.5 });
  const seen = useInView(root, { amount: 0.5, once: true });
  /** Counts page loads: each one starts the tour over. */
  const [run, setRun] = useState(0);
  const [tap, setTap] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = frame.current;
    const win = el?.contentWindow as SiteWindow | null | undefined;
    if (!run || !el || !win) return;
    const doc = win.document;
    const go = (y: number) => win.scrollTo({ top: y, behavior: "instant" });
    const targetY = (s: Stop) => (doc.querySelector(s.el)?.getBoundingClientRect().top ?? 0) + win.scrollY - s.top;

    const tl = gsap.timeline({ onComplete: () => win.location.reload() });
    tl.to(el, { opacity: 1, duration: 0.3 }).to({}, { duration: 3.4 });
    for (const s of STOPS) {
      if (s.tap) {
        const target = () => doc.querySelector<HTMLElement>(s.tap!);
        // Bring the control into view first: a tap the visitor can't see explains nothing.
        const at = () => {
          const r = target()?.getBoundingClientRect();
          if (r && !reduce) setTap({ x: Math.min(r.left + r.width / 2, 195), y: r.top + r.height / 2 });
        };
        if (s.el === "#faq") addScroll(s);
        tl.call(at).to({}, { duration: 0.4 }).call(() => { target()?.click(); setTap(null); }).to({}, { duration: 0.45 });
        if (s.el !== "#faq") addScroll(s);
      } else addScroll(s);
      tl.to({}, { duration: s.hold });
    }
    tl.to(el, { opacity: 0, duration: 0.3 });
    tour.current = tl;

    function addScroll(s: Stop) {
      if (reduce) {
        tl.to(el, { opacity: 0, duration: 0.2 }).call(() => go(targetY(s))).to(el, { opacity: 1, duration: 0.2 });
        return;
      }
      const p = { t: 0 };
      let from = 0, to = 0;
      tl.to(p, {
        t: 1,
        duration: s.scroll,
        ease: "sine.inOut",
        onStart: () => { from = win!.scrollY; to = targetY(s); },
        onUpdate: () => go(from + (to - from) * p.t),
      });
    }

    return () => { tl.kill(); tour.current = null; };
  }, [run, reduce]);

  // Off screen, both the tour and the site's own animations rest.
  useEffect(() => {
    tour.current?.paused(!inView);
    (frame.current?.contentWindow as SiteWindow | null)?.gsap?.globalTimeline.paused(!inView);
  }, [inView, run, reduce]);

  return (
    <figure className="m-0 w-[260px] shrink-0 snap-start">
      <div
        ref={root}
        role="img"
        aria-label={alt}
        className="relative h-[calc(258px*844/390+2px)] w-full overflow-hidden rounded-lg border border-line bg-[#FFF5E8]"
      >
        <div inert aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-[844px] w-[390px] origin-top-left" style={{ transform: `scale(${SCALE})` }}>
          {seen ? (
            <iframe
              ref={frame}
              src={SRC}
              title={caption}
              tabIndex={-1}
              onLoad={() => { setTap(null); setRun((r) => r + 1); }}
              className="absolute inset-0 size-full border-0 opacity-0"
            />
          ) : null}
          <AnimatePresence>
            {tap ? (
              <motion.span
                key="tap"
                className="pointer-events-none absolute z-10 block h-14 w-14 rounded-full border-2 border-[#003D43]/70 bg-[#003D43]/15"
                style={{ left: tap.x - 28, top: tap.y - 28 }}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: [0.5, 1, 0.82], opacity: 1 }}
                exit={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              />
            ) : null}
          </AnimatePresence>
        </div>
      </div>
      <figcaption className="mt-2 text-caption text-text-subtle">{caption}</figcaption>
    </figure>
  );
}
