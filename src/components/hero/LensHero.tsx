"use client";

import { useEffect, useRef } from "react";

type Props = { base: React.ReactNode; magnified: React.ReactNode };

const ZOOM = 1.45;
// The lens hides once the hero has scrolled this far away (0..1).
const LIMIT = 0.25;

/**
 * The ember lens: wherever the pointer is in the hero, a circle shows a
 * magnified, ember-tinted copy of the hero underneath it.
 * Mouse: on while hovering, following the cursor. Touch: shows while a finger is down.
 * Reduced motion: no lens.
 */
export function LensHero({ base, magnified }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const s = { x: 0, y: 0, tx: 0, ty: 0, r: 0, tr: 0 };
    let raf = 0;
    let running = false;
    const radius = () => (window.innerWidth < 768 ? 90 : 140);

    function frame() {
      s.x += (s.tx - s.x) * 0.16;
      s.y += (s.ty - s.y) * 0.16;
      s.r += (s.tr - s.r) * 0.14;
      el!.style.setProperty("--lx", `${s.x}px`);
      el!.style.setProperty("--ly", `${s.y}px`);
      el!.style.setProperty("--lr", `${s.r}px`);
      const settled =
        Math.abs(s.tx - s.x) < 0.1 && Math.abs(s.ty - s.y) < 0.1 && Math.abs(s.tr - s.r) < 0.1;
      if (settled) { running = false; return; }
      raf = requestAnimationFrame(frame);
    }
    function kick() {
      if (!running) { running = true; raf = requestAnimationFrame(frame); }
    }
    function place(e: PointerEvent, snap: boolean) {
      const rect = el!.getBoundingClientRect();
      s.tx = e.clientX - rect.left;
      s.ty = e.clientY - rect.top;
      if (snap) { s.x = s.tx; s.y = s.ty; }
    }

    function onEnter(e: PointerEvent) {
      if (e.pointerType !== "mouse" || overControl(e.target)) return;
      place(e, s.r < 1);
      s.tr = radius();
      kick();
    }
    let vanish = 0;
    // Last known mouse position, so the lens can come back when you scroll
    // up to the hero without moving the mouse (wheel scrolling fires no pointer events).
    let mouse: { x: number; y: number } | null = null;
    function trackMouse(e: PointerEvent) {
      if (e.pointerType === "mouse") mouse = { x: e.clientX, y: e.clientY };
    }
    function wake() {
      if (!mouse || s.tr > 0 || vanish > LIMIT) return;
      const rect = el!.getBoundingClientRect();
      if (mouse.x < rect.left || mouse.x > rect.right || mouse.y < rect.top || mouse.y > rect.bottom) return;
      if (overControl(document.elementFromPoint(mouse.x, mouse.y))) return;
      s.tx = s.x = mouse.x - rect.left;
      s.ty = s.y = mouse.y - rect.top;
      s.tr = radius();
      kick();
    }
    // No lens over buttons and links: they should read as plain, clickable controls.
    const overControl = (t: EventTarget | null) => t instanceof Element && !!t.closest("a, button, [data-no-lens]");
    function onMove(e: PointerEvent) {
      if (e.pointerType === "mouse" && overControl(e.target)) {
        if (s.tr > 0) { place(e, false); s.tr = 0; kick(); }
        return;
      }
      if (e.pointerType !== "mouse" && s.tr === 0) return;
      // Mouse: the lens is on whenever the cursor is over the hero (also when
      // the page loaded under the cursor, or after scrolling back up).
      if (e.pointerType === "mouse" && s.tr === 0 && vanish <= LIMIT) {
        place(e, true);
        s.tr = radius();
      } else {
        place(e, false);
      }
      kick();
    }
    function onLeave() { s.tr = 0; kick(); }
    function onDown(e: PointerEvent) {
      if (e.pointerType === "mouse") return;
      place(e, true);
      s.tr = radius();
      kick();
    }
    function onUp(e: PointerEvent) {
      if (e.pointerType === "mouse") return;
      s.tr = 0;
      kick();
    }

    // Scroll-out progress for the vanish effect (0 at top, 1 once scrolled past).
    function onScroll() {
      const r = el!.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, -r.top / (r.height * 0.7)));
      vanish = v;
      el!.style.setProperty("--vanish", v.toFixed(3));
      if (v > LIMIT && s.tr > 0) { s.tr = 0; kick(); }
      else wake();
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", trackMouse, { passive: true });
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", trackMouse);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden [--lr:0px] [--lx:50%] [--ly:50%]"
    >
      {base}

      {/* Magnified, tinted copy, clipped to the lens circle. */}
      <div
        aria-hidden="true"
        inert
        className="pointer-events-none absolute inset-0 z-20 bg-bg [clip-path:circle(var(--lr)_at_var(--lx)_var(--ly))]"
      >
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${ZOOM})`,
            transformOrigin: "var(--lx) var(--ly)",
            // Ember tint: warm duotone that keeps the marble's detail.
            filter: "sepia(1) saturate(3.2) hue-rotate(-38deg) brightness(0.98) contrast(1.1)",
          }}
        >
          {magnified}
        </div>
      </div>

      {/* Hairline ring around the lens. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-30 rounded-full border border-ember-peach/50 shadow-[0_0_40px_rgba(255,106,26,0.25)]"
        style={{
          width: "calc(var(--lr) * 2)",
          height: "calc(var(--lr) * 2)",
          transform: "translate(calc(var(--lx) - var(--lr)), calc(var(--ly) - var(--lr)))",
        }}
      />
    </section>
  );
}
