/** Placeholder frame for a step's real artifact (image coming later). */
export function ArtifactFrame({ label, index }: { label: string; index: number }) {
  return (
    <div className="relative size-full overflow-hidden rounded-lg border border-line bg-surface">
      <div className="absolute inset-3 grid place-items-center rounded-md bg-surface-raised bg-[radial-gradient(circle,rgba(255,255,255,0.07)_1px,transparent_1.5px)] bg-[length:14px_14px]">
        <div className="text-center">
          <p className="m-0 font-serif text-[64px] leading-none font-light text-text-subtle italic">
            {String(index + 1).padStart(2, "0")}
          </p>
          <p className="m-0 mt-4 rounded-pill border border-line bg-bg/70 px-3 py-1 text-caption font-medium text-text-subtle">
            [Artifact: {label}]
          </p>
        </div>
      </div>
    </div>
  );
}
