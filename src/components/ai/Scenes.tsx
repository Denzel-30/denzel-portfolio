/* Three futuristic scenes for "How I use AI". Plain SVG, viewBox 640×400.
   The resting state of every element is its final state; CSS keyframes
   (ai-* in globals.css) animate into it, so reduced motion shows the end. */
import type { CSSProperties, ReactNode } from "react";

const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
const SANS = "var(--font-sans), Manrope, system-ui, sans-serif";
const v = (o: Record<string, string | number>) => o as CSSProperties;

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={label} className="block size-full">
      <defs>
        <linearGradient id="ai-ember" x1="0" x2="1">
          <stop offset="0" stopColor="#ff6a1a" />
          <stop offset="1" stopColor="#ff3d7f" />
        </linearGradient>
        <linearGradient id="ai-beam" x1="0" x2="1">
          <stop offset="0" stopColor="#ff6a1a" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ff6a1a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff6a1a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ai-floor" cx="0.5" cy="1" r="0.8">
          <stop offset="0" stopColor="#ff6a1a" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ff6a1a" stopOpacity="0" />
        </radialGradient>
        <filter id="ai-glow" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      {/* Perspective grid floor */}
      <rect width="640" height="400" fill="url(#ai-floor)" />
      <g stroke="#ffffff" strokeOpacity="0.06">
        {Array.from({ length: 13 }, (_, i) => <path key={`r${i}`} d={`M${320 + (i - 6) * 26} 250 L${320 + (i - 6) * 150} 420`} />)}
        {[262, 282, 312, 356].map((y) => <path key={y} d={`M0 ${y} H640`} />)}
      </g>
      {children}
    </svg>
  );
}

function Chip({ x, y, w = 92, o = 1, children }: { x: number; y: number; w?: number; o?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <rect width={w} height="30" rx="8" fill="#1b1a1f" fillOpacity="0.9" stroke="#ffffff" strokeOpacity="0.16" />
      {children ?? (
        <>
          <rect x="10" y="10" width={w * 0.55} height="4" rx="2" fill="#fff" fillOpacity="0.4" />
          <rect x="10" y="18" width={w * 0.35} height="3" rx="1.5" fill="#fff" fillOpacity="0.2" />
        </>
      )}
    </g>
  );
}

/* 1. Messy notes: scattered fragments snap into three clusters; I pick the one that matters. */
const COLS = [120, 274, 428];
const SCATTER = [
  [-70, -40, -18], [140, 60, 14], [210, -50, 9], [-40, 110, -12], [60, -90, 20],
  [-120, 70, 8], [180, 20, -16], [-10, -120, 11], [90, 130, -9], [-150, -20, 16],
  [30, 50, -22], [150, -110, 7],
];
export function NotesScene() {
  return (
    <Frame label="AI sorts scattered notes into clusters, then I choose the one that matters">
      {COLS.map((x, c) => (
        <g key={c}>
          <text x={x + 46} y={64} textAnchor="middle" fontFamily={MONO} fontSize="11" letterSpacing="1.5" fill={c === 1 ? "#ff6a1a" : "#ffffff"} fillOpacity={c === 1 ? 1 : 0.4} className="ai-in" style={v({ "--d": "1.3s" })}>
            {`[THEME ${"ABC"[c]}]`}
          </text>
          {c === 1 && <rect x={x - 12} y={78} width={116} height={176} rx="14" fill="#ff6a1a" fillOpacity="0.06" stroke="url(#ai-ember)" strokeWidth="1.5" className="ai-pick" />}
          {[0, 1, 2, 3].map((r) => {
            const i = c * 4 + r;
            const [fx, fy, fr] = SCATTER[i];
            return (
              <g key={r} className="ai-sort" style={v({ "--fx": `${fx}px`, "--fy": `${fy}px`, "--fr": `${fr}deg`, "--d": `${0.25 + i * 0.04}s` })}>
                <Chip x={x} y={90 + r * 40} />
              </g>
            );
          })}
        </g>
      ))}
      {/* Scanning beam */}
      <rect x="-80" y="70" width="80" height="200" fill="url(#ai-beam)" className="ai-scan" />
      {/* My cursor picks the cluster */}
      <g className="ai-cursor" style={v({ "--cx": "200px", "--cy": "140px" })}>
        <g transform="translate(330 212)">
          <path d="M0 0 L0 24 L6.5 18 L11 28.5 L15.6 26.5 L11 16.3 L19.4 16.3 Z" fill="#fff" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
          <g transform="translate(18 30)">
            <rect width="64" height="20" rx="10" fill="url(#ai-ember)" />
            <text x="32" y="14" textAnchor="middle" fontFamily={SANS} fontSize="11" fontWeight="600" fill="#161616">Me</text>
          </g>
        </g>
      </g>
      <g transform="translate(70 330)" className="ai-in" style={v({ "--d": "0.1s" })}>
        <circle cx="5" cy="-4" r="4" fill="#ff6a1a" className="ai-blink" />
        <text x="16" y="0" fontFamily={MONO} fontSize="11" letterSpacing="1.2" fill="#fff" fillOpacity="0.5">AI · CLUSTERING NOTES</text>
      </g>
    </Frame>
  );
}

