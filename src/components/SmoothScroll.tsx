"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { snapPoints } from "@/lib/snap";

declare global {
  interface Window { __lenis?: Lenis }
}

/** How close (as a share of the viewport height) a section edge must be to pull you onto it. */
const PULL = 0.3;
/** How long the page must be still before settling. */
const IDLE_MS = 90;

/**
 * Buttery smooth wheel scrolling, plus gentle section settling: when you stop
 * scrolling near the start of a section, the page glides onto it, so you
 * never rest halfway between two sections. Pinned sequences (Works, How I
 * design) register their steps, so they always rest on a whole step. Inside a tall section you can
 * rest anywhere. Off when the visitor prefers reduced motion.
 */
/** Height kept clear for the floating nav when settling. */
const NAV = 88;

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    // Settling is for mouse and trackpad. On touch screens the browser's own
    // momentum scrolling is left alone: correcting it mid-flick feels jumpy.
    const touchOnly = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    let lastTouch = 0;
    let lastWheel = 0;
    const onTouch = () => { lastTouch = performance.now(); };
    const onWheel = () => { lastWheel = performance.now(); settling = false; };
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });

    let idle = 0;
    let settling = false;
    let dir = 1;

    function points() {
      const y0 = window.scrollY;
      const pts = new Set<number>([0]);
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("main section[id]").forEach((s) => {
        // "How I adapt" reveals its rows one by one as they cross the middle of
        // the screen, so it must scroll freely: settling onto a fixed point
        // lands you mid-sequence and lights a row other than the first.
        if (s.id === "adapt") return;
        const r = s.getBoundingClientRect();
        const top = r.top + y0;
        // Pinned sections rest on their top edge (their pin points do the rest).
        if (s.parentElement?.classList.contains("pin-spacer") || s.querySelector(".pin-spacer")) {
          pts.add(Math.round(top));
          return;
        }
        // Others rest with their content centred in the space below the nav,
        // ignoring the section's padding, or just under the nav when it is taller.
        const cs = getComputedStyle(s);
        const cTop = top + parseFloat(cs.paddingTop);
        const cH = r.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        const room = vh - NAV;
        const at = cH <= room - 32 ? cTop - NAV - (room - cH) / 2 : cTop - NAV - 16;
        pts.add(Math.round(Math.min(Math.max(at, 0), lenis.limit)));
      });
      for (const t of ScrollTrigger.getAll()) {
        if (t.vars.pin) { pts.add(Math.round(t.start)); pts.add(Math.round(t.end)); }
      }
      for (const p of snapPoints()) pts.add(Math.round(p));
      return [...pts].filter((p) => p <= lenis.limit + 1);
    }

    function settle() {
      if (lenis.isStopped || settling || touchOnly) return;
      const now = performance.now();
      if (now - lastTouch < 2000) return; // a finger is (or just was) driving the scroll
      // Trackpads keep sending small momentum events: wait until they stop.
      if (now - lastWheel < 250) { idle = window.setTimeout(() => { idle = 0; settle(); }, 120); return; }
      const y = window.scrollY;
      const vh = window.innerHeight;
      const pts = points().sort((a, b) => a - b);
      const below = pts.filter((p) => p <= y + 1);
      const a = below.length ? below[below.length - 1] : 0;
      const b = pts.find((p) => p > y + 1);
      let best: number | null = null;
      if (b !== undefined && Math.abs(y - a) > 1 && b - a <= vh * 1.2) {
        // Straddling two section edges about a screen apart: always settle,
        // moving on in the direction you were scrolling.
        const gap = b - a;
        // Arrived by a nav link or the keyboard (no wheel lately): rest on the
        // nearest edge, so a link never carries you past the section you picked.
        const byWheel = now - lastWheel < 1500;
        if (!byWheel) best = y - a <= b - y ? a : b;
        // One mouse-wheel notch (~100px, less after Lenis smoothing) must be enough to move on.
        else { const go = Math.min(gap * 0.12, 40); best = dir > 0 ? (y - a > go ? b : a) : (b - y > go ? a : b); }
      } else {
        // Inside a tall section: only settle when you stop close to an edge.
        // Never pull back against the wheel: past a pin's end (How I design into
        // How I adapt, which has no point) that trapped you on the last step.
        const byWheel = now - lastWheel < 1500;
        for (const p of pts) {
          if (byWheel && Math.sign(p - y) === -dir) continue;
          const d = Math.abs(p - y);
          if (d > 2 && d < vh * PULL && (best === null || d < Math.abs(best - y))) best = p;
        }
      }
      if (best === null || Math.abs(best - y) <= 2) return;
      settling = true;
      lenis.scrollTo(best, {
        duration: 0.9,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        onComplete: () => { settling = false; },
      });
      // Safety: never stay locked if the glide is interrupted.
      window.setTimeout(() => { settling = false; }, 1200);
    }

    lenis.on("scroll", () => {
      if (!settling && lenis.direction) dir = lenis.direction;
      if (settling) return;
      // Settle as soon as the glide has almost stopped, without waiting for its long tail.
      if (Math.abs(lenis.velocity) >= 1.5) { window.clearTimeout(idle); idle = 0; return; }
      if (!idle) idle = window.setTimeout(() => { idle = 0; settle(); }, IDLE_MS);
    });

    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(idle);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("wheel", onWheel);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);
  return null;
}
