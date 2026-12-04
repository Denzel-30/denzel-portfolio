"use client";

import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** Fades, unblurs and rises in as it enters; lifts, blurs and vanishes as it leaves the top. */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0.05, 0.25, 0.75, 0.95], [0, 1, 1, 0]);
  const blurPx = useTransform(scrollYProgress, [0.05, 0.25, 0.75, 0.95], [10, 0, 0, 12]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;
  const y = useTransform(scrollYProgress, [0.05, 0.25, 0.75, 1], [40, 0, 0, -60]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { opacity, filter, y }} className={className}>
      {children}
    </motion.div>
  );
}