/* 2. Edge cases: a flow is scanned, and the edge cases branch out of it. */
const EDGES = [
  { x: 120, y: 70, label: "Empty state", from: 160 },
  { x: 300, y: 58, label: "Slow network", from: 320 },
  { x: 470, y: 76, label: "Error", from: 480 },
  { x: 90, y: 302, label: "Long names", from: 160 },
  { x: 260, y: 312, label: "No permission", from: 320 },
  { x: 450, y: 300, label: "Expired session", from: 480 },
];
export function EdgesScene() {
  return (
    <Frame label="AI scans a user flow and lists the edge cases around it">
      {/* Radar sweep */}
      <g transform="translate(320 190)">
        <circle r="150" fill="none" stroke="#ffffff" strokeOpacity="0.06" />
        <circle r="100" fill="none" stroke="#ffffff" strokeOpacity="0.06" />
        <g className="ai-radar">
          <path d="M0 0 L150 0 A150 150 0 0 0 129.9 -75 Z" fill="url(#ai-beam)" />
        </g>
      </g>
      {/* Main flow */}
      <path d="M160 190 H480" stroke="url(#ai-ember)" strokeWidth="2" className="ai-flow" pathLength={1} />
      {[160, 320, 480].map((x, i) => (
        <g key={x} transform={`translate(${x} 190)`}>
          <circle r="22" fill="#1b1a1f" stroke="#ffffff" strokeOpacity="0.3" />
          <circle r="7" fill={i === 2 ? "url(#ai-ember)" : "#ffffff"} fillOpacity={i === 2 ? 1 : 0.7} />
          <text y="44" textAnchor="middle" fontFamily={SANS} fontSize="12" fill="#fff" fillOpacity="0.55">{["Start", "Step", "Done"][i]}</text>
        </g>
      ))}
      {EDGES.map((e, i) => (
        <g key={e.label} className="ai-edge" style={v({ "--d": `${0.9 + i * 0.28}s` })}>
          <path d={`M${e.from} ${e.y < 190 ? 168 : 212} L${e.x + 55} ${e.y < 190 ? e.y + 30 : e.y}`} stroke="#ff6a1a" strokeOpacity="0.5" strokeDasharray="3 4" fill="none" />
          <g transform={`translate(${e.x} ${e.y})`}>
            <rect width={e.label.length * 6.4 + 42} height="30" rx="15" fill="#1b1a1f" fillOpacity="0.95" stroke="url(#ai-ember)" />
            <circle cx="16" cy="15" r="4" fill="#ff6a1a" className="ai-blink" />
            <text x="28" y="19.5" fontFamily={SANS} fontSize="11.5" fontWeight="500" fill="#f3f1ee">{e.label}</text>
          </g>
        </g>
      ))}
      <g transform="translate(24 30)" className="ai-in" style={v({ "--d": "0.1s" })}>
        <circle cx="5" cy="-4" r="4" fill="#ff6a1a" className="ai-blink" />
        <text x="16" y="0" fontFamily={MONO} fontSize="11" letterSpacing="1.2" fill="#fff" fillOpacity="0.5">AI · SCANNING FLOW</text>
      </g>
    </Frame>
  );
}

/* 3. Final call: AI offers options; the decision locks to me.
   Geometry is shared so the connector always meets the chip edge and the lock
   ring exactly (the SVG scales as one, so this holds at every viewport). */
