"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Silent looping film laid over a project's cover image, which stays as the
 * still for reduced motion and while the film loads. Plays only while `on` and
 * on screen; nothing downloads before that (a hidden video is never in view).
 * Played from a blob: Safari needs byte ranges, which Cloudflare's static
 * assets don't serve.
 */
export function CoverFilm({ src, on = true, className = "" }: { src: string; on?: boolean; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [url, setUrl] = useState<string>();
  const play = useInView(video, { amount: 0.25 }) && on;

  useEffect(() => {
    if (!play || url) return;
    const ctl = new AbortController();
    fetch(src, { signal: ctl.signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((b) => { if (!ctl.signal.aborted) setUrl(URL.createObjectURL(b)); })
      .catch(() => {}); // scrolled away or offline: the cover stays
    return () => ctl.abort();
  }, [play, url, src]);

  // Closing the card or its case study starts the film over; scrolling away only pauses it.
  useEffect(() => { if (on && video.current) video.current.currentTime = 0; }, [on]);

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  useEffect(() => {
    const v = video.current;
    if (!v || !url) return;
    v.muted = true; // hydration skips the `muted` prop, and browsers only autoplay muted video
    if (play) v.play().catch(() => {}); // blocked (e.g. low power mode): the cover stays
    else v.pause();
  }, [play, url]);

  return (
    <video
      ref={video} src={url} muted loop playsInline aria-hidden="true" tabIndex={-1}
      onPlaying={() => setStarted(true)}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:hidden ${started && on ? "opacity-100" : "opacity-0"} ${className}`}
    />
  );
}
