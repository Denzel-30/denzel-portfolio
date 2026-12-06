"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { aiUses } from "@/content/ai";
import { Reveal } from "../Reveal";
import { CallScene, EdgesScene, NotesScene } from "./Scenes";

const SCENES = { notes: NotesScene, edges: EdgesScene, call: CallScene };
// Each scene finishes animating in ~3s, then holds ~2.5s before the next one.
const DWELL = 5500;

/**
 * "How I use AI": a glass console with three tabs. Tabs advance on their own
 * (with a progress line) and loop forever. Picking a tab restarts the timer
 * from that tab; only keyboard focus pauses them.
 */
export function AiUse() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const running = !paused && inView && !reduce;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % aiUses.length), DWELL);
    return () => clearTimeout(t);
  }, [running, active]);

  function pick(i: number, focus = false) {
    setActive(i);
    if (focus) tabs.current[i]?.focus();
  }
  function onKey(e: KeyboardEvent) {
    const n = aiUses.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick((active + 1) % n, true); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick((active - 1 + n) % n, true); }
    if (e.key === "Home") { e.preventDefault(); pick(0, true); }
    if (e.key === "End") { e.preventDefault(); pick(n - 1, true); }
  }

  const u = aiUses[active];
  const Scene = SCENES[u.id];

  return (
    <section ref={root} id="ai" aria-labelledby="ai-title" className="relative overflow-x-clip py-28 md:py-40">
      <div className="mx-auto max-w-page px-6 md:px-12">
        <Reveal>
          <p className="m-0 mb-3 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">How I use AI</p>
          <h2 id="ai-title" className="m-0 text-[32px] leading-9 font-medium tracking-[-0.03em] lg:text-h2">
            AI speeds me up. <span className="font-serif font-light tracking-[-0.01em] italic">I make the calls.</span>
          </h2>
        </Reveal>

        <div
          className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16"
          onFocus={(e) => { if (e.target.matches(":focus-visible")) setPaused(true); }}
          onBlur={() => setPaused(false)}
        >
          {/* Tabs */}
          <div role="tablist" aria-label="How I use AI" aria-orientation="vertical" onKeyDown={onKey} className="-mx-6 flex snap-x scroll-px-6 gap-2 overflow-x-auto px-6 [mask-image:linear-gradient(90deg,#000_80%,transparent)] [scrollbar-width:none] lg:mx-0 lg:[mask-image:none] lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {aiUses.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => { tabs.current[i] = el; }}
                  role="tab"
                  id={`ai-tab-${t.id}`}
                  aria-selected={on}
                  aria-controls="ai-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => pick(i)}
                  className={`group relative min-h-tap shrink-0 snap-start cursor-pointer rounded-pill border px-4 py-2.5 text-left transition-colors duration-500 lg:rounded-lg lg:border-transparent lg:px-6 lg:py-6 ${on ? "border-line-strong text-text" : "border-line text-text-subtle hover:text-text-muted"}`}
                >
                  {on && (
                    <motion.span
                      layoutId="ai-tab-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-[inherit] bg-surface/80 lg:border lg:border-line"
                    />
                  )}
                  <span className="block text-[15px] font-medium whitespace-nowrap lg:text-h4">{t.q}</span>
                  <span className={`hidden overflow-hidden transition-[max-height,opacity] duration-700 ease-out-expo lg:block ${on ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}>
                    <span className="block pt-2 font-serif text-[22px] leading-snug font-light italic">
                      {t.ai && <span className="text-text-muted">{t.ai} </span>}
                      <span className="bg-[image:var(--gradient-ember)] bg-clip-text text-transparent">{t.me}</span>
                    </span>
                  </span>
                  {/* Auto-advance progress */}
                  <span aria-hidden="true" className="absolute inset-x-6 bottom-2 hidden h-px overflow-hidden bg-line lg:block" style={{ opacity: on ? 1 : 0 }}>
                    {on && (
                      <span
                        key={`${active}-${running}`}
                        className="block h-full origin-left bg-[linear-gradient(90deg,#ff6a1a,#ff3d7f)]"
                        style={{ animation: running ? `ai-progress ${DWELL}ms linear forwards` : "none", transform: running ? undefined : "scaleX(1)", opacity: running ? 1 : 0.35 }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Console */}
          <div className="ai-console relative rounded-lg p-px">
            <div id="ai-panel" role="tabpanel" aria-labelledby={`ai-tab-${u.id}`} className="relative overflow-hidden rounded-[inherit] bg-[#0e0d11]">
              <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-caption tracking-[0.12em] text-text-subtle uppercase">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-ember-orange shadow-[0_0_10px_#ff6a1a]" />
                  assist / {u.tab}
                </span>
                <span className="hidden sm:inline">AI suggests · I decide</span>
              </div>
              <div data-anim className="relative aspect-[16/10]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={u.id}
                    className="ai-scene absolute inset-0"
                    initial={reduce ? false : { opacity: 0, filter: "blur(14px)", scale: 1.04 }}
                    animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(14px)", scale: 0.97 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Scene />
                  </motion.div>
                </AnimatePresence>
                <span aria-hidden="true" className="ai-scanlines pointer-events-none absolute inset-0" />
              </div>
            </div>
          </div>

          {/* Phones: the answer under the console */}
          <p className="m-0 font-serif text-[24px] leading-snug font-light italic lg:hidden" aria-live="polite">
            {u.ai && <span className="text-text-muted">{u.ai} </span>}
            <span className="bg-[image:var(--gradient-ember)] bg-clip-text text-transparent">{u.me}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
