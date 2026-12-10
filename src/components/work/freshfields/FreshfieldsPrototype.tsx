"use client";

import { Mulish, Baloo_Chettan_2 } from "next/font/google";
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SCREENS, STEP_LABELS } from "./screens";
import "./freshfields-proto.css";

const mulish = Mulish({ subsets: ["latin"], variable: "--font-mulish", preload: false });
const baloo = Baloo_Chettan_2({ subsets: ["latin"], weight: ["700"], variable: "--font-baloo", preload: false });

/** How long each step rests before the tap, in ms. Long enough for its entrance to finish. */
const HOLD = [2800, 3000, 3000, 3200];
/** Screens are authored at 390 x 844; the frame is 258px inside its 1px border. */
const SCALE = 258 / 390;
/** Where each step is "tapped", in screen pixels: a product card on Home, then each bottom CTA. */
const TAP = [
  { x: 106, y: 508 },
  { x: 195, y: 798 },
  { x: 195, y: 798 },
  { x: 195, y: 798 },
];
const EASE = [0.32, 0.72, 0, 1] as const;

const slide: Variants = {
  enter: (dir: number) => (dir ? { x: "100%", opacity: 1, zIndex: 2 } : { x: 0, opacity: 0, zIndex: 2 }),
  center: { x: 0, opacity: 1, zIndex: 2 },
  exit: (dir: number) => (dir ? { x: "-28%", opacity: 0.5, zIndex: 1 } : { x: 0, opacity: 0, zIndex: 1 }),
};

/**
 * The Freshfields customer buy flow as a small live prototype: Home -> Product ->
 * Basket -> Pay, played in order with a tap on each step's control. Screen content
 * animates with the canvas's own CSS; Motion handles the step changes and the tap.
 * It loops on its own and rests while off screen. With reduced motion the screens
 * crossfade with no slide or tap; the static screens beside it stay as the still
 * reference. Placeholder screens pending Denzel's real designs.
 */
export function FreshfieldsPrototype({ alt, caption }: { alt: string; caption: string }) {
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
      root.current?.querySelector(`[data-run="${run}"] .ff-press`)?.classList.add("is-pressed");
    }, hold + 260);
    const next = setTimeout(() => go((step + 1) % SCREENS.length, step), hold + 520);
    return () => {
      clearTimeout(show);
      clearTimeout(press);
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
        aria-description={`Step ${step + 1} of ${SCREENS.length}: ${STEP_LABELS[step]}`}
        data-anim
        className={`${mulish.variable} ${baloo.variable} relative h-[calc(258px*844/390+2px)] w-full overflow-hidden rounded-lg border border-line bg-[#F7F9F5]`}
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
              className="ffp absolute inset-0 shadow-[-12px_0_32px_rgba(31,41,31,0.12)]"
              dangerouslySetInnerHTML={{ __html: SCREENS[step] }}
            />
          </AnimatePresence>
          <AnimatePresence>
            {playing && !reduce && tapAt === run ? (
              <motion.span
                key={`tap-${run}`}
                className="pointer-events-none absolute z-10 block h-14 w-14 rounded-full border-2 border-white/90 bg-[rgba(1,116,58,0.26)]"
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
