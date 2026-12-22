"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onIdle } from "@/lib/idle";
import { useRef } from "react";
import { links, roles } from "@/content/about";
import { ArrowUpRight } from "../Icons";
import { Reveal } from "../Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * About: a portrait card that stays put on desktop, next to an experience
 * timeline. An ember line fills down the timeline as you scroll and each
 * role resolves out of a blur as the line reaches it.
 */
export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Below the fold: set up once the page is idle, not during hydration.
      let mm: gsap.MatchMedia | undefined;
      const cancel = onIdle(() => {
        mm = gsap.matchMedia(root.current ?? undefined);
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.fromTo("[data-tl-fill]", { scaleY: 0 }, {
            scaleY: 1, ease: "none",
            scrollTrigger: { trigger: "[data-tl]", start: "top 80%", end: "bottom 85%", scrub: 0.5 },
          });
          gsap.utils.toArray<HTMLElement>("[data-role]").forEach((el) => {
            gsap.fromTo(el, { opacity: 0.35, filter: "blur(6px)", x: 24 }, {
              opacity: 1, filter: "blur(0px)", x: 0, ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 98%", end: "top 80%", scrub: 0.5 },
            });
            ScrollTrigger.create({ trigger: el, start: "top 85%", toggleClass: { targets: el, className: "is-lit" } });
          });
          // Portrait: slow parallax inside its frame.
          gsap.fromTo("[data-portrait]", { yPercent: -6 }, {
            yPercent: 6, ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        mm.add("(prefers-reduced-motion: reduce)", () => {
          gsap.utils.toArray<HTMLElement>("[data-role]").forEach((el) => el.classList.add("is-lit"));
        });
      });
      return () => { cancel(); mm?.revert(); };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="mx-auto grid max-w-page gap-16 px-6 md:px-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-24">
        {/* Portrait + intro */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          {/* Tablets: photo and intro side by side, so the column isn't half empty. */}
          <Reveal className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-end md:max-lg:gap-x-10">
            <p className="m-0 mb-3 md:max-lg:col-span-2 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">About</p>
            <h2 id="about-title" className="m-0 text-[32px] md:max-lg:col-span-2 leading-9 font-medium tracking-[-0.03em] lg:text-h2">
              Designer, <span className="font-serif font-light tracking-[-0.01em] italic">across time zones.</span>
            </h2>

            <div className="about-frame group relative mt-10 aspect-[4/5] max-w-[420px] overflow-hidden rounded-lg border border-line bg-surface">
              <div data-portrait className="absolute -inset-[8%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/about/denzel-640.webp"
                  srcSet="/images/about/denzel-640.webp 640w, /images/about/denzel-1080.webp 1080w"
                  sizes="(min-width: 1024px) 460px, 90vw"
                  alt="Portrait of Denzel Escoto in a black blazer and white tee"
                  width={1080}
                  height={1350}
                  loading="lazy"
                  decoding="async"
                  className="about-photo size-full object-cover object-[50%_30%]"
                />
              </div>
              <span aria-hidden="true" className="about-blend pointer-events-none absolute inset-0" />
              <span aria-hidden="true" className="about-sheen pointer-events-none absolute inset-0" />
              <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-pill border border-line bg-bg/70 px-3 py-1.5 text-caption font-medium text-text-muted backdrop-blur-md">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-ember-orange opacity-60 motion-reduce:animate-none" />
                  <span className="relative size-2 rounded-full bg-ember-orange" />
                </span>
                Metro Manila · remote
              </span>
            </div>

          </Reveal>
        </div>

        {/* Experience */}
        <div>
          <Reveal>
            <h3 className="m-0 text-eyebrow font-semibold tracking-[0.06em] text-text-muted uppercase">Experience</h3>
          </Reveal>
          <ol data-tl className="relative m-0 mt-8 list-none p-0 pl-8">
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-line" />
            <span aria-hidden="true" data-tl-fill className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-[linear-gradient(180deg,#ff6a1a,#ff3d7f)]" />
            {roles.map((r) => (
              <li key={r.company + r.role} data-role className="about-role group relative py-6 first:pt-0">
                <span aria-hidden="true" className="about-dot absolute top-[0.55em] -left-8 size-[11px] rounded-full border border-line-strong bg-bg" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <p className="m-0 text-[20px] leading-tight font-medium tracking-[-0.01em] md:text-h4">{r.role}</p>
                  <p className="m-0 shrink-0 font-serif text-[17px] font-light text-text-muted italic">{r.dates}</p>
                </div>
                <p className="m-0 mt-1 text-body text-text-subtle">
                  {r.company}
                  {r.place && <span> · {r.place}</span>}
                </p>
              </li>
            ))}
          </ol>
          <Reveal>
            <a href={links.cv} {...(links.cv !== "#" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group mt-6 inline-flex min-h-tap items-center gap-2 text-body font-medium text-text no-underline">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_1px]">View full CV</span>
              <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
