import { useRef } from "react";
import type { Project } from "@/content/projects";
import { ArrowUpRight } from "../Icons";
import { CoverFilm } from "./CoverFilm";

type Props = {
  project: Project;
  index: number;
  active: boolean;
  /** The open card's film rests while a case study covers the page. */
  filmOn: boolean;
  /** Opens this project (collapsed) or its case study (already open). */
  onSelect: (el: HTMLButtonElement) => void;
  onFocus?: () => void;
};

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Only flex-grow / grid-rows, opacity and transform animate; one shared curve. */
const EASE = "ease-[cubic-bezier(0.65,0,0.35,1)]";

function Cover({ project, className = "" }: { project: Project; className?: string }) {
  return project.cover ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={project.cover.src} alt="" loading="lazy" decoding="async" className={`object-cover ${className}`} />
  ) : (
    <span className={`block bg-surface-raised bg-[radial-gradient(circle,rgba(255,255,255,0.07)_1px,transparent_1.5px)] bg-[length:14px_14px] ${className}`} />
  );
}

/** Round icon: a plus while collapsed, turning into the ember arrow when open. */
function Toggle({ active, className = "" }: { active: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full ${className}`}>
      <span className={`absolute inset-0 rounded-full bg-[linear-gradient(135deg,#ff6a1a,#ff3d7f)] transition-[opacity,scale] duration-500 ${EASE} ${active ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" className={`absolute size-4 transition-[opacity,rotate] duration-500 ${EASE} ${active ? "rotate-45 opacity-0" : "opacity-100"}`}>
        <path d="M12 5v14M5 12h14" />
      </svg>
      <ArrowUpRight className={`relative size-4 text-on-ember transition-[opacity,rotate] duration-500 ${EASE} ${active ? "opacity-100" : "-rotate-45 opacity-0"}`} />
    </span>
  );
}

/**
 * Desktop: one panel of the horizontal accordion. Only the panel's flex-grow
 * animates; the cover and the open-state text are sized to the open width
 * (container units on the accordion), so nothing inside reflows while it moves.
 */
export function WorkPanel({ project, index, active, filmOn, onSelect, onFocus }: Props) {
  // Films are pale: the open card's labels sit on dark chips instead of the scrim.
  const chip = active && project.cardFilm ? "bg-black/90" : "";
  return (
    <button
      type="button"
      data-work-item
      data-active={active}
      aria-expanded={active}
      aria-haspopup={active ? "dialog" : undefined}
      onClick={(e) => onSelect(e.currentTarget)}
      onFocus={onFocus}
      // 100, not 1: while several panels animate at once their grows must not sum below 1, or the row stops filling its width.
      style={{ flexGrow: active ? 100 : 0 }}
      className={`group relative h-full shrink-0 basis-[var(--cw)] cursor-pointer overflow-hidden rounded-md border border-line bg-surface-raised text-left text-white transition-[flex-grow] duration-700 motion-reduce:transition-none ${EASE}`}
    >
      <span className="absolute inset-y-0 left-0 block w-[var(--open-w)] min-w-full">
        <Cover
          project={project}
          className={`size-full transition-transform duration-[1200ms] ease-out-expo motion-reduce:transition-none ${active ? "scale-100 group-hover:scale-[1.03]" : "scale-[1.06]"}`}
        />
        {project.cardFilm && <CoverFilm src={project.cardFilm} on={filmOn} />}
      </span>
      {/* Dim veil on collapsed panels, a bottom scrim for the open one's text. */}
      <span aria-hidden="true" className={`absolute inset-0 bg-black/60 transition-opacity duration-700 ${EASE} ${active ? "opacity-0" : "opacity-100 group-hover:opacity-80"}`} />
      <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(0,0,0,0.7),transparent)] transition-opacity duration-500 ${chip ? "opacity-0" : ""}`} />

      <span className={`absolute top-3 left-2 rounded-pill px-2 py-1 text-caption font-medium text-white/80 transition-colors duration-500 ${chip}`}>{num(index)}</span>
      <Toggle active={false} className={`absolute top-3 right-3 size-6 transition-opacity duration-300 ${active ? "opacity-0" : "opacity-80 delay-200"}`} />

      {/* Collapsed: the title runs up the panel. */}
      <span
        aria-hidden="true"
        className={`absolute bottom-5 left-1/2 -translate-x-1/2 rotate-180 text-label font-semibold whitespace-nowrap [writing-mode:vertical-rl] transition-opacity ${active ? "opacity-0 duration-150" : "opacity-100 delay-300 duration-500"}`}
      >
        {project.title}
      </span>

      {/* Open: title, kind and the arrow. Fades in once the panel is mostly open.
          Not aria-hidden: its text names the button in both states (no aria-label,
          so voice control matches the words on screen). */}
      <span
        className={`absolute bottom-0 left-0 flex w-[var(--open-w)] min-w-full items-end justify-between gap-4 p-6 transition-[opacity,translate] ${active ? "translate-y-0 opacity-100 delay-300 duration-500 ease-out-expo" : "translate-y-2 opacity-0 duration-150"}`}
      >
        <span className={`min-w-0 ${chip && `rounded-sm px-4 py-3 ${chip}`}`}>
          <span className="block text-h3 font-medium">{project.title}</span>
          <span className="mt-1 block text-caption font-medium text-white/70">{project.kind}</span>
          {active && <span className="sr-only">, open case study</span>}
        </span>
        <Toggle active className="relative size-11 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}

/**
 * Phones and tablets: one row of the vertical accordion. The header always
 * shows; the cover opens beneath it by animating grid rows from 0fr to 1fr.
 */
export function WorkRow({ project, index, active, filmOn, onSelect }: Props) {
  const head = useRef<HTMLButtonElement>(null);
  return (
    <div data-work-item data-active={active} className="overflow-hidden rounded-md border border-line bg-surface">
      <button
        ref={head}
        type="button"
        aria-expanded={active}
        aria-haspopup={active ? "dialog" : undefined}
        onClick={(e) => onSelect(e.currentTarget)}
        className="flex min-h-tap w-full cursor-pointer items-center gap-3 px-4 py-3 text-left"
      >
        <span className="w-5 text-caption font-medium text-text-subtle">{num(index)}</span>
        <span className="min-w-0 flex-1 truncate text-label font-semibold">
          {project.title}
          {active && <span className="sr-only">, open case study</span>}
        </span>
        <Toggle active={active} className="relative size-8" />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-700 motion-reduce:transition-none ${EASE} ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden" inert={!active}>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => head.current && onSelect(head.current)}
            className="block w-full cursor-pointer px-2 pb-2"
          >
            <span className="relative block aspect-[16/10] overflow-hidden rounded-sm">
              <Cover project={project} className={`size-full transition-[scale,opacity] duration-700 ease-out-expo motion-reduce:transition-none ${active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"}`} />
              {project.cardFilm && <CoverFilm src={project.cardFilm} on={filmOn} />}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
