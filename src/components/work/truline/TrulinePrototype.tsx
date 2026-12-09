"use client";

import { Geist, Chivo_Mono } from "next/font/google";
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SCREENS } from "./screens";
import "./truline-proto.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", preload: false });
const chivo = Chivo_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-chivo", preload: false });

const STEPS = ["Log a trade", "Trade review", "Mentor"];
/** How long each step rests before the tap, in ms. Long enough for its own entrance to finish. */
const HOLD = [3400, 4200, 4000];
/** Screens are authored at 390 x 844; the frame is 258px inside its 1px border. */
const SCALE = 258 / 390;
/** Centre of the bottom call to action on every screen, in screen pixels. */
const TAP = { x: 195, y: 796 };
const EASE = [0.32, 0.72, 0, 1] as const;

const slide: Variants = {
  enter: (dir: number) => (dir ? { x: "100%", opacity: 1, zIndex: 2 } : { x: 0, opacity: 0, zIndex: 2 }),
  center: { x: 0, opacity: 1, zIndex: 2 },
  exit: (dir: number) => (dir ? { x: "-28%", opacity: 0.5, zIndex: 1 } : { x: 0, opacity: 0, zIndex: 1 }),
};

/**
 * The Truline core loop as a small live prototype: log a trade, the scorecard
 * grades it against your own rules, then the mentor counts and asks. The three
 * real screens play in order with a tap on each call to action. Screen content
 * animates with the canvas's own CSS; Motion handles the step changes and the
 * tap. It loops on its own and rests while off screen. With reduced motion the
 * screens crossfade with no slide, tap or entrance animation; the static screens
 * beside it stay as the still reference.
 */
export function TrulinePrototype({ alt, caption }: { alt: string; caption: string }) {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(root, { amount: 0.5 });
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const [dir, setDir] = useState(1);
  const [tapAt, setTapAt] = useState<number | null>(null);
  const playing = inView;

  const go = useCallback((next: number, from: number) => {
    setDir(!reduce && next === from + 1 ? 1 : 0);
    setStep(next);
    setRun((r) => r + 1);
  }, [reduce]);

  useEffect(() => {
    if (!playing) return;
    const hold = HOLD[step];
    const show = setTimeout(() => setTapAt(run), hold);
    const press = setTimeout(() => {
      root.current?.querySelector(`[data-run="${run}"] .tl-cta`)?.classList.add("is-pressed");
    }, hold + 260);
    const next = setTimeout(() => go((step + 1) % STEPS.length, step), hold + 520);
    return () => {
      clearTimeout(show);
      clearTimeout(press);
      clearTimeout(next);
    };
  }, [playing, step, run, go]);

  const t = reduce ? { duration: 0.2 } : { duration: 0.6, ease: EASE };

  return (
    <figure className="m-0 w-[260px] shrink-0 snap-start">
      <div
        ref={root}
        role="img"
        aria-label={alt}
        data-anim
        className={`${geist.variable} ${chivo.variable} relative h-[calc(258px*844/390+2px)] w-full overflow-hidden rounded-lg border border-line bg-[#000]`}
      >
        <div inert aria-hidden="true" className="absolute left-0 top-0 h-[844px] w-[390px] origin-top-left" style={{ transform: `scale(${SCALE})` }}>
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={run}
              data-run={run}
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={t}
              className="tlp absolute inset-0 shadow-[-12px_0_32px_rgba(0,0,0,0.5)]"
              dangerouslySetInnerHTML={{ __html: SCREENS[step] }}
            />
          </AnimatePresence>
          <AnimatePresence>
            {playing && !reduce && tapAt === run ? (
              <motion.span
                key={`tap-${run}`}
                className="pointer-events-none absolute z-10 block h-14 w-14 rounded-full border-2 border-white/90 bg-white/15"
                style={{ left: TAP.x - 28, top: TAP.y - 28 }}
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
