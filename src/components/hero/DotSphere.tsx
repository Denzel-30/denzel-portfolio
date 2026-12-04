"use client";

import { useEffect, useRef } from "react";

/**
 * A halftone sphere drawn from fine dots. An ember "lens" follows the pointer:
 * dots inside it swell, bend outward and pick up the ember gradient.
 * With no pointer (phones, idle) the lens drifts slowly on its own.
 * Reduced motion: one still frame.
 */
export function DotSphere({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1;
    let dots: { x: number; y: number; nx: number; ny: number; nz: number }[] = [];
    let gapR = 1;
    // Light direction (smoothed). Follows the pointer; drifts when idle.
    const light = { x: -0.55, y: -0.6, tx: -0.55, ty: -0.6 };
    let cx = 0, cy = 0, R = 0, lensR = 0;
    const lens = { x: 0, y: 0, tx: 0, ty: 0, s: 1, ts: 1 };
    let lastPointer = -1e9;
    let lastNear = -1e9;
    let raf = 0;
    let visible = true;
    const t0 = performance.now();

    function build() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width; h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2; cy = h / 2;
      R = Math.min(w, h) * 0.46;
      lensR = R * 0.42;
      const gap = Math.max(7, Math.round(R / 34));
      gapR = gap;
      dots = [];
      for (let y = cy - R; y <= cy + R; y += gap) {
        for (let x = cx - R; x <= cx + R; x += gap) {
          const nx = (x - cx) / R, ny = (y - cy) / R;
          const d2 = nx * nx + ny * ny;
          if (d2 > 1) continue;
          dots.push({ x, y, nx, ny, nz: Math.sqrt(1 - d2) });
        }
      }
      if (!lens.x) { lens.x = lens.tx = cx + R * 0.25; lens.y = lens.ty = cy - R * 0.1; }
    }

    function draw(now: number) {
      const t = (now - t0) / 1000;
      // Idle drift along a slow figure-eight when there is no pointer.
      if (now - lastNear > 2500) {
        lens.tx = cx + Math.sin(t * 0.35) * R * 0.45;
        lens.ty = cy + Math.sin(t * 0.7) * R * 0.3;
      }
      if (now - lastPointer > 2500) {
        light.tx = Math.cos(t * 0.25) * 0.7;
        light.ty = -0.45 + Math.sin(t * 0.25) * 0.25;
      }
      light.x += (light.tx - light.x) * 0.04;
      light.y += (light.ty - light.y) * 0.04;
      const lz = 0.62;
      // Soft spring toward the target.
      lens.x += (lens.tx - lens.x) * 0.08;
      lens.y += (lens.ty - lens.y) * 0.08;
      lens.s += (lens.ts - lens.s) * 0.06;
      const LR = lensR * lens.s;

      ctx!.clearRect(0, 0, w, h);
      for (const d of dots) {
        const lit = Math.max(0, d.nx * light.x + d.ny * light.y + d.nz * lz);
        const rim = Math.pow(1 - d.nz, 3) * 0.55;
        const baseR = 0.35 + lit * gapR * 0.3;
        const baseA = Math.min(1, 0.1 + lit * 0.9 + rim);
        const dx = d.x - lens.x, dy = d.y - lens.y;
        const dist = Math.hypot(dx, dy);
        let x = d.x, y = d.y, r = baseR, inside = 0;
        if (dist < LR) {
          inside = 1 - dist / LR;
          const k = inside * inside * (3 - 2 * inside); // smoothstep
          const push = 1 + k * 0.35; // fisheye: bend outward
          x = lens.x + dx * push;
          y = lens.y + dy * push;
          r = baseR * (1 + k * 1.6) + k * 0.6;
          const mix = Math.min(1, (x - (lens.x - LR)) / (2 * LR));
          const g = Math.round(106 - 45 * mix), b = Math.round(26 + 101 * mix);
          ctx!.fillStyle = `rgba(255,${g},${b},${Math.min(1, baseA + k)})`;
        } else {
          ctx!.fillStyle = `rgba(243,241,238,${baseA * 0.85})`;
        }
        ctx!.beginPath();
        ctx!.arc(x, y, r, 0, Math.PI * 2);
        ctx!.fill();
      }
      // Hairline ring around the lens.
      ctx!.beginPath();
      ctx!.arc(lens.x, lens.y, LR, 0, Math.PI * 2);
      ctx!.strokeStyle = "rgba(255,178,122,0.35)";
      ctx!.lineWidth = 1;
      ctx!.stroke();
    }

    function loop(now: number) {
      draw(now);
      if (visible) raf = requestAnimationFrame(loop);
    }

    function onPointer(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const near = x > -80 && y > -80 && x < w + 80 && y < h + 80;
      if (near) { lens.tx = x; lens.ty = y; lastNear = performance.now(); }
      // Light comes from the pointer's side of the sphere.
      const lx = (e.clientX - (rect.left + cx)) / (window.innerWidth * 0.5);
      const ly = (e.clientY - (rect.top + cy)) / (window.innerHeight * 0.5);
      light.tx = Math.max(-0.9, Math.min(0.9, lx));
      light.ty = Math.max(-0.9, Math.min(0.9, ly));
      lastPointer = performance.now();
    }
    function onDown() { lens.ts = 1.15; }
    function onUp() { lens.ts = 1; }

    build();
    const ro = new ResizeObserver(() => { build(); if (reduce) draw(performance.now()); });
    ro.observe(canvas);

    if (reduce) {
      draw(performance.now());
      return () => ro.disconnect();
    }

    lens.s = 0; // lens grows in on first frame
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
