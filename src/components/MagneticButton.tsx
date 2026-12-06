"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import { ArrowUpRight } from "./Icons";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  /** Open in a new tab (external links, files). */
  external?: boolean;
};

const spring = { stiffness: 220, damping: 18, mass: 0.5 };

/** Button that leans toward the cursor and slides its arrow out and back in on hover. */
export function MagneticButton({ href, children, variant = "primary", external = false }: Props) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  function onMove(e: PointerEvent<HTMLAnchorElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const base =
    "group relative inline-flex min-h-tap items-center gap-3 rounded-sm py-3 pl-[22px] pr-[18px] text-label font-semibold transition-[box-shadow,background-color] duration-300 ease-smooth";
  const styles =
    variant === "primary"
      ? "bg-[image:var(--gradient-ember)] text-on-ember shadow-glow-ember hover:shadow-[0_12px_40px_rgba(255,106,26,0.55)]"
      : "border border-line-strong text-text backdrop-blur-sm hover:bg-surface-raised";

  return (
    <motion.a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x, y }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      className={`${base} ${styles}`}
    >
      <span>{children}</span>
      <span className="flex items-center border-l border-current/35 pl-3">
        <span className="relative block size-4 overflow-hidden">
          <ArrowUpRight className="absolute inset-0 size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-4 group-hover:-translate-y-4 motion-reduce:transition-none" />
          <ArrowUpRight className="absolute inset-0 size-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:transition-none" />
        </span>
      </span>
    </motion.a>
  );
}
