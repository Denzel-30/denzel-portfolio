/**
 * Shared pieces for the "How I design" artwork: glass panels, bars, cursor.
 * All artwork is plain SVG (viewBox 640×480) so it scales cleanly and the
 * dust effect can rasterise it. Paint servers live in ART_DEFS, rendered once
 * on the page and copied into each SVG when it is rasterised.
 */
import type { CSSProperties, ReactNode, SVGProps } from "react";

export const ART_DEFS = `
<linearGradient id="pa-glass" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#ffffff" stop-opacity="0.10"/>
  <stop offset="1" stop-color="#ffffff" stop-opacity="0.03"/>
</linearGradient>
<linearGradient id="pa-stroke" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#ffffff" stop-opacity="0.38"/>
  <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.10"/>
  <stop offset="1" stop-color="#ffffff" stop-opacity="0.26"/>
</linearGradient>
<linearGradient id="pa-ember" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#ff6a1a"/>
  <stop offset="1" stop-color="#ff3d7f"/>
</linearGradient>
<linearGradient id="pa-ember-v" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#ff7a2e"/>
  <stop offset="1" stop-color="#c2410c" stop-opacity="0.55"/>
</linearGradient>
<radialGradient id="pa-glow" cx="0.5" cy="1" r="0.7">
  <stop offset="0" stop-color="#ff6a1a" stop-opacity="0.22"/>
  <stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/>
</radialGradient>
<pattern id="pa-dots" width="14" height="14" patternUnits="userSpaceOnUse">
  <circle cx="7" cy="7" r="0.9" fill="#ffffff" fill-opacity="0.09"/>
</pattern>
<filter id="pa-shadow" x="-30%" y="-30%" width="160%" height="160%">
  <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.55"/>
</filter>
<filter id="pa-soft" x="-50%" y="-50%" width="200%" height="200%">
  <feGaussianBlur stdDeviation="10"/>
</filter>
`;

/** Renders the shared paint servers once, hidden. */
export function ArtDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute" focusable="false">
      <defs dangerouslySetInnerHTML={{ __html: ART_DEFS }} />
    </svg>
  );
}

export const FONT = "var(--font-sans), Manrope, system-ui, sans-serif";
export const SERIF = "var(--font-serif), Georgia, serif";

/** Frame: dark ground with dots and a low ember glow. */
export function Scene({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 640 480" role="img" aria-label={label} className="pa-scene block size-full" data-art-svg>
      <rect width="640" height="480" rx="24" fill="#111014" />
      <rect width="640" height="480" rx="24" fill="url(#pa-dots)" />
      <rect width="640" height="480" rx="24" fill="url(#pa-glow)" />
      {children}
    </svg>
  );
}

type GlassProps = { x: number; y: number; w: number; h: number; r?: number; children?: ReactNode } & SVGProps<SVGGElement>;

/** A frosted glass card. Children are drawn in its local space (0,0 = top-left). */
export function Glass({ x, y, w, h, r = 22, children, ...g }: GlassProps) {
  return (
    <g transform={`translate(${x} ${y})`} {...g}>
      <rect width={w} height={h} rx={r} fill="#1b1a1f" fillOpacity="0.78" filter="url(#pa-shadow)" />
      <rect width={w} height={h} rx={r} fill="url(#pa-glass)" stroke="url(#pa-stroke)" strokeWidth="1.4" />
      {children}
    </g>
  );
}

export function Bar({ x, y, w, h = 8, fill = "#ffffff", o = 0.22, r, ...p }: { x: number; y: number; w: number; h?: number; fill?: string; o?: number; r?: number } & SVGProps<SVGRectElement>) {
  return <rect x={x} y={y} width={w} height={h} rx={r ?? h / 2} fill={fill} fillOpacity={o} {...p} />;
}

export function Label({ x, y, children, size = 15, o = 0.7, weight = 500, ...p }: { x: number; y: number; children: ReactNode; size?: number; o?: number; weight?: number } & SVGProps<SVGTextElement>) {
  return (
    <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight={weight} fill="#f3f1ee" fillOpacity={o} {...p}>
      {children}
    </text>
  );
}

/** Pointer cursor, tip at (0,0). */
export function Cursor(p: SVGProps<SVGGElement>) {
  return (
    <g {...p}>
      <path d="M0 0 L0 26 L7 19.5 L12 31 L17 28.8 L12 17.6 L21 17.6 Z" fill="#ffffff" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
    </g>
  );
}

export function Check({ x, y, on = true, className, style }: { x: number; y: number; on?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <g transform={`translate(${x} ${y})`}>
     <g className={className} style={style}>
      <rect width="18" height="18" rx="5" fill={on ? "url(#pa-ember)" : "none"} stroke="#ffffff" strokeOpacity={on ? 0 : 0.3} />
      <path d="M4.5 9.5 L8 13 L13.5 5.5" fill="none" stroke="#161616" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity={on ? 1 : 0} />
     </g>
    </g>
  );
}
