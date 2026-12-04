import type { Project } from "@/content/projects";
import { ArrowUpRight } from "../Icons";

type Props = { project: Project; index: number; total: number; onOpen: (el: HTMLButtonElement) => void };

const pad = (n: number) => String(n).padStart(2, "0");

/** One project tile in the horizontal track. Opens the case study panel. */
export function WorkCard({ project, index, total, onOpen }: Props) {
  return (
    <button
      type="button"
      data-work-card
      aria-haspopup="dialog"
      onClick={(e) => onOpen(e.currentTarget)}
      className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-line bg-surface/70 p-6 text-left backdrop-blur-sm transition-[border-color,box-shadow,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:shadow-elevation md:p-8"
    >
      <span className="flex items-center justify-between text-caption font-medium text-text-subtle">
        <span>{project.kind}</span>
        <span className="tabular-nums">
          {pad(index + 1)} / {pad(total)}
        </span>
      </span>

      {/* Big outlined number; fills with ember on hover. */}
      <span aria-hidden="true" data-work-num className="relative mt-4 block font-serif text-[120px] leading-[0.9] font-light italic md:text-[150px]">
        <span className="block text-transparent [-webkit-text-stroke:1px_var(--line-strong)]">{pad(index + 1)}</span>
        <span className="absolute inset-0 block bg-[image:var(--gradient-ember)] bg-clip-text text-transparent [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-700 ease-out-expo group-hover:[clip-path:inset(0_0_0_0)]">
          {pad(index + 1)}
        </span>
      </span>

      {/* Image placeholder until real shots arrive. */}
      <span className="mt-6 block aspect-[16/10] overflow-hidden rounded-md bg-surface-raised lg:aspect-auto lg:min-h-0 lg:flex-1">
        <span className="grid size-full place-items-center bg-[radial-gradient(circle,rgba(255,255,255,0.07)_1px,transparent_1.5px)] bg-[length:14px_14px] transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.05]">
          <span className="rounded-pill border border-line bg-bg/70 px-3 py-1 text-caption font-medium text-text-subtle">
            {project.title} image
          </span>
        </span>
      </span>

      <span className="mt-auto block pt-6">
        <span className="flex items-baseline justify-between gap-4">
          <span className="text-h3 font-medium">{project.title}</span>
          <span className="font-serif text-[18px] font-light text-text-muted italic">{project.year}</span>
        </span>
        <span className="mt-2 block text-body text-text-muted">{project.tagline}</span>
        <span className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="inline-flex min-h-7 items-center rounded-pill border border-line bg-surface px-3 text-caption font-medium text-text-muted">
              {t}
            </span>
          ))}
          {project.concept && (
            <span className="inline-flex min-h-7 items-center rounded-pill border border-dashed border-line-strong px-3 text-caption font-medium text-text-muted">
              Concept project
            </span>
          )}
        </span>
        <span className="mt-6 inline-flex min-h-tap items-center gap-2 text-label font-semibold text-text transition-colors group-hover:text-accent-text">
          Open case study
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </span>
    </button>
  );
}
