import { ART_DEFS } from "./art/kit";

/**
 * Dust for the "How I design" artwork, the same effect as the hero bust:
 * an SVG is rasterised, sampled into coloured particles, and drawn scattering
 * up and away as `e` goes from 0 to 1.
 */
export type Particle = { x: number; y: number; c: string; r: number; t: number; dx: number; dy: number };

export async function sampleSvg(svg: SVGSVGElement, w: number, h: number): Promise<Particle[]> {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  defs.innerHTML = ART_DEFS;
  clone.insertBefore(defs, clone.firstChild);
  const xml = new XMLSerializer().serializeToString(clone);
  const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const step = 4;
    const cols = Math.floor(w / step), rows = Math.floor(h / step);
    const off = document.createElement("canvas");
    off.width = cols; off.height = rows;
    const ctx = off.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0, cols, rows);
    const data = ctx.getImageData(0, 0, cols, rows).data;
    const parts: Particle[] = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        const lum = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255;
        if (lum < 0.1 || data[i + 3] < 40) continue;
        const nx = x / cols, ny = y / rows;
        const t = Math.min(0.85, ny * 0.5 + Math.random() * 0.35);
        const angle = -Math.PI / 2 + (Math.random() - 0.4) * 1.7;
        const dist = (0.25 + Math.random() * 0.75) * h * 0.6;
        parts.push({
          x: nx * w, y: ny * h,
          c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
          r: 0.9 + lum * step * 0.45,
          t, dx: Math.cos(angle) * dist, dy: Math.sin(angle) * dist,
        });
      }
    }
    return parts;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** p: 0 = whole, 1 = gone. */
export function drawDust(ctx: CanvasRenderingContext2D, parts: Particle[], p: number) {
  const show = Math.min(1, p * 10);
  for (const q of parts) {
    const k = Math.max(0, Math.min(1, (p - q.t * 0.55) / (1 - q.t * 0.55)));
    const e = k * k * (3 - 2 * k);
    const a = show * (1 - e);
    if (a <= 0.01) continue;
    ctx.globalAlpha = a;
    ctx.fillStyle = q.c;
    ctx.fillRect(q.x + q.dx * e, q.y + q.dy * e, q.r, q.r);
  }
  ctx.globalAlpha = 1;
}
