"use client";

import { Geist } from "next/font/google";
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SCREENS } from "./screens";
import "./wayfare-proto.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", preload: false });

const STEPS = ["Who’s travelling", "How you’ll pay", "Booked"];
/** How long each step rests before the tap, in ms. Long enough for its own entrance to finish. */
const HOLD = [3200, 3600, 4000];
/** Screens are authored at 390 x 844; the frame is 258px inside its 1px border. */
const SCALE = 258 / 390;
/** Centre of the bottom call to action on every screen, in screen pixels. */
const TAP = { x: 195, y: 798 };
const EASE = [0.32, 0.72, 0, 1] as const;

const slide: Variants = {
  enter: (dir: number) => (dir ? { x: "100%", opacity: 1, zIndex: 2 } : { x: 0, opacity: 0, zIndex: 2 }),
  center: { x: 0, opacity: 1, zIndex: 2 },
  exit: (dir: number) => (dir ? { x: "-28%", opacity: 0.5, zIndex: 1 } : { x: 0, opacity: 0, zIndex: 1 }),
};

/**
 * The Wayfare checkout as a small live prototype: the three real screens, played
 * in order with a tap on each call to action. Screen content animates with the
 * canvas's own CSS; Motion handles the step changes and the tap. It pauses off
 * screen, can be paused or stepped by hand, and waits on step 1 with reduced motion.
 */
export function WayfarePrototype({ alt, caption }: { alt: string; caption: string }) {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(root, { amount: 0.5 });
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const [dir, setDir] = useState(1);
  const [tapAt, setTapAt] = useState<number | null>(null);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const paused = userPaused ?? !!reduce;
  const playing = !paused && inView;

  const go = useCallback((next: number, from: number) => {
    setDir(next === from + 1 ? 1 : 0);
    setStep(next);
    setRun((r) => r + 1);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const hold = HOLD[step];
    const show = setTimeout(() => setTapAt(run), hold);
    const press = setTimeout(() => {
      root.current?.querySelector(`[data-run="${run}"] .wf-cta`)?.classList.add("is-pressed");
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
        className={`${geist.variable} relative h-[calc(258px*844/390+2px)] w-full overflow-hidden rounded-lg border border-line bg-[#F5F8FC]`}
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
              className="wfp absolute inset-0 shadow-[-12px_0_32px_rgba(17,26,38,0.12)]"
              dangerouslySetInnerHTML={{ __html: SCREENS[step] }}
            />
          </AnimatePresence>
          <AnimatePresence>
            {playing && tapAt === run ? (
              <motion.span
                key={`tap-${run}`}
                className="pointer-events-none absolute z-10 block h-14 w-14 rounded-full border-2 border-white/90 bg-[rgba(17,26,38,0.22)]"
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
      <div className="mt-1 flex items-center gap-1">
        <button
          type="button"
          onClick={() => setUserPaused(!paused)}
          className="inline-flex min-h-tap items-center gap-2 rounded-pill pr-3 text-caption font-medium text-text-muted hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            {paused ? <path d="M4 2.5v9l7.5-4.5z" fill="currentColor" /> : <path d="M4 2.5h2v9H4zM8 2.5h2v9H8z" fill="currentColor" />}
          </svg>
          {paused ? "Play" : "Pause"}
        </button>
        <div className="ml-auto flex" role="group" aria-label="Prototype step">
          {STEPS.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-label={`Step ${i + 1}, ${name}`}
              aria-pressed={i === step}
              onClick={() => go(i, step)}
              className="group grid h-tap w-9 place-items-center rounded-pill focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent-text"
            >
              <span
                className={`block h-2 rounded-pill transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                  i === step ? "w-5 bg-text" : "w-2 bg-line-strong group-hover:bg-text-muted"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </figure>
  );
}
