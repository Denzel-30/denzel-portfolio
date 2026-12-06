"use client";

import { useEffect, useRef } from "react";

/**
 * As the hero scrolls away, the bust breaks into dust: a dotted copy of the
 * photo takes over, then its particles drift up and away and fade.
 * It sits exactly over the photo (`target`). Nothing is drawn at the top of
 * the page, so it costs nothing until you scroll. Reduced motion: off.
 */
export function BustDissolve({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const section = canvas.closest("section");
    const img = canvas.parentElement?.querySelector("img");
    if (!section || !img) return;

    type P = { x: number; y: number; c: string; r: number; t: number; dx: number; dy: number };
    let parts: P[] = [];
    let w = 0, h = 0;
    let source: HTMLImageElement | null = null;
    let raf = 0;
    let last = -1;
    let dirty = true;
    // Fewer, bigger dots on phones and touch screens: same look, far less work per frame.
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    function layout() {
      // Match the photo's box exactly.
      const host = canvas!.parentElement!.getBoundingClientRect();
      const r = img!.getBoundingClientRect();
      w = r.width; h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      Object.assign(canvas!.style, {
        left: `${r.left - host.left}px`,
        top: `${r.top - host.top}px`,
        width: `${w}px`,
        height: `${h}px`,
      });
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Sampling the photo is the costly part: wait until the visitor scrolls.
      dirty = true;
      last = -1;
      schedule();
    }

    function sample() {
      if (!source || !w) return;
      dirty = false;
      const step = coarse || w < 600 ? 7 : 5;
      const cols = Math.floor(w / step), rows = Math.floor(h / step);
      const off = document.createElement("canvas");
      off.width = cols; off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true })!;
      octx.drawImage(source, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;
      parts = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const lum = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255;
          if (lum < 0.18) continue;
          const nx = x / cols, ny = y / rows;
          // Dissolves from the top down, with some noise.
          const t = Math.min(0.85, ny * 0.55 + Math.random() * 0.3);
          const angle = -Math.PI / 2 + (Math.random() - 0.35) * 1.6;
          const dist = (0.25 + Math.random() * 0.75) * h * 0.55;
          parts.push({
            x: nx * w, y: ny * h,
            c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
            r: 0.8 + lum * (step * 0.42),
            t,
            dx: Math.cos(angle) * dist,
            dy: Math.sin(angle) * dist,
          });
        }
      }
    }

    function progress() {
      const rect = section!.getBoundingClientRect();
      return Math.min(1, Math.max(0, -rect.top / (rect.height * 0.95)));
    }

    function draw() {
      raf = 0;
      const p = progress();
      if (Math.abs(p - last) < 0.001) return;
      if (p > 0 && dirty) sample();
      last = p;
      ctx!.clearRect(0, 0, w, h);
      // The photo fades as the dots take over.
      img!.style.setProperty("--fade", String(Math.max(0, 1 - p * 4)));
      if (p <= 0) return;
      const show = Math.min(1, p * 8);
      for (const q of parts) {
        const k = Math.max(0, (p - q.t * 0.6) / (1 - q.t * 0.6));
        const e = k * k * (3 - 2 * k);
        const a = show * (1 - e) ;
        if (a <= 0.01) continue;
        ctx!.globalAlpha = a;
        ctx!.fillStyle = q.c;
        ctx!.fillRect(q.x + q.dx * e, q.y + q.dy * e, q.r, q.r);
      }
      ctx!.globalAlpha = 1;
    }
    function schedule() { if (!raf) raf = requestAnimationFrame(draw); }

    const pic = new Image();
    pic.decoding = "async";
    pic.src = src;
    pic.onload = () => { source = pic; layout(); };

    const ro = new ResizeObserver(() => layout());
    ro.observe(img);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, [src]);

  return <canvas ref={ref} aria-hidden="true" className="bust-mask pointer-events-none absolute top-0 left-0 size-0 [--base:0.4] opacity-(--base) lg:[--base:0.95]" />;
}
