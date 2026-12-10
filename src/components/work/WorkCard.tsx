import type { Project } from "@/content/projects";
import { ArrowUpRight } from "../Icons";

type Props = { project: Project; onOpen: (el: HTMLButtonElement) => void };

/** One project tile in the horizontal track. Opens the case study panel. */
export function WorkCard({ project, onOpen }: Props) {
  return (
    <button
      type="button"
      data-work-card
      aria-haspopup="dialog"
      onClick={(e) => onOpen(e.currentTarget)}
      className="group relative flex h-full w-full cursor-pointer flex-col rounded-lg border border-line bg-surface/70 p-6 text-left backdrop-blur-sm transition-[border-color,box-shadow,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:shadow-elevation md:p-8"
    >
      {/* Ember light on the border. Only the card in focus glows; the light travels sideways with the scroll. */}
      <span aria-hidden="true" data-card-glow className="invisible pointer-events-none absolute inset-0 rounded-[inherit] opacity-0">
        <span className="work-halo absolute -z-10 rounded-[inherit]" />
        <span className="work-glow absolute inset-0 rounded-[inherit]" />
      </span>
      <span className="block text-caption font-medium text-text-subtle">{project.kind}</span>

      {/* Cover image, or a placeholder until real shots arrive. */}
      <span className="mt-5 block aspect-[16/10] overflow-hidden rounded-md bg-surface-raised lg:aspect-auto lg:min-h-0 lg:flex-1">
        {project.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.05]"
          />
        ) : (
          <span className="grid size-full place-items-center bg-[radial-gradient(circle,rgba(255,255,255,0.07)_1px,transparent_1.5px)] bg-[length:14px_14px] transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.05]">
            <span className="rounded-pill border border-line bg-bg/70 px-3 py-1 text-caption font-medium text-text-subtle">
              {project.title} image
            </span>
          </span>
        )}
      </span>

      <span className="mt-auto block pt-6">
        <span className="flex items-baseline justify-between gap-4">
          <span className="text-h3 font-medium">{project.title}</span>
          <span className="font-serif text-[18px] font-light text-text-muted italic">{project.year}</span>
        </span>
        {/* Reserve three lines on desktop: the cover fills what the text leaves, so equal text keeps covers equal. */}
        <span className="mt-2 block text-body text-text-muted lg:min-h-[3lh]">{project.tagline}</span>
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
