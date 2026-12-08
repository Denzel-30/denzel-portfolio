"use client";

import { useReducedMotion } from "motion/react";

type Props = { src: string; poster: string; label: string };

/**
 * A short screen recording in a case study, phone-sized.
 * Plays silently on a loop; with reduced motion it waits on its poster
 * frame and shows controls, so the visitor chooses whether it moves.
 */
export function CaseVideo({ src, poster, label }: Props) {
  const reduce = useReducedMotion();
  return (
    <video
      key={reduce ? "still" : "auto"}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
      autoPlay={!reduce}
      controls={!!reduce}
      className="mx-auto block aspect-[390/844] w-full max-w-[320px] rounded-md border border-line bg-bg"
    />
  );
}
