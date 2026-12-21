"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Project } from "@/content/projects";

type Video = NonNullable<Project["video"]>;

/**
 * A screen recording of the real product, in a phone-shaped frame. It plays
 * muted and loops while it is on screen and pauses when it leaves, so nothing
 * runs in the background. With reduced motion it never autoplays; the poster
 * sits there until the visitor presses play. Controls are always available.
 */
export function CaseVideo({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.4 });

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (inView) void el.play().catch(() => {});
    else el.pause();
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
