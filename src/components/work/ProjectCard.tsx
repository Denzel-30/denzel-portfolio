"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import type { Project } from "@/content/projects";
import { ArrowUpRight } from "../Icons";

type Props = { project: Project; featured?: boolean; index: number };

/**
 * A project tile. On the way in, the image unmasks upward and the text follows.
 * On the way out (past the top), it lifts, blurs and vanishes.
 * Hover: the image zooms slowly and an ember "View case study" pill follows the cursor.
 */
export function ProjectCard({ project, featured = false, index }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // In: 0 → 0.35. Out: 0.7 → 1.
  const clip = useTransform(scrollYProgress, [0, 0.35], [100, 0], { clamp: true });
  const clipPath = useMotionTemplate`inset(${clip}% 0% 0% 0% round 16px)`;
  const opacity = useTransform(scrollYProgress, [0.08, 0.3, 0.72, 0.95], [0, 1, 1, 0]);
  const blurPx = useTransform(scrollYProgress, [0.08, 0.3, 0.72, 0.95], [10, 0, 0, 14]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;
  const y = useTransform(scrollYProgress, [0.08, 0.3, 0.72, 1], [60, 0, 0, -90]);
  const scale = useTransform(scrollYProgress, [0.7, 1], [1, 0.94]);
  const imgScale = useTransform(scrollYProgress, [0, 0.4], [1.25, 1]);

  // Cursor pill
  const px = useSpring(useMotionValue(0), { stiffness: 350, damping: 30, mass: 0.4 });
  const py = useSpring(useMotionValue(0), { stiffness: 350, damping: 30, mass: 0.4 });
  const [hover, setHover] = useState(false);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
  }

  const still = reduce ?? false;

  return (
    <motion.a
      ref={ref}
      href="#work"
      aria-label={`${project.title}: read the case study`}
      style={still ? undefined : { opacity, filter, y, scale }}
      className="group block rounded-lg border border-line bg-surface/60 p-3 backdrop-blur-sm transition-[box-shadow,border-color] duration-300 ease-smooth hover:border-line-strong hover:shadow-elevation"
    >
      <motion.div
        onPointerMove={onMove}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") { onMove(e); setHover(true); } }}
        onPointerLeave={() => setHover(false)}
        style={still ? undefined : { clipPath }}
        className={`relative overflow-hidden rounded-md bg-surface-raised ${featured ? "aspect-[4/3] md:aspect-[16/8]" : "aspect-[4/3]"}`}
      >
        <motion.div
          style={still ? undefined : { scale: imgScale }}
          className="absolute inset-0"
        >
          <div className="size-full transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.06]">
            {/* Placeholder until real project images arrive. */}
            <div className="grid size-full place-items-center bg-[radial-gradient(circle,rgba(255,255,255,0.07)_1px,transparent_1.5px)] bg-[length:14px_14px]">
              <span className="rounded-pill border border-line bg-bg/70 px-3 py-1 text-caption font-medium text-text-subtle">
                {project.title} image · {project.kind}
              </span>
            </div>
          </div>
        </motion.div>

        {!still && (
          <motion.span
            aria-hidden="true"
            style={{ x: px, y: py }}
            animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="pointer-events-none absolute top-0 left-0 z-10 -mt-5 -ml-[70px] inline-flex h-10 items-center gap-2 rounded-pill bg-[image:var(--gradient-ember)] px-4 text-label font-semibold text-on-ember shadow-glow-ember"
          >
            View case study <ArrowUpRight className="size-4" />
          </motion.span>
        )}
      </motion.div>

      <div className="px-3 pt-5 pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className={`m-0 font-medium ${featured ? "text-h3" : "text-h4"}`}>{project.title}</h3>
          <span className="font-serif text-[18px] leading-6 font-light text-text-muted italic">{project.year}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex min-h-7 items-center rounded-pill border border-line bg-surface px-3 text-caption font-medium text-text-muted">
            {project.kind}
          </span>
          {project.tags.map((t) => (
            <span key={t} className="inline-flex min-h-7 items-center rounded-pill border border-line bg-surface px-3 text-caption font-medium text-text-muted">
              {t}
            </span>
          ))}
          {project.concept && (
            <span className="inline-flex min-h-7 items-center rounded-pill border border-dashed border-line-strong px-3 text-caption font-medium text-text-muted">
              Concept project
            </span>
          )}
        </div>
        <dl className={`mt-5 grid gap-x-6 gap-y-3 text-body-sm ${featured ? "md:grid-cols-3" : ""}`}>
          {[
            ["Problem", project.problem],
            ["Role", project.role],
            ["Outcome", project.outcome],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-eyebrow font-semibold tracking-[0.06em] text-text-subtle uppercase">{k}</dt>
              <dd className="m-0 mt-1 text-text-muted">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-6 inline-flex min-h-tap items-center gap-2 text-label font-semibold text-text underline decoration-1 underline-offset-4 transition-colors group-hover:text-accent-text">
          Read the case study
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <span className="sr-only">Project {index + 1}</span>
    </motion.a>
  );
}
