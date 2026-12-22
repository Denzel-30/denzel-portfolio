"use client";

import { useEffect, useRef } from "react";
import { onIdle } from "@/lib/idle";

/**
 * Faint light dots drifting slowly behind the page, with a little twinkle
 * and scroll parallax. Decorative. Reduced motion: still dots.
 */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    type Star = { x: number; y: number; r: number; a: number; tw: number; vx: number; vy: number; depth: number };
    let stars: Star[] = [];
    let w = 0, h = 0, raf = 0;

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 7000);
      stars = Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.3 + depth * 0.9,
          a: 0.12 + depth * 0.45,
          tw: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.06 * (0.4 + depth),
          vy: -(0.02 + Math.random() * 0.08) * (0.4 + depth),
          depth,
        };
      });
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      for (const s of stars) {
        if (!reduce) {
          s.x += s.vx; s.y += s.vy;
          if (s.y < -4) s.y = h + 4;
          if (s.x < -4) s.x = w + 4;
          if (s.x > w + 4) s.x = -4;
        }
        // Nearer dots move further with scroll.
        let y = (s.y - scroll * 0.06 * s.depth) % h;
        if (y < 0) y += h;
        const twinkle = reduce ? 1 : 0.65 + 0.35 * Math.sin(t / 900 + s.tw);
        ctx!.globalAlpha = s.a * twinkle;
        ctx!.fillStyle = s.depth > 0.92 ? "#ffb27a" : "#f3f1ee";
        ctx!.beginPath();
        ctx!.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;
    }

    function loop(t: number) {
      draw(t);
      raf = requestAnimationFrame(loop);
    }

    build();
    const onResize = () => { build(); if (reduce) draw(0); };
    window.addEventListener("resize", onResize);
    if (reduce) {
      draw(0);
      const onScroll = () => draw(0);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => { window.removeEventListener("resize", onResize); window.removeEventListener("scroll", onScroll); };
    }
    // Decorative: start drifting once the page is idle, not during load.
    draw(0);
    const cancel = onIdle(() => { raf = requestAnimationFrame(loop); });
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancel();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 size-full mix-blend-screen"
    />
  );
}
