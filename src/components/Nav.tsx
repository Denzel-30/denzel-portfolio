"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from "motion/react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

/** Sections the phone island tracks and lists, in page order. */
const sections = [
  { id: "work", label: "Work", sub: "Selected projects" },
  { id: "process", label: "Process", sub: "How I design" },
  { id: "adapt", label: "Adapt", sub: "How I adapt" },
  { id: "ai", label: "AI", sub: "How I use AI" },
  { id: "about", label: "About", sub: "Experience" },
];

/**
 * Desktop: floating top nav that turns to frosted glass once the page scrolls.
 * Phones: the Island, a glass pill at the bottom (see MobileIsland).
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 hidden px-8 pt-4 md:block [@media(max-height:500px)]:pt-2">
        <nav
          aria-label="Main"
          className={`relative mx-auto flex max-w-page items-center justify-between gap-6 rounded-md border py-2 pr-2 pl-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-smooth [@media(max-height:500px)]:py-1 ${
            scrolled
              ? "border-line bg-surface/70 shadow-elevation backdrop-blur-xl backdrop-saturate-150"
              : "border-transparent bg-transparent"
          }`}
        >
          <a
            href="#top"
            className="inline-flex min-h-tap items-center rounded-sm px-3 text-[18px] leading-none font-semibold tracking-[-0.02em] text-text"
          >
            denzel<em className="font-serif font-light">.</em>
          </a>
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative inline-flex min-h-tap items-center rounded-sm px-3 text-label font-medium text-text-muted transition-colors duration-300 hover:text-text"
                >
                  {l.label}
                  <span className="absolute inset-x-3 bottom-2.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <MotionConfig reducedMotion="user">
        <MobileIsland />
      </MotionConfig>
    </>
  );
}

/** Which section crosses the middle of the screen: "top", a section id, or "contact". */
function useActiveSection() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const ids = ["top", ...sections.map((s) => s.id), "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

// iOS sheet motion: a spring in the same family as SwiftUI's default
// sheet (`.spring(response: 0.55, dampingFraction: 0.82)`). Smooth climb,
// no overshoot. Framer's spring reverses from the current position on
// exit, so close feels symmetric.
const SHEET_SPRING = { type: "spring" as const, stiffness: 180, damping: 26, mass: 1 };
// Scrim is a plain fade — the spring is only for the sheet's translateY.
const SCRIM_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Phone nav. A small glass pill sits at the bottom, showing the section you're
 * in and how far down the page you are. Tapping it opens a sheet that slides
 * up from below the viewport, iOS-Safari style: the sheet is a separate
 * full-size layer (not a resized pill), rendered off-screen below and animated
 * in with a pure translateY. The pill stays mounted underneath; the sheet
 * covers it visually during open and reveals it on close. No container tween,
 * no content fade — so nothing visibly resizes or distorts.
 */
function MobileIsland() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const pill = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  const label =
    active === "top" ? "Menu" : active === "contact" ? "Contact" : sections.find((s) => s.id === active)?.label ?? "Menu";

  const close = (refocus = false) => {
    setOpen(false);
    if (refocus) requestAnimationFrame(() => pill.current?.focus());
  };

  // Escape closes and returns focus to the pill; Tab is trapped. Move focus into the sheet when it opens (announces it to a
  // screen reader, and keyboard focus isn't lost when the pill goes inert).
  // Focus the dialog itself, not the first link: avoids a visible focus ring
  // blowing up around "Work" on every tap open; real Tab-key users inside the
  // sheet still get normal rings. Resize past the desktop breakpoint closes
  // too, so state doesn't leak when rotating.
  useEffect(() => {
    if (!open) return;
    sheet.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); requestAnimationFrame(() => pill.current?.focus()); return; }
      // Keep Tab inside the sheet (it is aria-modal), wrapping at both ends.
      const el = sheet.current;
      if (e.key !== "Tab" || !el) return;
      const items = Array.from(el.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1], at = document.activeElement;
      if (e.shiftKey ? at === first || at === el || !el.contains(at) : at === last || !el.contains(at)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      {/* Scrim: fades in behind the sheet, catches outside taps. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="scrim"
            aria-hidden="true"
            onClick={() => close()}
            className="fixed inset-0 z-[60] bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: SCRIM_EASE }}
          />
        )}
      </AnimatePresence>

      {/* Pill: always mounted at the bottom. When open, the sheet covers it
          and it goes inert (no pointer events, aria-hidden, not tabbable). */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[61] flex justify-center px-3 pb-[max(14px,env(safe-area-inset-bottom))]"
        aria-hidden={open || undefined}
      >
        <div
          style={{ borderRadius: 28 }}
          className={`island pointer-events-auto relative flex flex-col overflow-hidden border border-line bg-[#141317]/95 backdrop-blur-xl backdrop-saturate-150 ${open ? "pointer-events-none" : ""}`}
        >
          <button
            ref={pill}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="island-sheet"
            aria-label={`Open sections. Now in: ${label}`}
            tabIndex={open ? -1 : 0}
            className="flex h-[52px] items-center gap-3 pr-1.5 pl-5 text-text"
          >
            <span aria-hidden="true" className="island-dot" />
            <span className="relative block h-5 min-w-[76px] overflow-hidden text-left text-label font-medium tracking-[-0.01em]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={label}
                  className="block"
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  {label}
                </motion.span>
              </AnimatePresence>
            </span>
            <span aria-hidden="true" className="inline-flex size-10 items-center justify-center rounded-full bg-white/[0.07]">
              <span className="relative block h-2.5 w-4">
                <span className="absolute inset-x-0 top-0 h-[1.5px] rounded-full bg-current" />
                <span className="absolute right-0 bottom-0 h-[1.5px] w-2.5 rounded-full bg-current" />
              </span>
            </span>
          </button>

          {/* Scroll progress rides the bottom of the pill. Kept rendered always
              — it sits behind the sheet while open, so there's no state to
              toggle and nothing jumps when closing. */}
          <span aria-hidden="true" className="absolute inset-x-5 bottom-0 h-px">
            <motion.span
              className="block h-full origin-left bg-[image:var(--gradient-ember)]"
              style={{ scaleX: progress }}
            />
          </span>
        </div>
      </div>

      {/* Sheet: separate full-size layer that slides up from below the viewport
          as one solid piece. Pure translateY on the wrapper — content inside
          doesn't tween, so text and icons never distort. Apple's spring curve. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet-wrap"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-[62] flex justify-center px-3 pb-[max(14px,env(safe-area-inset-bottom))]"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={SHEET_SPRING}
          >
            <div
              ref={sheet}
              id="island-sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Sections"
              tabIndex={-1}
              style={{ borderRadius: 28 }}
              className="pointer-events-auto relative w-full max-w-[440px] overflow-hidden border border-line bg-[#141317]/95 p-2 pt-12 shadow-elevation outline-none backdrop-blur-xl backdrop-saturate-150"
            >
              {/* Top row: section-name eyebrow, floating close. */}
              <span className="absolute top-[18px] left-5 text-eyebrow font-semibold tracking-[0.06em] text-text-subtle uppercase">
                Sections
              </span>
              <button
                type="button"
                onClick={() => close(true)}
                aria-label="Close sections"
                className="absolute top-3 right-3 z-10 inline-flex size-9 items-center justify-center rounded-full text-text-muted transition-colors hover:text-text"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
                </svg>
              </button>

              <nav aria-label="Sections">
                <ul className="m-0 list-none p-0">
                  {sections.map((s, i) => {
                    const on = active === s.id;
                    return (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          onClick={() => close()}
                          aria-current={on ? "location" : undefined}
                          className={`group flex min-h-[56px] items-center gap-4 rounded-[18px] px-4 no-underline transition-colors ${
                            on ? "bg-white/[0.06]" : "hover:bg-white/[0.04]"
                          }`}
                        >
                          <span className="w-5 text-caption text-text-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                          <span className="flex flex-1 flex-col">
                            <span className={`text-[22px] leading-[28px] font-medium tracking-[-0.03em] ${on ? "text-text" : "text-text-muted"}`}>
                              {on ? <em className="font-serif font-light">{s.label}</em> : s.label}
                            </span>
                            <span className="text-caption text-text-subtle">{s.sub}</span>
                          </span>
                          {on && <span aria-hidden="true" className="island-dot" />}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <a
                href="#contact"
                onClick={() => close()}
                className="group mt-1 flex min-h-[56px] items-center gap-4 rounded-[18px] px-4 no-underline transition-colors hover:bg-white/[0.04]"
              >
                <span className="w-5 text-caption text-text-subtle tabular-nums">{String(sections.length + 1).padStart(2, "0")}</span>
                <span className="flex flex-1 flex-col">
                  <span className="text-[22px] leading-[28px] font-medium tracking-[-0.03em] text-text-muted">Contact</span>
                  <span className="text-caption text-text-subtle">Let&rsquo;s talk</span>
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[image:var(--gradient-ember)] text-on-ember transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
                >
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
