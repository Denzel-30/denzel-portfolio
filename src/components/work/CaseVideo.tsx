"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Project } from "@/content/projects";

type Video = NonNullable<Project["video"]>;

/**
 * A screen recording of the real product, in a phone-shaped frame. It starts
 * muted the first time it comes into view and then loops for good, like the
 * coded prototypes beside it, so it is always running when the visitor scrolls
 * back to it. With reduced motion it never autoplays; the poster sits there
 * until the visitor presses play. Controls are always available, and pausing
 * with them sticks.
 */
export function CaseVideo({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.1 });

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !inView) return;
    void el.play().catch(() => {});
  }, [inView, reduce]);

  return (
    <figure className="m-0 mt-6">
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        aria-label={video.alt}
        controls
        muted
        loop
        playsInline
        preload="metadata"
        className="block w-full max-w-[320px] rounded-lg border border-line bg-surface-raised"
      />
      <figcaption className="mt-3 max-w-measure text-caption text-text-subtle">{video.caption}</figcaption>
    </figure>
  );
}
