/* Five original glass compositions, one per design step. Each has one small looping
   micro-animation (classes pa-* in globals.css). Labels are generic: no invented data. */
import { Bar, Check, Cursor, Glass, Label, Scene } from "./kit";

/* User research: interview transcript with a highlighted quote, a persona, clustered insights. */
function Research() {
  return (
    <Scene label="User research: interview notes, persona and insight clusters">
      <Glass x={60} y={80} w={300} h={250}>
        <Label x={22} y={36}>Interview · P3</Label>
        <circle cx="270" cy="31" r="5" fill="#ff3d7f" className="pa-pulse" />
        <Bar x={22} y={62} w={240} o={0.16} />
        <Bar x={22} y={80} w={210} o={0.16} />
        <rect x={18} y={100} width={250} height={26} rx={6} fill="url(#pa-ember)" fillOpacity="0.35" className="pa-highlight" />
        <Bar x={22} y={109} w={230} o={0.45} />
        <Bar x={22} y={140} w={220} o={0.16} />
        <Bar x={22} y={158} w={180} o={0.16} />
        <Bar x={22} y={176} w={200} o={0.16} />
        <g transform="translate(22 204)">
          {["Pain point", "Quote", "Need"].map((t, i) => (
            <g key={t} transform={`translate(${i * 86} 0)`}>
              <rect width="78" height="24" rx="12" fill="none" stroke="#fff" strokeOpacity="0.25" />
              <Label x={39} y={16} size={11} textAnchor="middle" o={0.6}>{t}</Label>
            </g>
          ))}
        </g>
      </Glass>
      <g className="pa-float">
        <Glass x={390} y={64} w={200} h={180}>
          <circle cx="50" cy="56" r="28" fill="url(#pa-ember)" />
          <circle cx="50" cy="48" r="10" fill="#161616" fillOpacity="0.55" />
          <path d="M32 72 Q50 56 68 72" fill="#161616" fillOpacity="0.55" />
          <Label x={92} y={50} size={15}>Persona</Label>
          <Bar x={92} y={62} w={80} h={6} o={0.18} />
          <Bar x={22} y={110} w={156} o={0.18} />
          <Bar x={22} y={128} w={120} o={0.12} />
          <Bar x={22} y={146} w={140} o={0.12} />
        </Glass>
      </g>
      <Glass x={330} y={276} w={260} h={140}>
        <Label x={22} y={32} size={13} o={0.55}>Synthesis</Label>
        {[[40, 70], [62, 88], [48, 104], [130, 72], [150, 92], [124, 100], [210, 80], [196, 104]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i < 3 ? 9 : 7} fill={i < 3 ? "url(#pa-ember)" : "#fff"} fillOpacity={i < 3 ? 1 : 0.25} className={i < 3 ? "pa-cluster" : undefined} style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </Glass>
    </Scene>
  );
}

/* Project documentation: a spec with a checklist ticking itself, plus a sitemap. */
function Documentation() {
  return (
    <Scene label="Project documentation: requirements checklist and sitemap">
      <g transform="translate(118 64)">
        <rect width="290" height="350" rx="22" fill="#fff" fillOpacity="0.03" stroke="#fff" strokeOpacity="0.1" />
      </g>
      <Glass x={96} y={84} w={300} h={340}>
        <Label x={24} y={38}>Requirements</Label>
        <rect x={210} y={22} width={66} height={24} rx={12} fill="none" stroke="#fff" strokeOpacity="0.25" />
        <Label x={243} y={39} size={11} textAnchor="middle" o={0.6}>v1</Label>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(24 ${70 + i * 48})`}>
            <Check x={0} y={0} on={false} />
            <Check x={0} y={0} className="pa-tick" style={{ animationDelay: `${i * 0.6}s` }} />
            <Bar x={32} y={2} w={180 - (i % 3) * 30} o={0.26} />
            <Bar x={32} y={17} w={120 - (i % 2) * 24} h={6} o={0.12} />
          </g>
        ))}
      </Glass>
      <g className="pa-float">
        <Glass x={380} y={120} w={210} h={200}>
          <Label x={20} y={34} size={13} o={0.55}>Sitemap</Label>
          <rect x={75} y={56} width={60} height={24} rx={8} fill="url(#pa-ember)" />
          <path d="M105 80 V98 M45 98 H165 M45 98 V112 M105 98 V112 M165 98 V112" stroke="#fff" strokeOpacity="0.35" fill="none" />
          {[20, 80, 140].map((x) => <rect key={x} x={x} y={112} width={50} height={22} rx={7} fill="none" stroke="#fff" strokeOpacity="0.3" />)}
          <path d="M45 134 V150 M30 150 H60" stroke="#fff" strokeOpacity="0.25" fill="none" />
          <rect x={20} y={150} width={24} height={16} rx={5} fill="none" stroke="#fff" strokeOpacity="0.25" />
          <rect x={48} y={150} width={24} height={16} rx={5} fill="none" stroke="#fff" strokeOpacity="0.25" />
        </Glass>
      </g>
    </Scene>
  );
}

/* Interface and design system: colour chips, type specimen, components. */
function Interface() {
  const chips = ["#2a282e", "#55535a", "#ff3d7f", "#ff6a1a"];
  return (
    <Scene label="Interface and design system: colours, type and components">
      <g transform="translate(80 140)">
        {chips.map((c, i) => (
          <g key={c} className="pa-chip" style={{ ["--r" as string]: `${(i - 3) * 9}deg`, transform: `rotate(${(i - 3) * 9}deg)`, transformOrigin: "60px 200px", animationDelay: `${i * 0.15}s` }}>
            <rect width="120" height="160" rx="16" fill="#1d1c21" stroke="#fff" strokeOpacity="0.25" filter="url(#pa-shadow)" />
            <rect x="12" y="12" width="96" height="96" rx="12" fill={c} />
            {i === 3 && <Label x={14} y={138} size={13} o={0.8}>#FF6A1A</Label>}
          </g>
        ))}
      </g>
      <Glass x={250} y={96} w={200} h={200} r={30}>
        <g stroke="#fff" strokeOpacity="0.12">
          <path d="M66 0 V200 M133 0 V200 M0 66 H200 M0 133 H200" />
        </g>
        <circle cx="100" cy="100" r="62" fill="none" stroke="#fff" strokeOpacity="0.16" strokeDasharray="4 5" />
        <circle cx="100" cy="100" r="38" fill="none" stroke="url(#pa-ember)" strokeWidth="10" pathLength={100} className="pa-draw-ring" />
        <rect x="134" y="94" width="10" height="10" fill="#fff" stroke="#111" />
      </Glass>
      <g className="pa-float">
        <Glass x={474} y={120} w={130} h={170}>
          <text x="18" y="72" fontFamily="var(--font-sans), Manrope, sans-serif" fontSize="54" fontWeight={500} fill="#f3f1ee">Aa</text>
          <Label x={18} y={98} size={12} o={0.55}>Manrope</Label>
          <Bar x={18} y={112} w={90} h={6} o={0.18} />
          <rect x={18} y={134} width={30} height={16} rx={8} fill="none" stroke="#fff" strokeOpacity="0.25" />
          {/* Toggle switch */}
          <rect x={58} y={134} width={52} height={16} rx={8} fill="url(#pa-ember)" />
          <circle cx={70} cy={142} r={6} fill="#161616" className="pa-toggle" />
        </Glass>
      </g>
      <Glass x={250} y={318} w={354} h={92}>
        <rect x={20} y={28} width={110} height={36} rx={8} fill="url(#pa-ember)" />
        <Label x={75} y={51} size={13} textAnchor="middle" fill="#161616" o={1} weight={600}>Button</Label>
        <rect x={142} y={28} width={96} height={36} rx={8} fill="none" stroke="#fff" strokeOpacity="0.35" />
        <Label x={190} y={51} size={13} textAnchor="middle" o={0.85}>Ghost</Label>
        <rect x={250} y={34} width={84} height={24} rx={12} fill="none" stroke="#fff" strokeOpacity="0.25" />
        <Label x={292} y={50} size={11} textAnchor="middle" o={0.6}>Tag</Label>
      </Glass>
    </Scene>
  );
}

/* Prototyping and testing: two linked screens, a click, a test task in progress. */
function Prototyping() {
  return (
    <Scene label="Prototyping and testing: linked screens and a test session">
      <Glass x={70} y={70} w={170} h={300} r={30}>
        <Bar x={65} y={14} w={40} h={6} o={0.25} />
        <rect x={16} y={40} width={138} height={96} rx={14} fill="url(#pa-ember-v)" />
        <Bar x={28} y={60} w={90} o={0.7} />
        <Bar x={28} y={78} w={60} h={6} o={0.5} />
        <Bar x={16} y={152} w={120} o={0.2} />
        <Bar x={16} y={170} w={90} h={6} o={0.12} />
        <rect x={16} y={236} width={138} height={40} rx={10} fill="#fff" fillOpacity="0.9" />
        <Label x={85} y={261} size={13} textAnchor="middle" fill="#161616" o={1} weight={600}>Continue</Label>
        <circle cx={110} cy={256} r={10} fill="#ff6a1a" fillOpacity="0.5" className="pa-ripple" />
      </Glass>
      {/* Prototype link */}
      <path d="M244 300 C 300 300, 300 160, 352 160" fill="none" stroke="url(#pa-ember)" strokeWidth="2" strokeDasharray="6 6" className="pa-flow" />
      <circle cx="352" cy="160" r="5" fill="#ff3d7f" />
      <Glass x={352} y={70} w={170} h={300} r={30}>
        <Bar x={65} y={14} w={40} h={6} o={0.25} />
        <Bar x={16} y={44} w={110} h={10} o={0.4} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(16 ${72 + i * 56})`}>
            <rect width="138" height="44" rx="10" fill="#fff" fillOpacity="0.05" stroke="#fff" strokeOpacity="0.18" />
            <circle cx="22" cy="22" r="10" fill={i === 0 ? "url(#pa-ember)" : "#fff"} fillOpacity={i === 0 ? 1 : 0.2} />
            <Bar x={42} y={14} w={70} o={0.25} />
            <Bar x={42} y={28} w={44} h={6} o={0.14} />
          </g>
        ))}
      </Glass>
      <g transform="translate(114 258)"><Cursor className="pa-click" /></g>
      <g className="pa-float">
        <Glass x={430} y={300} w={180} h={110}>
          <Label x={18} y={32} size={13} o={0.55}>Test session</Label>
          <Label x={18} y={60} size={15}>Task 3 of 5</Label>
          <rect x={18} y={76} width={144} height={8} rx={4} fill="#fff" fillOpacity="0.1" />
          <rect x={18} y={76} width={144} height={8} rx={4} fill="url(#pa-ember)" className="pa-progress" />
        </Glass>
      </g>
    </Scene>
  );
}

