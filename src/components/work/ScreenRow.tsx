"use client";

import dynamic from "next/dynamic";
import type { ScreenRow as Row } from "@/content/projects";

const protoFallback = () => <div className="aspect-[390/844] w-[260px] shrink-0 snap-start rounded-lg border border-line bg-surface-raised" />;

const WayfarePrototype = dynamic(() => import("./wayfare/WayfarePrototype").then((m) => m.WayfarePrototype), {
  ssr: false,
  loading: protoFallback,
});

const TrulinePrototype = dynamic(() => import("./truline/TrulinePrototype").then((m) => m.TrulinePrototype), {
  ssr: false,
  loading: protoFallback,
});

const MeetsMatchaPrototype = dynamic(() => import("./meetsmatcha/MeetsMatchaPrototype").then((m) => m.MeetsMatchaPrototype), {
  ssr: false,
  loading: protoFallback,
});

const SameStackPrototype = dynamic(() => import("./samestack/SameStackPrototype").then((m) => m.SameStackPrototype), {
  ssr: false,
  loading: protoFallback,
});

/**
 * One labelled row of screens that scrolls sideways. Rows are stacked in the
 * panel so a visitor can compare them at the same scale.
 */
export function ScreenRow({ row }: { row: Row }) {
  const accent = row.tone === "after";
  return (
    <div className="mt-8 first:mt-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h4 className={`m-0 text-label font-semibold ${accent ? "text-accent-text" : "text-text"}`}>{row.label}</h4>
        <span
          className={`inline-flex min-h-6 items-center rounded-pill px-2.5 text-caption font-medium text-text-muted ${
            accent ? "border border-line" : "border border-dashed border-line-strong"
          }`}
        >
          {row.tag}
        </span>
      </div>
      <p className="m-0 mt-2 max-w-measure text-body-sm text-text-muted">{row.note}</p>
      <div
        role="region"
        aria-label={`${row.label} screens, scroll sideways`}
        tabIndex={0}
        className="-mx-6 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-6 px-6 pb-3 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text md:-mx-10 md:scroll-px-10 md:px-10"
      >
        {row.prototype?.id === "wayfare" ? <WayfarePrototype alt={row.prototype.alt} caption={row.prototype.caption} /> : null}
        {row.prototype?.id === "truline" ? <TrulinePrototype alt={row.prototype.alt} caption={row.prototype.caption} /> : null}
        {row.prototype?.id === "meetsmatcha" ? <MeetsMatchaPrototype alt={row.prototype.alt} caption={row.prototype.caption} /> : null}
        {row.prototype?.id === "samestack" ? <SameStackPrototype alt={row.prototype.alt} caption={row.prototype.caption} /> : null}
        {row.screens.map((sc) => (
          <figure key={sc.src} className="m-0 w-[260px] shrink-0 snap-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sc.src}
              alt={sc.alt}
              loading="lazy"
              decoding="async"
              width={sc.w}
              height={sc.h}
              className="block h-auto w-full rounded-lg border border-line bg-surface-raised"
            />
            <figcaption className="mt-2 text-caption text-text-subtle">{sc.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
