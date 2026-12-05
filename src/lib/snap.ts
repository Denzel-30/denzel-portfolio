/**
 * Extra resting points for the page's scroll settling (see SmoothScroll).
 * Pinned sequences register the scroll positions of their steps here, so the
 * page always comes to rest on a whole step, never between two.
 */
type Source = () => number[];
const sources = new Map<string, Source>();

export function registerSnap(key: string, fn: Source) {
  sources.set(key, fn);
  return () => { sources.delete(key); };
}

export function snapPoints(): number[] {
  const out: number[] = [];
  sources.forEach((fn) => out.push(...fn()));
  return out;
}
