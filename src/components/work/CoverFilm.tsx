"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Silent looping film laid over a project's cover image, which stays as the
 * still for reduced motion and while the film loads. Plays only while `on` and
 * on screen; nothing downloads before that (`preload="none"`, and a hidden
 * video is never in view).
 */
export function CoverFilm({ src, on = true, className = "" }: { src: string; on?: boolean; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const play = useInView(video, { amount: 0.25 }) && on;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true; // hydration skips the `muted` prop, and browsers only autoplay muted video
    if (play) v.play().catch(() => {}); // blocked (e.g. low power mode): the cover stays
    else v.pause();
  }, [play]);

  return (
    <video
      ref={video} src={src} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
      onPlaying={() => setStarted(true)}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:hidden ${started && on ? "opacity-100" : "opacity-0"} ${className}`}
    />
  );
}