/* Launch: deploy bar filling, live badge, release notes, a send-off. */
function Launch() {
  return (
    <Scene label="Launch: deploying and going live">
      <Glass x={70} y={80} w={360} h={280}>
        <circle cx={24} cy={24} r={5} fill="#fff" fillOpacity="0.25" />
        <circle cx={42} cy={24} r={5} fill="#fff" fillOpacity="0.25" />
        <circle cx={60} cy={24} r={5} fill="#fff" fillOpacity="0.25" />
        <rect x={84} y={14} width={200} height={20} rx={10} fill="#fff" fillOpacity="0.06" />
        <rect x={20} y={52} width={320} height={130} rx={14} fill="url(#pa-ember-v)" />
        <Bar x={40} y={84} w={170} h={12} o={0.75} />
        <Bar x={40} y={106} w={120} h={8} o={0.5} />
        <rect x={40} y={134} width={70} height={24} rx={8} fill="#fff" fillOpacity="0.9" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={20 + i * 110} y={198} width={100} height={60} rx={10} fill="#fff" fillOpacity="0.05" stroke="#fff" strokeOpacity="0.16" />
        ))}
      </Glass>
      <g className="pa-float">
        <Glass x={400} y={70} w={190} h={120}>
          <Label x={20} y={34} size={13} o={0.55}>Deploy</Label>
          <rect x={20} y={56} width={150} height={10} rx={5} fill="#fff" fillOpacity="0.1" />
          <rect x={20} y={56} width={150} height={10} rx={5} fill="url(#pa-ember)" className="pa-progress" />
          <circle cx={30} cy={94} r={6} fill="#ff6a1a" className="pa-pulse" />
          <Label x={44} y={99} size={14}>Live</Label>
        </Glass>
      </g>
      <Glass x={420} y={230} w={170} h={150}>
        <Label x={20} y={34} size={13} o={0.55}>Release notes</Label>
        <Bar x={20} y={56} w={120} o={0.24} />
        <Bar x={20} y={74} w={100} h={6} o={0.14} />
        <Bar x={20} y={92} w={110} h={6} o={0.14} />
        <Bar x={20} y={110} w={80} h={6} o={0.14} />
      </Glass>
      {/* Send-off sparks */}
      {[[380, 60], [612, 210], [400, 400], [60, 400], [250, 50]].map(([cx, cy], i) => (
        <g key={i} className="pa-spark" style={{ animationDelay: `${i * 0.4}s`, transformOrigin: `${cx}px ${cy}px` }}>
          <path d={`M${cx} ${cy - 7} V${cy + 7} M${cx - 7} ${cy} H${cx + 7}`} stroke="url(#pa-ember)" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </Scene>
  );
}

export const ART = [Research, Documentation, Interface, Prototyping, Launch];
