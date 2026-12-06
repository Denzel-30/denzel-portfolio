"use client";

import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useSyncExternalStore } from "react";

const coarse = () => window.matchMedia("(pointer: coarse)").matches;
const noop = () => () => {};

/**
 * Fades, unblurs and rises in as it enters; lifts, blurs and vanishes only once
 * it is actually leaving past the top (its bottom edge has gone under the nav),
 * so it stays sharp wherever the scroll settles.
 */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Blur is costly to repaint every frame on phones: there it only fades and rises.
  const lite = useSyncExternalStore(noop, coarse, () => false);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 92%"] });
  const { scrollYProgress: exit } = useScroll({ target: ref, offset: ["end 88px", "end start"] });
  const inOpacity = useTransform(enter, [0.1, 1], [0, 1]);
  const outOpacity = useTransform(exit, [0, 1], [1, 0]);
  const opacity = useTransform(() => inOpacity.get() * outOpacity.get());
  const inBlur = useTransform(enter, [0.1, 1], [10, 0]);
  const outBlur = useTransform(exit, [0, 1], [0, 12]);
  const filter = useMotionTemplate`blur(${useTransform(() => inBlur.get() + outBlur.get())}px)`;
  const inY = useTransform(enter, [0.1, 1], [40, 0]);
  const outY = useTransform(exit, [0, 1], [0, -60]);
  const y = useTransform(() => inY.get() + outY.get());
  return (
    <motion.div ref={ref} style={reduce ? undefined : lite ? { opacity, y } : { opacity, filter, y }} className={className}>
      {children}
    </motion.div>
  );
}
