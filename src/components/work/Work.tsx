"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { registerSnap } from "@/lib/snap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState, type CSSProperties } from "react";
import { projects, type Project } from "@/content/projects";
import { CasePanel } from "./CasePanel";
import { WorkPanel, WorkRow } from "./WorkCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const n = projects.length;
/** Desktop shows at most this many panels; with more, the row slides. */
const V = Math.min(n, 4);

/**
 * Selected work as an accordion: one project open at a time.
 * Desktop: the section pins and scrolling steps through the projects; a click
 * jumps to one. Phones and tablets: a vertical list, tap to expand.
 * Selecting the open project opens its case study in a side panel.
 */
export function Work() {
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  /** While a click scrolls to a project, skip the steps passed on the way. */
  const target = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  /** First panel in the desktop window. Moves the least needed to show panel i. */
  const [view, setView] = useState(0);
  const show = (i: number) => setView((v) => (i < v ? i : i > v + V - 1 ? i - V + 1 : v));
  /** Opening a panel also brings its neighbours into view, so the next hidden project can be clicked.
   *  Focus only uses show(): sliding a visible panel on mousedown would lose the click. */
  const activate = (i: number) => {
    setActive(i);
    setView((v) => Math.min(Math.max(v, Math.min(i + 1, n - 1) - V + 1), Math.max(i - 1, 0)));
  };
  const [pinned, setPinned] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);
  const [opener, setOpener] = useState<HTMLElement | null>(null);

  const stepY = (t: ScrollTrigger, i: number) => t.start + ((t.end - t.start) * i) / (n - 1);

  useGSAP(
    () => {
      if (n < 2) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        st.current = ScrollTrigger.create({
          trigger: "[data-work-pin]",
          start: "top top",
          // Capped, so many projects still pin for at most ~3 screens.
          end: () => `+=${window.innerHeight * Math.min((n - 1) * 0.55, 3.3)}`,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.round(self.progress * (n - 1));
            if (target.current === null || target.current === i) { target.current = null; activate(i); }
          },
        });
        setPinned(true);
        // The page settles on whole steps (see SmoothScroll).
        const unSnap = registerSnap("work", () => {
          const t = st.current;
          return t ? projects.map((_, i) => stepY(t, i)) : [];
        });
        return () => { st.current = null; setPinned(false); unSnap(); };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  function select(i: number, el: HTMLButtonElement) {
    if (i === active) { setOpener(el); setOpen(projects[i]); return; }
    const t = st.current;
    if (!t) { activate(i); return; }
    // Pinned: open it now and scroll to its step.
    activate(i);
    target.current = i;
    setTimeout(() => { if (target.current === i) target.current = null; }, 1400);
    const y = stepY(t, i) + 1;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  }

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="relative">
      <div data-work-pin className="relative lg:flex lg:h-svh lg:items-center lg:overflow-hidden">
        <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-6 py-24 md:px-12 lg:pt-[calc(88px+2rem)] lg:pb-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="m-0 mb-3 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">Work snapshot</p>
              <h2 id="work-title" className="m-0 text-[32px] leading-9 font-medium tracking-[-0.03em] lg:text-h2">
                Works
              </h2>
            </div>
            <p className="m-0 max-w-[36ch] text-body-lg text-text-muted">
              Problem, role and outcome for each. Open one to read the full case study right here.
            </p>
          </div>

          {/* Desktop accordion. --open-w is the width of the open panel, so its
              contents can be laid out once at full size and only revealed.
              Past V projects the track is wider than the window and slides
              by whole panels; overflow-clip stops focus from scrolling it. */}
          <div
            className="@container hidden h-[min(54svh,560px)] min-h-[340px] overflow-clip [--cw:72px] [--step:calc(var(--cw)+0.75rem)] lg:block xl:[--cw:88px]"
            style={{ "--open-w": `calc(100cqw - ${V - 1} * var(--step))` } as CSSProperties}
          >
            <div
              // margin, not transform: it stays in step with the panels' flex-grow, which a composited slide can drift from.
              className="flex h-full gap-3 transition-[margin-left] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
              style={{ width: `calc(100cqw + ${n - V} * var(--step))`, marginLeft: `calc(${-view} * var(--step))` }}
            >
              {projects.map((p, i) => (
                <WorkPanel key={p.slug} project={p} index={i} active={i === active} filmOn={i === active && !open} onSelect={(el) => select(i, el)} onFocus={() => show(i)} />
              ))}
            </div>
          </div>

          {/* Phones and tablets */}
          <div className="flex flex-col gap-2 lg:hidden">
            {projects.map((p, i) => (
              <WorkRow key={p.slug} project={p} index={i} active={i === active} filmOn={i === active && !open} onSelect={(el) => select(i, el)} />
            ))}
          </div>

          <div className="flex items-center gap-4 text-caption font-medium tracking-[0.06em] text-text-subtle uppercase">
            <span className="whitespace-nowrap lg:hidden">Tap to explore</span>
            <span className="hidden whitespace-nowrap lg:inline">{pinned ? "Scroll to explore" : "Select to explore"}</span>
            <span aria-hidden="true" className="flex min-w-0 flex-1 justify-center gap-1.5">
              {projects.map((p, i) => (
                <span key={p.slug} className="relative h-px w-6 min-w-0 overflow-hidden bg-line md:w-10">
                  <span className={`absolute inset-0 origin-left bg-[linear-gradient(90deg,#ff6a1a,#ff3d7f)] transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${i === active ? "scale-x-100" : "scale-x-0"}`} />
                </span>
              ))}
            </span>
            <span className="shrink-0 whitespace-nowrap tabular-nums">
              <span className="text-accent-text">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <CasePanel project={open} returnFocus={opener} onClose={() => setOpen(null)} />
    </section>
  );
}
