"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useSpring } from "motion/react";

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

/**
 * Phone nav. A small glass pill sits at the bottom, showing the section you're
 * in and how far down the page you are. Tapping it grows the pill into a sheet
 * with every section and a Contact button.
 */
function MobileIsland() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const pill = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  const reducedMotion = useReducedMotion();

  const label =
    active === "top" ? "Menu" : active === "contact" ? "Contact" : sections.find((s) => s.id === active)?.label ?? "Menu";

  // Escape closes; focus the first section when the sheet opens. Resize past
  // the desktop breakpoint closes too, so the state doesn't leak when rotating.
  useEffect(() => {
    if (!open) return;
    sheet.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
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

  const close = (refocus = false) => {
    setOpen(false);
    if (refocus) requestAnimationFrame(() => pill.current?.focus());
  };

  // One spring drives every size / rotate so the box feels like a single piece.
  const ease = { type: "spring", bounce: 0.1, duration: 0.45 } as const;
  const sheetFade = reducedMotion
    ? { duration: 0 }
    : ({ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const });

  return (
    <div className="md:hidden">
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
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[61] flex justify-center px-3 pb-[max(14px,env(safe-area-inset-bottom))]">
        <motion.div
          layout
          transition={ease}
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          style={{ borderRadius: 28 }}
          className={`island pointer-events-auto relative flex flex-col overflow-hidden border border-line ${
            open
              ? "w-full max-w-[440px] bg-[#141317]/95"
              : "bg-[#141317]/80 backdrop-blur-xl backdrop-saturate-150"
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {open ? (
              <motion.div
                key="sheet"
                ref={sheet}
                id="island-sheet"
                role="dialog"
                aria-modal="true"
                aria-label="Sections"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={sheetFade}
                className="relative p-2 pt-12"
              >
                {/* Small floating close, subtle enough not to anchor the layout. */}
                <button
                  type="button"
                  onClick={() => close(true)}
                  aria-label="Close sections"
                  className="absolute top-3 right-3 z-10 inline-flex size-9 items-center justify-center rounded-full bg-white/[0.06] text-text-muted transition-colors hover:bg-white/10 hover:text-text"
                >
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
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

                <motion.a
                  href="#contact"
                  onClick={() => close()}
                  whileTap={{ scale: 0.98 }}
                  className="group relative mt-3 flex min-h-[60px] items-center justify-between overflow-hidden rounded-[22px] bg-[image:var(--gradient-ember)] pr-2 pl-5 text-on-ember no-underline shadow-glow-ember"
                >
                  <span className="flex items-center gap-3">
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
                      <path d="M3 6l7 5 7-5" />
                    </svg>
                    <span className="text-[17px] font-semibold tracking-[-0.01em]">Get in touch</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
                  >
                    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </motion.a>
              </motion.div>
            ) : (
              <motion.button
                key="pill"
                ref={pill}
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={false}
                aria-controls="island-sheet"
                aria-label={`Open sections. Now in: ${label}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex h-[52px] items-center gap-3 pr-1.5 pl-5 text-text"
              >
                <span aria-hidden="true" className="island-dot" />
                <span className="relative block h-5 min-w-[76px] overflow-hidden text-left text-label font-medium tracking-[-0.01em]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={label}
                      className="block"
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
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
              </motion.button>
            )}
          </AnimatePresence>

          {/* Scroll progress rides the bottom of the pill while closed. */}
          <AnimatePresence>
            {!open && (
              <motion.span
                key="progress"
                aria-hidden="true"
                className="absolute inset-x-5 bottom-0 h-px"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <motion.span
                  className="block h-full origin-left bg-[image:var(--gradient-ember)]"
                  style={{ scaleX: progress }}
                />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
