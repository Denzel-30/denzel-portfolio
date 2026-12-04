"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

/** Floating nav that turns to frosted glass once the page scrolls. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-page items-center justify-between gap-6 rounded-md border py-2 pr-2 pl-5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-smooth ${
          scrolled
            ? "border-line bg-surface/70 shadow-elevation backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="text-[18px] leading-none font-semibold tracking-[-0.02em] text-text">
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
        <a
          href="#contact"
          className="inline-flex min-h-tap items-center rounded-sm bg-inverse-bg px-4 text-label font-semibold text-inverse-text transition-transform duration-300 ease-smooth hover:-translate-y-px md:hidden"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
