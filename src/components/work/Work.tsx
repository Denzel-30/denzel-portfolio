import { projects } from "@/content/projects";
import { Reveal } from "../Reveal";
import { ProjectCard } from "./ProjectCard";

export function Work() {
  const [featured, ...rest] = projects;
  return (
    <section id="work" aria-labelledby="work-title" className="relative mx-auto max-w-page px-6 pt-12 pb-24 md:px-12 md:pt-16 md:pb-32">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="m-0 mb-3 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">Work snapshot</p>
          <h2 id="work-title" className="m-0 text-[32px] leading-9 font-medium tracking-[-0.03em] md:text-h2">
            Selected <span className="font-serif font-light tracking-[-0.01em] italic">work</span>
          </h2>
        </div>
        <p className="m-0 max-w-[36ch] text-body text-text-muted">
          Problem, role and outcome for each. The full story lives in the case study.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
        <div className="md:col-span-2">
          <ProjectCard project={featured} featured index={0} />
        </div>
        {rest.map((p, i) => (
          <div key={p.slug} className={i === 1 ? "md:mt-24" : ""}>
            <ProjectCard project={p} index={i + 1} />
          </div>
        ))}
      </div>
    </section>
  );
}
