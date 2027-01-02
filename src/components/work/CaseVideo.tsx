"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Video } from "@/content/projects";

/**
 * A vertical video with sound, played by the visitor with the browser's own
 * controls. Fetched once it is on screen and played from a blob, because Safari
 * needs byte ranges, which Cloudflare's static assets don't serve.
 */
export function CaseVideo({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [url, setUrl] = useState<string>();
  const seen = useInView(ref, { once: true });

  useEffect(() => {
    if (!seen) return;
    const ctl = new AbortController();
    let blob: string | undefined;
    fetch(video.src, { signal: ctl.signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((b) => { if (!ctl.signal.aborted) setUrl((blob = URL.createObjectURL(b))); })
      .catch(() => {}); // closed or offline: the poster stays
    return () => { ctl.abort(); if (blob) URL.revokeObjectURL(blob); };
  }, [seen, video.src]);

  return (
    <figure className="m-0 mt-6">
      <video
        ref={ref} src={url} poster={video.poster} width={video.w} height={video.h} controls playsInline aria-label={video.alt}
        className="block h-auto w-full max-w-[360px] rounded-md border border-line bg-bg"
      />
      <figcaption className="mt-3 max-w-measure text-caption text-text-subtle">{video.caption}</figcaption>
    </figure>
  );
}
