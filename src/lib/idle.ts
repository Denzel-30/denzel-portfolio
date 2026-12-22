/**
 * Run fn once the browser is idle after load, so below-the-fold setup stays
 * out of the hydration burst (Total Blocking Time). Returns a cancel function.
 * Safari has no requestIdleCallback: a short timeout stands in.
 */
export function onIdle(fn: () => void): () => void {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(fn, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const t = setTimeout(fn, 300);
  return () => clearTimeout(t);
}
