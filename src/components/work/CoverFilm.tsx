"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Silent looping film laid over the case-study cover image, which stays as the
 * still for reduced motion and while the film loads. Rests while off screen.
 */
export function CoverFilm({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(video, { amount: 0.25 });

  useEffect(() => {
    if (inView) video.current?.play().catch(() => {}); // blocked (e.g. low power mode): the cover stays
    else video.current?.pause();
  }, [inView]);

  if (reduce) return null;
  return <video ref={video} src={src} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} className="absolute inset-0 size-full object-cover" />;
}
