"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

/**
 * Floating nav that turns to frosted glass once the page scrolls.
 * Phones get a Menu button that opens the same links in a panel.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu: Escape or a tap outside closes it; focus moves into it on open.
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus(); }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !button.current?.contains(t)) setOpen(false);
    };
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const glass = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 [@media(max-height:500px)]:pt-2">
      <nav
        aria-label="Main"
        className={`relative mx-auto flex max-w-page items-center justify-between gap-6 rounded-md border py-2 pr-2 pl-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-smooth [@media(max-height:500px)]:py-1 ${
          glass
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
        <ul className="hidden items-center gap-1 md:flex">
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
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#contact"
            className="inline-flex min-h-tap items-center rounded-sm bg-inverse-bg px-4 text-label font-semibold text-inverse-text transition-transform duration-300 ease-smooth hover:-translate-y-px"
          >
            Contact
          </a>
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-tap items-center justify-center rounded-sm border border-line-strong text-text"
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span className={`absolute inset-x-0 top-0 h-px bg-current transition-transform duration-300 ease-smooth ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 top-1.5 h-px bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute inset-x-0 top-3 h-px bg-current transition-transform duration-300 ease-smooth ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
        <ul
          ref={panel}
          id="mobile-menu"
          hidden={!open}
          className="absolute inset-x-0 top-[calc(100%+8px)] rounded-md border border-line bg-surface/95 p-2 shadow-elevation backdrop-blur-xl md:hidden"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[52px] items-center rounded-sm px-4 text-[20px] font-medium tracking-[-0.01em] text-text transition-colors hover:bg-surface-raised"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
