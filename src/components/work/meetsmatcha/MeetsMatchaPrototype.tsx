"use client";

import { Schibsted_Grotesk, Young_Serif } from "next/font/google";
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SCREENS } from "./screens";
import "./mm-proto.css";

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", preload: false });
const youngSerif = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-young-serif", preload: false });

const STEPS = ["Home", "Menu", "Cart", "Pickup details", "Pay", "Confirmed"];
/** How long each step rests before the tap, in ms. Long enough for its own entrance to finish. */
const HOLD = [12800, 3600, 3200, 4200, 4000, 5200];
/** Centre of the call to action that is tapped on each step, in screen pixels. The
 *  last step has no tap: the receipt holds, then the loop starts over. */
const TAP: ({ x: number; y: number } | null)[] = [
  { x: 195, y: 439 },
  { x: 195, y: 792 },
  { x: 195, y: 792 },
  { x: 195, y: 792 },
  { x: 195, y: 792 },
  null,
];
/** Screens are authored at 390 x 844; the frame is 258px inside its 1px border. */
const SCALE = 258 / 390;
const EASE = [0.32, 0.72, 0, 1] as const;

const slide: Variants = {
  enter: (dir: number) => (dir ? { x: "100%", opacity: 1, zIndex: 2 } : { x: 0, opacity: 0, zIndex: 2 }),
  center: { x: 0, opacity: 1, zIndex: 2 },
  exit: (dir: number) => (dir ? { x: "-28%", opacity: 0.5, zIndex: 1 } : { x: 0, opacity: 0, zIndex: 1 }),
};

/**
 * The whole Meets Matcha order flow as a small live prototype: the landing page
 * scrolling down to its call to action, the menu with two drinks added, the
 * cart, the pickup details, paying by QR, then the confirmed receipt. The six
 * real screens play in order with a tap on each call to action. Screen content
 * animates with its own CSS, the landing page's scroll included; Motion handles
 * the step changes and the tap. It loops on its own and rests while off screen.
 * With reduced motion the screens crossfade with no slide, tap, scroll or
 * entrance animation; the static screens beside it stay as the still reference.
 */
export function MeetsMatchaPrototype({ alt, caption }: { alt: string; caption: string }) {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(root, { amount: 0.5 });
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const [dir, setDir] = useState(1);
  const [tapAt, setTapAt] = useState<number | null>(null);
  const playing = inView;

  const go = useCallback(
    (next: number, from: number) => {
      setDir(!reduce && next === from + 1 ? 1 : 0);
      setStep(next);
      setRun((r) => r + 1);
    },
    [reduce],
  );

  useEffect(() => {
    if (!playing) return;
    const hold = HOLD[step];
    const tap = TAP[step];
    const show = tap ? setTimeout(() => setTapAt(run), hold) : undefined;
    const press = tap
      ? setTimeout(() => {
          root.current?.querySelector(`[data-run="${run}"] .mm-cta`)?.classList.add("is-pressed");
        }, hold + 260)
      : undefined;
    const next = setTimeout(() => go((step + 1) % STEPS.length, step), hold + (tap ? 520 : 0));
    return () => {
      if (show) clearTimeout(show);
      if (press) clearTimeout(press);
      clearTimeout(next);
    };
  }, [playing, step, run, go]);

  const t = reduce ? { duration: 0.2 } : { duration: 0.6, ease: EASE };
  const tap = TAP[step];

  return (
    <figure className="m-0 w-[260px] shrink-0 snap-start">
      <div
        ref={root}
        role="img"
        aria-label={alt}
        data-anim
        className={`${schibsted.variable} ${youngSerif.variable} relative h-[calc(258px*844/390+2px)] w-full overflow-hidden rounded-lg border border-line bg-[#FFFEF0]`}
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
              className="mmp absolute inset-0 shadow-[-12px_0_32px_rgba(25,38,15,0.18)]"
              dangerouslySetInnerHTML={{ __html: SCREENS[step] }}
            />
          </AnimatePresence>
          <AnimatePresence>
            {playing && !reduce && tap && tapAt === run ? (
              <motion.span
                key={`tap-${run}`}
                className="pointer-events-none absolute z-10 block h-14 w-14 rounded-full border-2 border-[#19260F]/70 bg-[#19260F]/15"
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