const CHIP_X = 56, CHIP_W = 150, CHIP_H = 30, NUDGE = 14, ROW0 = 118, GAP = 52;
const CY = ROW0 + GAP + CHIP_H / 2; // centre line of Option B = centre of the lock
const LOCK_X = 440, LOCK_R = 50;
const LINK_FROM = CHIP_X + NUDGE + CHIP_W; // Option B's right edge once nudged
const LINK_TO = LOCK_X - LOCK_R; // outer edge of the lock ring
// Border trace: two halves start at the chip's left middle and meet at the right middle, where the link begins.
const R = 8, W = CHIP_W, H = CHIP_H, M = CHIP_H / 2;
const TRACE_TOP = `M0 ${M} V${R} A${R} ${R} 0 0 1 ${R} 0 H${W - R} A${R} ${R} 0 0 1 ${W} ${R} V${M}`;
const TRACE_BOT = `M0 ${M} V${H - R} A${R} ${R} 0 0 0 ${R} ${H} H${W - R} A${R} ${R} 0 0 0 ${W} ${H - R} V${M}`;

export function CallScene() {
  return (
    <Frame label="AI offers options, and I make the final decision">
      {/* AI options */}
      {["Option A", "Option B", "Option C"].map((t, i) => (
        <g key={t} className={i === 1 ? "ai-opt ai-opt-win" : "ai-opt ai-opt-lose"} style={v({ "--d": `${0.2 + i * 0.15}s` })}>
          <Chip x={CHIP_X} y={ROW0 + i * GAP} w={CHIP_W}>
            <text x="14" y="19.5" fontFamily={SANS} fontSize="12" fontWeight="500" fill="#f3f1ee">{t}</text>
            <text x="136" y="19.5" textAnchor="end" fontFamily={MONO} fontSize="10" fill="#fff" fillOpacity="0.4">AI</text>
          </Chip>
          {i === 1 && (
            <g transform={`translate(${CHIP_X} ${ROW0 + i * GAP})`} fill="none">
              <rect width={W} height={H} rx={R} stroke="url(#ai-ember)" strokeWidth="6" strokeOpacity="0.35" filter="url(#ai-glow)" className="ai-chosen-glow" />
              <path d={TRACE_TOP} stroke="url(#ai-ember)" strokeWidth="1.5" pathLength={1} className="ai-trace" />
              <path d={TRACE_BOT} stroke="url(#ai-ember)" strokeWidth="1.5" pathLength={1} className="ai-trace" />
            </g>
          )}
        </g>
      ))}
      {/* A flat line has a zero-height box, so its gradient must use user space */}
      <linearGradient id="ai-link-grad" gradientUnits="userSpaceOnUse" x1={LINK_FROM} x2={LINK_TO} y1={CY} y2={CY}>
        <stop offset="0" stopColor="#ff3d7f" />
        <stop offset="1" stopColor="#ff6a1a" />
      </linearGradient>
      <path d={`M${LINK_FROM} ${CY} H${LINK_TO}`} stroke="url(#ai-link-grad)" strokeWidth="2" fill="none" pathLength={1} className="ai-link" />
      {/* HUD lock */}
      <g transform={`translate(${LOCK_X} ${CY})`}>
        <circle r="92" fill="none" stroke="#ffffff" strokeOpacity="0.08" />
        <g className="ai-spin"><circle r="80" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeDasharray="2 10" /></g>
        <g className="ai-spin-r"><circle r="66" fill="none" stroke="url(#ai-ember)" strokeWidth="2" strokeDasharray="60 40 20 40" /></g>
        <circle r={LOCK_R} fill="#161519" stroke="#ffffff" strokeOpacity="0.15" />
        {/* Starts at 9 o'clock, where the link arrives */}
        <path d={`M${-LOCK_R} 0 A${LOCK_R} ${LOCK_R} 0 1 1 ${LOCK_R} 0 A${LOCK_R} ${LOCK_R} 0 1 1 ${-LOCK_R} 0`} fill="none" stroke="url(#ai-ember)" strokeWidth="3" pathLength={1} className="ai-lock" />
        <path d="M-15 1 L-4 12 L17 -11" fill="none" stroke="#ff6a1a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="ai-check" />
        <g className="ai-in" style={v({ "--d": "3s" })}>
          <text y="122" textAnchor="middle" fontFamily={MONO} fontSize="11" letterSpacing="1.5" fill="#ff6a1a">DECIDED BY DESIGNER</text>
        </g>
      </g>
      <g transform="translate(56 92)" className="ai-in" style={v({ "--d": "0.1s" })}>
        <circle cx="5" cy="-4" r="4" fill="#ff6a1a" className="ai-blink" />
        <text x="16" y="0" fontFamily={MONO} fontSize="11" letterSpacing="1.2" fill="#fff" fillOpacity="0.5">AI · SUGGESTIONS</text>
      </g>
    </Frame>
  );
}
