"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import type { Project } from "@/content/projects";
import { CaseVideo } from "./CaseVideo";
import { ScreenRow } from "./ScreenRow";

type Props = { project: Project | null; onClose: () => void; returnFocus: HTMLElement | null };

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Case study in a side panel, so visitors never leave the page.
 * Slides in from the right (GSAP), closes on the X, the backdrop or Esc,
 * keeps keyboard focus inside while open and hands it back on close.
 */
export function CasePanel({ project, onClose, returnFocus }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const open = project !== null;

  useGSAP(
    () => {
      // Nothing is rendered while closed, so there is nothing to animate yet.
      if (!project || !root.current || !panel.current) { tl.current = null; return; }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { autoAlpha: 1 })
        .fromTo("[data-backdrop]", { autoAlpha: 0 }, { autoAlpha: 1, duration: reduce ? 0 : 0.5, ease: "power2.out" }, 0)
        .fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: reduce ? 0 : 0.9, ease: "expo.out" }, 0)
        .fromTo(
          "[data-panel-item]",
          { autoAlpha: 0, y: 24, filter: "blur(6px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: reduce ? 0 : 0.7, ease: "power3.out", stagger: reduce ? 0 : 0.04 },
          reduce ? 0 : 0.25,
        );
    },
    { scope: root, dependencies: [project?.slug], revertOnUpdate: true },
  );

  useEffect(() => {
    if (!open) return;
    tl.current?.timeScale(1).play(0);
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    if (panel.current) panel.current.scrollTop = 0;
    panel.current?.querySelectorAll<HTMLElement>('[role="region"]').forEach((r) => { r.scrollLeft = 0; });
    const id = requestAnimationFrame(() => {
      panel.current?.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
    });
    return () => {
      cancelAnimationFrame(id);
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  function close() {
    const t = tl.current;
    if (!t) return onClose();
    t.timeScale(1.6).reverse().eventCallback("onReverseComplete", () => {
      t.eventCallback("onReverseComplete", null);
      onClose();
      returnFocus?.focus({ preventScroll: true });
    });
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab" || !panel.current) return;
    const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  if (!project) return null;

  return (
    <div ref={root} data-accent={project.theme?.accent} className="invisible fixed inset-0 z-[70]" onKeyDown={onKeyDown}>
      <div data-backdrop onClick={close} className="absolute inset-0 bg-bg/70 backdrop-blur-md" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        data-lenis-prevent
        className="absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto overscroll-contain border-l border-line bg-surface shadow-elevation sm:w-[min(760px,92vw)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-surface/85 px-6 py-3 backdrop-blur-xl md:px-10">
          <span className="text-caption font-medium tracking-[0.06em] text-text-subtle uppercase">Case study</span>
          <button
            type="button"
            data-close
            onClick={close}
            aria-label="Close case study"
            className="flex size-tap items-center justify-center rounded-pill border border-line text-text transition-[background-color,rotate] duration-500 ease-out-expo hover:rotate-90 hover:bg-surface-raised"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="px-6 pt-10 pb-24 md:px-10">
          <p data-panel-item className="m-0 text-eyebrow font-semibold tracking-[0.06em] text-accent-text uppercase">{project.kind}</p>
          <h2 data-panel-item id="case-title" className="m-0 mt-3 text-[40px] leading-[44px] font-medium tracking-[-0.03em] md:text-[56px] md:leading-[58px]">
            {project.title}
          </h2>
          <p data-panel-item className="m-0 mt-4 max-w-measure text-body-lg text-text-muted">{project.tagline}</p>
          <div data-panel-item className="mt-5 flex flex-wrap gap-2">
            {[project.year, ...project.tags].map((t) => (
              <span key={t} className="inline-flex min-h-7 items-center rounded-pill border border-line px-3 text-caption font-medium text-text-muted">{t}</span>
            ))}
          </div>

          <div data-panel-item className="mt-10 aspect-[16/10] overflow-hidden rounded-md bg-surface-raised">
            {project.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.cover.src} alt={project.cover.alt} decoding="async" className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center bg-[radial-gradient(circle,rgba(255,255,255,0.07)_1px,transparent_1.5px)] bg-[length:14px_14px]">
                <span className="rounded-pill border border-line bg-bg/70 px-3 py-1 text-caption font-medium text-text-subtle">[Hero image for {project.title}]</span>
              </div>
            )}
          </div>

          <dl data-panel-item className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
            {[["Problem", project.problem], ["Role", project.role], ["Outcome", project.outcome]].map(([k, v]) => (
              <div key={k}>
                <dt className="text-eyebrow font-semibold tracking-[0.06em] text-text-subtle uppercase">{k}</dt>
                <dd className="m-0 mt-1 text-body-sm text-text-muted">{v}</dd>
              </div>
            ))}
          </dl>

          {project.links?.length ? (
            <div data-panel-item className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-tap items-center gap-2 rounded-pill border border-line px-4 text-label font-semibold text-text transition-colors duration-500 ease-out-expo hover:bg-surface-raised hover:text-accent-text"
                >
                  {l.label}
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>
              ))}
            </div>
          ) : null}

          {project.compare ? (
            <section data-panel-item className="mt-12">
              <h3 className="m-0 text-h4 font-medium">{project.compare.title ?? "Before and after"}</h3>
              <p className="m-0 mt-3 max-w-measure text-body text-text-muted">{project.compare.intro}</p>
              {project.compare.rows.map((r) => (
                <ScreenRow key={r.label} row={r} />
              ))}
            </section>
          ) : null}

          {project.video ? (
            <section data-panel-item className="mt-12">
              <h3 className="m-0 text-h4 font-medium">{project.video.title}</h3>
              <p className="m-0 mt-3 max-w-measure text-body text-text-muted">{project.video.intro}</p>
              <CaseVideo video={project.video} />
            </section>
          ) : null}

          {project.gallery ? (
            <section data-panel-item className="mt-12">
              <h3 className="m-0 text-h4 font-medium">{project.gallery.title}</h3>
              {project.gallery.intro ? (
                <p className="m-0 mt-3 max-w-measure text-body text-text-muted">{project.gallery.intro}</p>
              ) : null}
              <div className="mt-6 flex flex-col gap-8">
                {project.gallery.shots.map((shot) => (
                  <figure key={shot.src} className="m-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" decoding="async" className="block h-auto w-full rounded-md border border-line" />
                    <figcaption className="mt-3 max-w-measure text-caption text-text-subtle">{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          {project.caseStudy.map((s) => (
            <section key={s.heading} data-panel-item className="mt-12">
              <h3 className="m-0 text-h4 font-medium">{s.heading}</h3>
              <p className="m-0 mt-3 max-w-measure text-body text-text-muted">{s.body}</p>
              {s.figure ? (
                <figure className="m-0 mt-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.figure.src} alt={s.figure.alt} width={s.figure.w} height={s.figure.h} loading="lazy" decoding="async" className="block h-auto w-full rounded-md border border-line" />
                  <figcaption className="mt-3 max-w-measure text-caption text-text-subtle">{s.figure.caption}</figcaption>
                </figure>
              ) : null}
            </section>
          ))}

          <div data-panel-item className="mt-16 rounded-lg border border-line bg-bg/40 p-6">
            <p className="m-0 text-h4 font-medium">Want to talk about a project like this?</p>
            <a href="#contact" onClick={close} className="mt-4 inline-flex min-h-tap items-center gap-2 text-label font-semibold text-text underline underline-offset-4 hover:text-accent-text">
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
