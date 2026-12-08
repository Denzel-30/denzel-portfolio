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

const spring = { type: "spring", bounce: 0.18, duration: 0.55 } as const;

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
  // Fade timings coordinate with the container's layout animation so content
  // doesn't flash while the box is still growing. With reduced motion, the
  // layout animation is skipped, so skip the delay too.
  const sheetFade = reducedMotion ? { duration: 0 } : { duration: 0.22, delay: 0.22 };
  const pillFade = reducedMotion ? { duration: 0 } : { duration: 0.2 };

  const label =
    active === "top" ? "Menu" : active === "contact" ? "Contact" : sections.find((s) => s.id === active)?.label ?? "Menu";

  // Escape or a tap outside closes it; focus moves into the sheet on open.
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
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[61] flex justify-center px-3 pb-[max(14px,env(safe-area-inset-bottom))]">
        <motion.div
          layout
          transition={spring}
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          style={{ borderRadius: open ? 30 : 28 }}
          className={`island pointer-events-auto relative overflow-hidden border border-line ${
            open
              ? "w-full max-w-[440px] bg-[#141317]/95"
              : "bg-[#141317]/80 backdrop-blur-xl backdrop-saturate-150"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.div
              key="sheet"
              ref={sheet}
              id="island-sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Sections"
              className="p-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: sheetFade }}
            >
              <div className="flex items-center justify-between py-1 pr-0 pl-4">
                <span className="text-eyebrow font-semibold tracking-[0.06em] text-text-subtle uppercase">Sections</span>
                <button
                  type="button"
                  onClick={() => close(true)}
                  aria-label="Close sections"
                  className="inline-flex size-tap items-center justify-center rounded-full bg-white/[0.06] text-text transition-colors hover:bg-white/10"
                >
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Sections">
                <ul className="m-0 list-none p-0">
                  {sections.map((s, i) => {
                    const on = active === s.id;
                    return (
                      <motion.li
                        key={s.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.06 + i * 0.035, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <a
                          href={`#${s.id}`}
                          onClick={() => close()}
                          aria-current={on ? "location" : undefined}
                          className={`group flex min-h-[60px] items-center gap-4 rounded-[20px] px-4 no-underline transition-colors ${
                            on ? "bg-white/[0.06]" : "hover:bg-white/[0.04]"
                          }`}
                        >
                          <span className="w-5 text-caption text-text-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                          <span className="flex flex-1 flex-col">
                            <span className={`text-[26px] leading-[30px] font-medium tracking-[-0.03em] ${on ? "text-text" : "text-text-muted"}`}>
                              {on ? <em className="font-serif font-light">{s.label}</em> : s.label}
                            </span>
                            <span className="text-caption text-text-subtle">{s.sub}</span>
                          </span>
                          {on && <span aria-hidden="true" className="island-dot" />}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.a
                href="#contact"
                onClick={() => close()}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + sections.length * 0.035, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2 flex min-h-[56px] items-center justify-between rounded-[22px] bg-[image:var(--gradient-ember)] px-5 text-label font-semibold text-on-ember no-underline shadow-glow-ember"
              >
                Contact
                <span aria-hidden="true">→</span>
              </motion.a>
            </motion.div>
          ) : (
            <motion.button
              key="pill"
              ref={pill}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={false}
              aria-label={`Open sections. Now in: ${label}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={pillFade}
              className="flex h-[52px] items-center gap-3 pr-1.5 pl-5 text-text"
            >
              <span aria-hidden="true" className="island-dot" />
              <span className="relative block h-5 min-w-[76px] overflow-hidden text-left text-label font-medium tracking-[-0.01em]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={label}
                    className="block"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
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

          {/* Scroll progress along the bottom edge of the pill */}
          {!open && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-5 bottom-0 h-px"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.45 }}
            >
              <motion.span
                className="block h-full origin-left bg-[image:var(--gradient-ember)]"
                style={{ scaleX: progress }}
              />
            </motion.span>
          )}
        </motion.div>
      </div>
    </div>
  );
}
