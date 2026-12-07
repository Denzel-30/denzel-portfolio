import type { Situation } from "@/content/adapt";

/**
 * A small glass tile with a line drawing for each situation. Its loop only
 * plays while the row is in focus (.is-active on the row).
 */
export function Glyph({ id }: { id: Situation["id"] }) {
  return (
    <span aria-hidden="true" className="gly-tile relative grid size-14 shrink-0 place-items-center rounded-[18px] border border-line bg-surface/70 backdrop-blur-sm md:size-20">
      <svg viewBox="0 0 48 48" className="size-8 overflow-visible md:size-11" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {id === "deadline" && (
          <>
            <circle cx="24" cy="26" r="15" className="gly-ink" strokeWidth="2" />
            <path d="M20 6 H28 M24 6 V11" className="gly-ink" strokeWidth="2" />
            <path d="M24 26 L24 16" className="gly-hand gly-ember" strokeWidth="2.6" />
            <circle cx="24" cy="26" r="2.2" className="gly-dot" />
          </>
        )}
        {id === "users" && (
          <>
            <circle cx="24" cy="24" r="5" className="gly-dot" />
            <circle cx="24" cy="24" r="12" className="gly-ring gly-ember" strokeWidth="2" />
            <circle cx="24" cy="24" r="12" className="gly-ring gly-ring-2 gly-ember" strokeWidth="2" />
            <circle cx="8" cy="12" r="3" className="gly-ink" strokeWidth="2" />
            <circle cx="40" cy="14" r="3" className="gly-ink" strokeWidth="2" />
            <circle cx="38" cy="38" r="3" className="gly-ink" strokeWidth="2" />
          </>
        )}
        {id === "workflow" && (
          <>
            <circle cx="8" cy="24" r="3.5" className="gly-dot" />
            <path d="M11.5 24 H18 C22 24 22 10 28 10 H34" className="gly-path gly-ember" strokeWidth="2" pathLength={1} />
            <path d="M11.5 24 H34" className="gly-path gly-path-2 gly-ember" strokeWidth="2" pathLength={1} />
            <path d="M11.5 24 H18 C22 24 22 38 28 38 H34" className="gly-path gly-path-3 gly-ember" strokeWidth="2" pathLength={1} />
            <rect x="35" y="6" width="8" height="8" rx="2.5" className="gly-ink" strokeWidth="2" />
            <rect x="35" y="20" width="8" height="8" rx="2.5" className="gly-ink" strokeWidth="2" />
            <rect x="35" y="34" width="8" height="8" rx="2.5" className="gly-ink" strokeWidth="2" />
          </>
        )}
        {id === "ideas" && (
          <>
            {[[10, 12], [38, 10], [8, 36], [40, 38], [24, 6], [24, 42]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="2.6" className="gly-idea" style={{ ["--dx" as string]: `${24 - x}px`, ["--dy" as string]: `${24 - y}px` }} />
            ))}
            <circle cx="24" cy="24" r="6" className="gly-core gly-dot" />
          </>
        )}
      </svg>
    </span>
  );
}
