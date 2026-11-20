import type { SchoolSigilKey } from "@/components/anw/schools";

/**
 * The Campus as a sanctuary: a walled herb garden, a glasshouse, stone
 * cottages with warm windows, a library cottage (the Reading Room) at the
 * heart, a pond with the moon in it, willows and old oaks, and gravel paths
 * lit by soft lanterns. Dusk mist, fireflies, students walking slowly and
 * sitting on benches.
 *
 * Pure SVG + CSS animation. Every moving part uses an anw-* class, so the
 * whole scene stands still under prefers-reduced-motion.
 */

export type CampusPlaceKey = SchoolSigilKey | "reading-room";

export const CAMPUS_PLACES: {
  key: CampusPlaceKey;
  numeral: string;
  label: string;
  place: string;
  /** Anchor for labels and the selection glow. */
  x: number;
  y: number;
}[] = [
  { key: "herbal", numeral: "I", label: "I · HERB GARDEN", place: "The walled herb garden", x: 318, y: 560 },
  { key: "tcm", numeral: "II", label: "II · POND PAVILION", place: "The pond pavilion", x: 1010, y: 640 },
  { key: "homeopathy", numeral: "III", label: "III · GLASSHOUSE", place: "The glasshouse", x: 862, y: 368 },
  { key: "functional", numeral: "IV", label: "IV · PHYSIC COTTAGE", place: "The physic cottage", x: 300, y: 356 },
  { key: "practice", numeral: "V", label: "V · CONSULTING COTTAGE", place: "The consulting cottage", x: 132, y: 700 },
  { key: "enterprise", numeral: "VI", label: "VI · ORCHARD HOUSE", place: "The orchard house", x: 1080, y: 486 },
  { key: "reading-room", numeral: "", label: "THE READING ROOM", place: "The Reading Room", x: 600, y: 462 },
];

const LIT = "#F0D58C";
const DARK_PANE = "#16261D";
const STONE = "#2B3A30";
const ROOF = "#1B2A22";
const TRIM = "#D9B565";

/** Turn a 0..1 progress fraction into a lit/unlit pattern for n windows. */
function litPattern(n: number, fraction: number | undefined, fallback: number[]): boolean[] {
  if (fraction === undefined) return Array.from({ length: n }, (_, i) => fallback.includes(i));
  const count = Math.round(Math.max(0, Math.min(1, fraction)) * n);
  return Array.from({ length: n }, (_, i) => i < count);
}

function Window({ x, y, w = 12, h = 16, lit, arch = false }: { x: number; y: number; w?: number; h?: number; lit: boolean; arch?: boolean }) {
  const d = arch
    ? `M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z`
    : `M${x} ${y}h${w}v${h}h${-w}z`;
  return (
    <g>
      {lit && <ellipse className="anw-breath-slow" cx={x + w / 2} cy={y + h / 2} rx={w * 1.6} ry={h * 1.2} fill="url(#cs-window-glow)" />}
      <path d={d} fill={lit ? LIT : DARK_PANE} stroke={TRIM} strokeOpacity={lit ? 0.6 : 0.25} strokeWidth="0.8" />
      <path d={`M${x + w / 2} ${y + (arch ? w / 2 : 0)} V${y + h} M${x} ${y + h * 0.55} H${x + w}`} stroke={lit ? "#B8913E" : "#24382C"} strokeWidth="0.8" />
    </g>
  );
}

function Oak({ x, y, s = 1, tone = "#13261B" }: { x: number; y: number; s?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-5 0 C-4 -18 -6 -30 -2 -44 L4 -44 C6 -30 5 -16 6 0 Z" fill="#1A140E" />
      <g fill={tone}>
        <circle cx="-26" cy="-58" r="24" />
        <circle cx="22" cy="-60" r="26" />
        <circle cx="0" cy="-80" r="28" />
        <circle cx="-8" cy="-48" r="20" />
        <circle cx="14" cy="-44" r="18" />
      </g>
      <g fill="#F7F2E4" fillOpacity="0.05">
        <circle cx="10" cy="-88" r="14" />
        <circle cx="30" cy="-66" r="10" />
      </g>
    </g>
  );
}

function Willow({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const strands = Array.from({ length: 16 }, (_, i) => -46 + i * 6.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-5 0 C-3 -22 -8 -44 -2 -70 L5 -70 C3 -44 6 -22 6 0 Z" fill="#1A140E" />
      <path d="M-46 -62 C-40 -96 40 -100 50 -62 C30 -74 -26 -74 -46 -62 Z" fill="#1E3826" />
      <g className="anw-sway" style={{ animationDelay: `${(x % 7) * 0.4}s` }}>
        {strands.map((dx, i) => {
          const top = -78 + Math.abs(dx) * 0.28;
          const len = 52 + ((i * 7) % 18);
          return (
            <path
              key={dx}
              d={`M${dx * 0.6} ${top} C${dx * 0.9} ${top + 14} ${dx * 1.05} ${top + len * 0.6} ${dx * 1.08 + (i % 2 ? 2 : -2)} ${top + len}`}
              stroke={i % 3 === 0 ? "#2E5236" : i % 3 === 1 ? "#24452D" : "#1E3A26"}
              strokeWidth="3.4"
              strokeLinecap="round"
              fill="none"
            />
          );
        })}
      </g>
    </g>
  );
}

function Lantern({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g>
      <circle className="anw-breath" cx={x} cy={y - 16} r="18" fill="url(#cs-lantern-glow)" style={{ animationDelay: `${delay}s` }} />
      <path d={`M${x} ${y} V${y - 12}`} stroke="#0E0A06" strokeWidth="1.6" />
      <rect x={x - 3} y={y - 19} width="6" height="7" fill={LIT} stroke="#0E0A06" strokeWidth="0.8" />
      <path d={`M${x - 4} ${y - 19} L${x} ${y - 23} L${x + 4} ${y - 19} Z`} fill="#0E0A06" />
    </g>
  );
}

function Person({ x, y, coat, skin = "#C99A6E", hair = "#2A1A10", book = false, seated = false, s = 1 }: { x: number; y: number; coat: string; skin?: string; hair?: string; book?: boolean; seated?: boolean; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {seated ? (
        <path d="M-4 -12 L4 -11 L5 0 M2 -12 L10 -11 L11 0" stroke="#0E0A06" strokeWidth="3" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M-5 0 L-6 -12 M5 0 L6 -12" stroke="#0E0A06" strokeWidth="3" strokeLinecap="round" />
      )}
      <path d="M-7 -12 L-6 -28 Q0 -32 6 -28 L7 -12 Z" fill={coat} />
      <circle cx="0" cy="-35" r="5" fill={skin} />
      <path d="M-5 -36 Q0 -43 5 -36 Q0 -39 -5 -36 Z" fill={hair} />
      {book && <rect x="5" y="-24" width="5" height="7" fill="#A8582E" />}
    </g>
  );
}

function Bench({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 22} y={y - 10} width="44" height="3" fill="#3A281A" />
      <rect x={x - 22} y={y - 18} width="44" height="3" fill="#3A281A" />
      <path d={`M${x - 18} ${y - 7} V${y} M${x + 18} ${y - 7} V${y}`} stroke="#2A1C12" strokeWidth="2.5" />
    </g>
  );
}

function Cottage({
  x,
  y,
  w,
  h,
  roofH,
  windows,
  door = true,
  chimney = true,
  arch = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  roofH: number;
  windows: { x: number; y: number; w?: number; h?: number; lit: boolean; arch?: boolean }[];
  door?: boolean;
  chimney?: boolean;
  arch?: boolean;
}) {
  const left = x - w / 2;
  const top = y - h;
  return (
    <g>
      {chimney && (
        <g>
          <rect x={left + w * 0.72} y={top - roofH * 0.85} width={w * 0.08} height={roofH * 0.6} fill={STONE} />
          <g fill="#F7F2E4" fillOpacity="0.08">
            <circle className="anw-steam" cx={left + w * 0.76} cy={top - roofH * 0.95} r="5" />
            <circle className="anw-steam" cx={left + w * 0.77} cy={top - roofH * 0.95} r="6" style={{ animationDelay: "1.5s" }} />
            <circle className="anw-steam" cx={left + w * 0.75} cy={top - roofH * 0.95} r="4" style={{ animationDelay: "3s" }} />
          </g>
        </g>
      )}
      <rect x={left} y={top} width={w} height={h} fill={STONE} />
      {/* stone coursing */}
      <g stroke="#223027" strokeWidth="0.8">
        {Array.from({ length: Math.floor(h / 9) }, (_, i) => (
          <path key={i} d={`M${left} ${top + 9 * (i + 1)} H${left + w}`} strokeDasharray={i % 2 ? "14 3" : "9 3"} />
        ))}
      </g>
      <path
        d={
          arch
            ? `M${left - 8} ${top + 2} Q${x} ${top - roofH * 1.25} ${left + w + 8} ${top + 2} Z`
            : `M${left - 8} ${top + 2} L${x} ${top - roofH} L${left + w + 8} ${top + 2} Z`
        }
        fill={ROOF}
      />
      <path
        d={
          arch
            ? `M${left - 8} ${top + 2} Q${x} ${top - roofH * 1.25} ${left + w + 8} ${top + 2}`
            : `M${left - 8} ${top + 2} L${x} ${top - roofH} L${left + w + 8} ${top + 2}`
        }
        stroke={TRIM}
        strokeOpacity="0.28"
        fill="none"
      />
      {windows.map((win, i) => (
        <Window key={i} {...win} />
      ))}
      {door && (
        <g>
          <path d={`M${x - 7} ${y} V${y - 18} A7 7 0 0 1 ${x + 7} ${y - 18} V${y} Z`} fill="#2A1C12" stroke={TRIM} strokeOpacity="0.35" strokeWidth="0.8" />
          <circle cx={x + 4} cy={y - 9} r="0.9" fill={TRIM} />
        </g>
      )}
      {/* ivy */}
      <g fill="#24402B">
        <circle cx={left + 4} cy={top + 10} r="5" />
        <circle cx={left + 2} cy={top + 20} r="6" />
        <circle cx={left + 6} cy={top + 30} r="4" />
        <circle cx={left + w - 3} cy={y - 6} r="6" />
      </g>
    </g>
  );
}

export default function CampusScene({
  lit,
  selected,
  onSelect,
  showLabels = true,
  youAreHere = true,
  className,
  title = "The Academy grounds at dusk",
  description = "An illustrated garden sanctuary at dusk. A stone library cottage, the Reading Room, sits at the heart. Around it, along winding gravel paths lit by lanterns: a walled herb garden, a physic cottage, a glasshouse, an orchard house, a pond with a small pavilion and a willow, and a consulting cottage. Mist lies low, fireflies drift, and a few students walk slowly or sit on benches.",
}: {
  /** Progress per school, 0..1. Lit windows show lessons completed. */
  lit?: Partial<Record<SchoolSigilKey, number>>;
  selected?: CampusPlaceKey | null;
  onSelect?: (key: CampusPlaceKey) => void;
  showLabels?: boolean;
  youAreHere?: boolean;
  className?: string;
  title?: string;
  description?: string;
}) {
  const sel = CAMPUS_PLACES.find((p) => p.key === selected);

  const herbalLit = litPattern(4, lit?.herbal, [0, 2]);
  const tcmLit = litPattern(2, lit?.tcm, [0]);
  const homeoLit = litPattern(6, lit?.homeopathy, [0, 1, 2, 3]);
  const functionalLit = litPattern(3, lit?.functional, [1]);
  const practiceLit = litPattern(3, lit?.practice, [0, 2]);
  const enterpriseLit = litPattern(3, lit?.enterprise, [0]);

  const placeProps = (key: CampusPlaceKey, name: string) =>
    onSelect
      ? {
          role: "button" as const,
          tabIndex: 0,
          "aria-label": `${name}${selected === key ? " (selected)" : ""}`,
          "aria-pressed": selected === key,
          onClick: () => onSelect(key),
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(key);
            }
          },
          style: { cursor: "pointer", outline: "none" },
          className: "cs-place",
        }
      : {};

  return (
    <svg
      viewBox="0 0 1200 760"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
      role={onSelect ? "group" : "img"}
      aria-labelledby="cs-title cs-desc"
    >
      <title id="cs-title">{title}</title>
      <desc id="cs-desc">{description}</desc>
      <defs>
        <linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060C09" />
          <stop offset="0.55" stopColor="#0E1C15" />
          <stop offset="1" stopColor="#1B3326" />
        </linearGradient>
        <linearGradient id="cs-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#152B1E" />
          <stop offset="1" stopColor="#0C1A12" />
        </linearGradient>
        <radialGradient id="cs-moon-glow">
          <stop offset="0" stopColor="#F7F2E4" stopOpacity="0.4" />
          <stop offset="1" stopColor="#F7F2E4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cs-window-glow">
          <stop offset="0" stopColor="#F0D58C" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F0D58C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cs-lantern-glow">
          <stop offset="0" stopColor="#F0D58C" stopOpacity="0.6" />
          <stop offset="1" stopColor="#F0D58C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cs-sel-glow">
          <stop offset="0" stopColor="#F0D58C" stopOpacity="0.32" />
          <stop offset="1" stopColor="#F0D58C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cs-heart-glow">
          <stop offset="0" stopColor="#F0D58C" stopOpacity="0.22" />
          <stop offset="1" stopColor="#F0D58C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cs-pond" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1A1A" />
          <stop offset="1" stopColor="#10262A" />
        </linearGradient>
        <linearGradient id="cs-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0D58C" stopOpacity="0.45" />
          <stop offset="1" stopColor="#D9B565" stopOpacity="0.18" />
        </linearGradient>
        <filter id="cs-soft" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <style>{`
          .cs-place:focus-visible .cs-focus { stroke: #F0D58C; stroke-width: 2; stroke-dasharray: 4 4; }
          @keyframes csWalkA { 0% { transform: translate(0,0); opacity: 0 } 6% { opacity: 1 } 94% { opacity: 1 } 100% { transform: translate(150px,-52px); opacity: 0 } }
          @keyframes csWalkB { 0% { transform: translate(0,0); opacity: 0 } 6% { opacity: 1 } 94% { opacity: 1 } 100% { transform: translate(-170px,96px); opacity: 0 } }
          @keyframes csWalkC { 0% { transform: translate(0,0); opacity: 0 } 6% { opacity: 1 } 94% { opacity: 1 } 100% { transform: translate(180px,70px); opacity: 0 } }
          .cs-walk-a { animation: csWalkA 64s linear infinite; }
          .cs-walk-b { animation: csWalkB 72s linear infinite; animation-delay: 9s; }
          .cs-walk-c { animation: csWalkC 80s linear infinite; animation-delay: 22s; }
          @media (prefers-reduced-motion: reduce) { .cs-walk-a, .cs-walk-b, .cs-walk-c { animation: none; } }
        `}</style>
      </defs>

      {/* ── Sky ─────────────────────────────────────────────── */}
      <rect width="1200" height="760" fill="url(#cs-sky)" />
      <g fill="#F7F2E4">
        {[
          [90, 60, 1.2, 0],
          [210, 120, 0.9, 1.2],
          [340, 40, 1.4, 2.1],
          [470, 96, 0.8, 0.6],
          [560, 30, 1.1, 3.2],
          [690, 110, 0.9, 1.8],
          [760, 50, 1.3, 2.6],
          [880, 140, 0.8, 0.3],
          [1160, 70, 1.2, 1.1],
          [1110, 170, 0.8, 2.9],
          [40, 180, 0.9, 3.5],
          [620, 170, 0.7, 2.2],
        ].map(([cx, cy, r, d]) => (
          <circle key={`${cx}-${cy}`} className="anw-twinkle" cx={cx} cy={cy} r={r} style={{ animationDelay: `${d}s` }} />
        ))}
      </g>
      <circle cx="1000" cy="104" r="90" fill="url(#cs-moon-glow)" />
      <circle cx="1000" cy="104" r="30" fill="#F4EEDC" />
      <circle cx="990" cy="96" r="5" fill="#E2DAC4" />
      <circle cx="1010" cy="114" r="4" fill="#E2DAC4" />
      {/* drifting cloud */}
      <g className="anw-drift-slow" filter="url(#cs-soft)" fill="#F7F2E4" fillOpacity="0.06">
        <ellipse cx="860" cy="150" rx="140" ry="12" />
        <ellipse cx="930" cy="138" rx="80" ry="10" />
        <ellipse cx="300" cy="90" rx="120" ry="9" />
      </g>

      {/* ── Hills and far trees ─────────────────────────────── */}
      <path d="M0 270 C140 220 260 236 380 250 C520 266 600 214 760 222 C900 230 1020 260 1200 236 V760 H0 Z" fill="#0F2017" />
      <g fill="#122619">
        {[30, 80, 140, 190, 250, 420, 470, 520, 700, 760, 820, 940, 990, 1050, 1110, 1170].map((cx, i) => (
          <circle key={cx} cx={cx} cy={262 + (i % 3) * 6} r={22 + (i % 4) * 5} />
        ))}
      </g>
      <path d="M0 300 C200 280 360 296 520 300 C700 304 860 284 1200 296 V760 H0 Z" fill="url(#cs-ground)" />

      {/* heart glow around the Reading Room */}
      <ellipse className="anw-breath-slow" cx="600" cy="400" rx="260" ry="150" fill="url(#cs-heart-glow)" />

      {/* ── Mist (far) ─────────────────────────────────────── */}
      <g className="anw-drift" filter="url(#cs-soft)" fill="#C9D8C8" fillOpacity="0.07">
        <ellipse cx="300" cy="320" rx="260" ry="18" />
        <ellipse cx="900" cy="300" rx="300" ry="16" />
      </g>

      {/* ── Gravel paths ───────────────────────────────────── */}
      <g fill="none" strokeLinecap="round">
        <g stroke="#3B4A3B" strokeWidth="16" strokeOpacity="0.85">
          <path d="M600 470 C590 520 520 540 440 560 C380 576 360 590 330 610" />
          <path d="M600 470 C640 520 760 540 860 560 C930 574 970 590 1000 620" />
          <path d="M600 470 C560 440 470 420 400 400 C360 390 330 380 306 362" />
          <path d="M600 470 C650 440 760 410 820 390 C840 384 852 378 862 372" />
          <path d="M600 470 C700 470 860 470 960 476 C1010 480 1040 484 1060 488" />
          <path d="M440 560 C330 600 230 640 150 700" />
          <path d="M600 470 C600 560 610 660 640 760" />
        </g>
        <g stroke="#7E8A72" strokeWidth="2" strokeOpacity="0.25" strokeDasharray="1 7">
          <path d="M600 470 C590 520 520 540 440 560 C380 576 360 590 330 610" />
          <path d="M600 470 C640 520 760 540 860 560 C930 574 970 590 1000 620" />
          <path d="M600 470 C560 440 470 420 400 400 C360 390 330 380 306 362" />
          <path d="M600 470 C650 440 760 410 820 390 C840 384 852 378 862 372" />
          <path d="M600 470 C700 470 860 470 960 476 C1010 480 1040 484 1060 488" />
          <path d="M440 560 C330 600 230 640 150 700" />
          <path d="M600 470 C600 560 610 660 640 760" />
        </g>
      </g>

      {/* ── IV · Physic cottage (back left) ─────────────────── */}
      <g {...placeProps("functional", "IV · The physic cottage, School of Functional Wellness")}>
        {selected === "functional" && <ellipse cx="300" cy="330" rx="110" ry="70" fill="url(#cs-sel-glow)" />}
        <Oak x={210} y={350} s={0.75} />
        <Cottage
          x={300}
          y={352}
          w={92}
          h={46}
          roofH={34}
          windows={[
            { x: 262, y: 322, lit: functionalLit[0] },
            { x: 318, y: 322, lit: functionalLit[1] },
            { x: 290, y: 287, w: 18, h: 10, lit: functionalLit[2] },
          ]}
        />
        <rect className="cs-focus" x="236" y="270" width="128" height="96" fill="none" />
      </g>

      {/* ── III · Glasshouse (back right) ────────────────────── */}
      <g {...placeProps("homeopathy", "III · The glasshouse, School of Homeopathic Studies")}>
        {selected === "homeopathy" && <ellipse cx="862" cy="340" rx="140" ry="80" fill="url(#cs-sel-glow)" />}
        <Oak x={980} y={372} s={0.85} tone="#11241A" />
        {/* brick plinth */}
        <rect x="782" y="356" width="160" height="14" fill="#3A281A" />
        {/* glass body */}
        <rect x="786" y="314" width="152" height="42" fill="url(#cs-glass)" stroke={TRIM} strokeOpacity="0.55" />
        <path d="M786 314 Q862 262 938 314 Z" fill="url(#cs-glass)" stroke={TRIM} strokeOpacity="0.55" />
        {/* glazing bars */}
        <g stroke={TRIM} strokeOpacity="0.45" strokeWidth="0.8">
          {homeoLit.map((on, i) => (
            <rect key={i} x={790 + i * 24.5} y="318" width="22" height="34" fill={on ? "#F0D58C" : "#1B2E24"} fillOpacity={on ? 0.35 : 0.6} />
          ))}
          <path d="M862 280 V314 M824 290 L826 314 M900 290 L898 314 M806 302 L808 314 M918 302 L916 314" />
        </g>
        {/* plants inside */}
        <g fill="#1E3A26">
          <circle cx="806" cy="348" r="7" />
          <circle cx="836" cy="344" r="9" />
          <circle cx="872" cy="346" r="8" />
          <circle cx="906" cy="343" r="10" />
          <circle cx="928" cy="348" r="6" />
        </g>
        <circle className="anw-breath" cx="862" cy="330" r="70" fill="url(#cs-window-glow)" opacity="0.5" />
        <rect x="852" y="334" width="20" height="22" fill="#2A1C12" stroke={TRIM} strokeOpacity="0.35" strokeWidth="0.8" />
        <rect className="cs-focus" x="772" y="262" width="180" height="114" fill="none" />
      </g>

      {/* ── The Reading Room: the library cottage at the heart ── */}
      <g {...placeProps("reading-room", "The Reading Room, the library cottage at the heart of the garden")}>
        {selected === "reading-room" && <ellipse cx="600" cy="420" rx="170" ry="100" fill="url(#cs-sel-glow)" />}
        <Cottage
          x={600}
          y={468}
          w={200}
          h={88}
          roofH={62}
          windows={[
            { x: 520, y: 412, w: 16, h: 26, lit: true },
            { x: 664, y: 412, w: 16, h: 26, lit: true },
            { x: 586, y: 340, w: 28, h: 18, lit: true },
          ]}
          door={false}
        />
        {/* the great arched reading window */}
        <ellipse className="anw-breath" cx="600" cy="424" rx="70" ry="60" fill="url(#cs-window-glow)" />
        <path d="M568 462 V420 A32 32 0 0 1 632 420 V462 Z" fill={LIT} stroke={TRIM} strokeWidth="1.2" />
        <g stroke="#B8913E" strokeWidth="1.2">
          <path d="M600 388 V462 M568 432 H632 M584 392 V462 M616 392 V462" />
        </g>
        {/* figures reading at the window */}
        <g fill="#2A1C12">
          <circle cx="585" cy="446" r="4" />
          <path d="M578 462 Q585 450 592 462 Z" />
          <circle cx="616" cy="444" r="4" />
          <path d="M609 462 Q616 448 623 462 Z" />
        </g>
        <rect x="560" y="462" width="80" height="6" fill="#3A281A" />
        {/* steps */}
        <rect x="574" y="468" width="52" height="4" fill="#4A5446" />
        <rect className="cs-focus" x="490" y="336" width="220" height="140" fill="none" />
      </g>

      {/* lanterns along the paths */}
      <Lantern x={548} y={520} delay={0} />
      <Lantern x={470} y={552} delay={1.4} />
      <Lantern x={690} y={524} delay={2.2} />
      <Lantern x={800} y={548} delay={0.8} />
      <Lantern x={470} y={418} delay={3.1} />
      <Lantern x={760} y={404} delay={1.9} />
      <Lantern x={850} y={478} delay={2.7} />
      <Lantern x={300} y={640} delay={3.6} />
      <Lantern x={612} y={612} delay={1.1} />

      {/* ── VI · Orchard house (mid right) ──────────────────── */}
      <g {...placeProps("enterprise", "VI · The orchard house, School of Wellness Entrepreneurship")}>
        {selected === "enterprise" && <ellipse cx="1080" cy="460" rx="120" ry="70" fill="url(#cs-sel-glow)" />}
        <Cottage
          x={1080}
          y={486}
          w={96}
          h={48}
          roofH={36}
          windows={[
            { x: 1042, y: 454, lit: enterpriseLit[0] },
            { x: 1098, y: 454, lit: enterpriseLit[1] },
            { x: 1071, y: 420, w: 18, h: 10, lit: enterpriseLit[2] },
          ]}
        />
        {/* orchard */}
        {[
          [1150, 520],
          [1180, 540],
          [1010, 530],
          [1130, 556],
        ].map(([tx, ty]) => (
          <g key={`${tx}-${ty}`}>
            <path d={`M${tx} ${ty} V${ty - 14}`} stroke="#1A140E" strokeWidth="3" />
            <circle cx={tx} cy={ty - 22} r="13" fill="#1A3322" />
            <circle cx={tx - 4} cy={ty - 24} r="1.6" fill="#A8582E" />
            <circle cx={tx + 5} cy={ty - 19} r="1.6" fill="#A8582E" />
          </g>
        ))}
        <rect className="cs-focus" x="1010" y="404" width="180" height="100" fill="none" />
      </g>

      {/* ── I · Walled herb garden (front left) ──────────────── */}
      <g {...placeProps("herbal", "I · The walled herb garden, School of Herbal Medicine")}>
        {selected === "herbal" && <ellipse cx="318" cy="580" rx="170" ry="80" fill="url(#cs-sel-glow)" />}
        {/* old wall, soft-cornered and irregular */}
        <path
          d="M190 556 C196 536 236 528 320 528 C404 528 446 538 452 556 L452 618 C446 636 404 642 320 642 C236 642 196 634 190 618 Z"
          fill="#183021"
        />
        <path
          d="M190 556 C196 536 236 528 320 528 C404 528 446 538 452 556"
          stroke="#4A5446"
          strokeWidth="8"
          fill="none"
        />
        <path d="M190 556 L190 618 C196 636 236 642 300 642 M340 642 C404 642 446 636 452 618 L452 556" stroke="#3E483B" strokeWidth="10" fill="none" />
        {/* gate */}
        <path d="M300 642 V630 A20 20 0 0 1 340 630 V642" stroke="#2A1C12" strokeWidth="3" fill="none" />
        {/* raised beds of herbs */}
        {[548, 566, 584, 602, 620].map((by, row) => (
          <g key={by}>
            <rect x={214 + (row % 2) * 6} y={by} width={208 - (row % 2) * 12} height="9" fill="#2A1C12" opacity="0.5" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle
                key={i}
                cx={222 + (row % 2) * 6 + i * 17}
                cy={by + 2}
                r={3 + ((i + row) % 3)}
                fill={(i + row) % 4 === 0 ? "#3F5A34" : (i + row) % 5 === 0 ? "#5A4A6A" : "#2E5236"}
              />
            ))}
          </g>
        ))}
        {/* sundial with its slow gnomon */}
        <circle cx="320" cy="586" r="9" fill="#4A5446" />
        <path d="M320 586 L326 579" stroke="#D9B565" strokeOpacity="0.6" strokeWidth="1.4" />
        {herbalLit.map((on, i) => (
          <circle key={i} cx={232 + i * 58} cy="538" r={on ? 3 : 2.2} fill={on ? LIT : "#4A5446"} className={on ? "anw-breath" : undefined} style={{ animationDelay: `${i * 1.3}s` }} />
        ))}
        <rect className="cs-focus" x="180" y="518" width="282" height="134" fill="none" />
      </g>

      {/* ── II · Pond, willow and pavilion (front right) ─────── */}
      <g {...placeProps("tcm", "II · The pond pavilion, School of Traditional Chinese Medicine")}>
        {selected === "tcm" && <ellipse cx="960" cy="630" rx="200" ry="80" fill="url(#cs-sel-glow)" />}
        <ellipse cx="930" cy="640" rx="170" ry="48" fill="url(#cs-pond)" />
        <ellipse cx="930" cy="640" rx="170" ry="48" fill="none" stroke="#3B4A3B" strokeWidth="4" />
        {/* moon in the water */}
        <ellipse className="anw-shimmer" cx="980" cy="628" rx="18" ry="5" fill="#F4EEDC" fillOpacity="0.55" />
        <g stroke="#F4EEDC" strokeOpacity="0.25" strokeWidth="1.2">
          <path className="anw-shimmer" d="M960 638 H1000" style={{ animationDelay: "1.5s" }} />
          <path className="anw-shimmer" d="M968 646 H994" style={{ animationDelay: "3s" }} />
        </g>
        <ellipse className="anw-ripple" cx="880" cy="646" rx="16" ry="4" fill="none" stroke="#F7F2E4" strokeOpacity="0.25" />
        <ellipse className="anw-ripple" cx="1040" cy="650" rx="12" ry="3" fill="none" stroke="#F7F2E4" strokeOpacity="0.2" style={{ animationDelay: "3s" }} />
        {/* lily pads */}
        <g fill="#1F4029">
          <ellipse cx="850" cy="636" rx="9" ry="3" />
          <ellipse cx="868" cy="628" rx="7" ry="2.5" />
          <ellipse cx="1020" cy="656" rx="8" ry="3" />
        </g>
        {/* the pavilion: an open wooden summerhouse on a small deck at the water's edge */}
        <g>
          <rect x="1000" y="628" width="104" height="8" fill="#3A281A" />
          <path d="M1004 636 V652 M1100 636 V652" stroke="#2A1C12" strokeWidth="3" />
          <path d="M1012 628 V594 M1092 628 V594 M1052 628 V598" stroke="#2A1C12" strokeWidth="4" />
          <path d="M1012 612 H1092" stroke="#2A1C12" strokeWidth="2" />
          <path d="M992 598 Q1052 556 1112 598 Q1052 588 992 598 Z" fill={ROOF} stroke={TRIM} strokeOpacity="0.3" />
          <path d="M1052 566 V556" stroke={TRIM} strokeOpacity="0.5" strokeWidth="1.5" />
          {tcmLit.map((on, i) => (
            <g key={i}>
              {on && <circle className="anw-breath" cx={1030 + i * 44} cy="604" r="18" fill="url(#cs-lantern-glow)" />}
              <path d={`M${1030 + i * 44} 598 V601`} stroke="#0E0A06" strokeWidth="1" />
              <ellipse className={on ? "anw-flicker" : undefined} cx={1030 + i * 44} cy="605" rx="3.2" ry="4" fill={on ? LIT : "#4A5446"} />
            </g>
          ))}
          {/* its reflection */}
          <path d="M1012 650 V664 M1092 650 V662" stroke="#2A1C12" strokeOpacity="0.35" strokeWidth="3" />
        </g>
        <Willow x={790} y={640} s={1} />
        <rect className="cs-focus" x="760" y="560" width="330" height="136" fill="none" />
      </g>

      {/* ── V · Consulting cottage (front left corner) ──────── */}
      <g {...placeProps("practice", "V · The consulting cottage, School of Practice Building")}>
        {selected === "practice" && <ellipse cx="132" cy="670" rx="120" ry="80" fill="url(#cs-sel-glow)" />}
        <Cottage
          x={132}
          y={720}
          w={120}
          h={60}
          roofH={44}
          windows={[
            { x: 84, y: 680, w: 14, h: 18, lit: practiceLit[0] },
            { x: 166, y: 680, w: 14, h: 18, lit: practiceLit[1] },
            { x: 122, y: 636, w: 20, h: 12, lit: practiceLit[2] },
          ]}
        />
        <Lantern x={168} y={720} delay={0.5} />
        <rect className="cs-focus" x="62" y="618" width="150" height="112" fill="none" />
      </g>

      {/* ── Old oaks framing the garden ─────────────────────── */}
      <Oak x={40} y={560} s={1.25} tone="#0F2117" />
      <Oak x={1170} y={700} s={1.35} tone="#0E1F16" />
      <Oak x={470} y={340} s={0.6} />
      <Oak x={720} y={344} s={0.55} />

      {/* benches and students at rest */}
      <Bench x={720} y={600} />
      <Person x={708} y={598} coat="#5A4A6A" skin="#8D5E3C" hair="#1A1A1A" book seated s={0.95} />
      <Person x={728} y={598} coat="#3F5A44" skin="#E8C9A0" seated s={0.95} />
      <Bench x={470} y={470} />
      <Person x={466} y={468} coat="#A8582E" skin="#C99A6E" book seated s={0.85} />

      {/* students walking slowly on the paths */}
      <g className="anw-walker cs-walk-a">
        <g className="anw-step">
          <Person x={420} y={566} coat="#2F4A5A" skin="#B07A50" hair="#C9C0B0" book s={0.9} />
        </g>
      </g>
      <g className="anw-walker cs-walk-b">
        <g className="anw-step">
          <Person x={820} y={404} coat="#7A6A4A" skin="#F1D6B8" hair="#8A6A3A" s={0.8} />
        </g>
      </g>
      <g className="anw-walker cs-walk-c">
        <g className="anw-step">
          <Person x={640} y={480} coat="#8A3A2E" skin="#E8C9A0" s={0.85} />
        </g>
      </g>

      {/* ── Mist (near) ────────────────────────────────────── */}
      <g className="anw-drift-slow" filter="url(#cs-soft)" fill="#C9D8C8" fillOpacity="0.08">
        <ellipse cx="420" cy="690" rx="340" ry="22" />
        <ellipse cx="1000" cy="720" rx="260" ry="18" />
      </g>

      {/* fireflies */}
      <g fill="#F0D58C">
        {[
          [250, 500, 0],
          [380, 470, 2],
          [520, 600, 4],
          [700, 560, 1],
          [760, 470, 6],
          [880, 520, 3],
          [1000, 560, 5],
          [1120, 600, 7],
          [160, 600, 8],
          [430, 650, 9],
          [640, 680, 2.5],
          [940, 700, 6.5],
        ].map(([cx, cy, d]) => (
          <g key={`${cx}-${cy}`} className="anw-firefly" style={{ animationDelay: `${d}s` }}>
            <circle cx={cx} cy={cy} r="6" fill="url(#cs-lantern-glow)" />
            <circle cx={cx} cy={cy} r="1.4" />
          </g>
        ))}
      </g>

      {/* ── Labels ─────────────────────────────────────────── */}
      {showLabels && (
        <g fontFamily="'IBM Plex Mono', monospace" fontSize="11" letterSpacing="2" textAnchor="middle">
          {CAMPUS_PLACES.map((p) => {
            const ly = p.key === "reading-room" ? 496 : p.y + (p.key === "practice" ? 30 : p.key === "tcm" ? 66 : 28);
            const isSel = selected === p.key;
            return (
              <g key={p.key}>
                <rect
                  x={p.x - (p.label.length * 8.6) / 2 - 10}
                  y={ly - 13}
                  width={p.label.length * 8.6 + 20}
                  height="19"
                  fill="#0B1510"
                  fillOpacity="0.72"
                  stroke={isSel ? "#F0D58C" : "#D9B565"}
                  strokeOpacity={isSel ? 0.9 : 0.25}
                />
                <text x={p.x} y={ly} fill={p.key === "reading-room" || isSel ? "#F0D58C" : "#F7F2E4"} fillOpacity={0.92}>
                  {p.label}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {youAreHere && (
        <g>
          <circle className="anw-ripple" cx="600" cy="520" r="10" fill="none" stroke="#F0D58C" strokeOpacity="0.7" />
          <circle cx="600" cy="520" r="4.5" fill="#F0D58C" />
          <text x="614" y="536" fontFamily="'IBM Plex Mono', monospace" fontSize="10" letterSpacing="2" fill="#D9B565">
            YOU ARE HERE
          </text>
        </g>
      )}

      {sel && !showLabels && (
        <text x={sel.x} y={sel.y + 30} textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="11" letterSpacing="2" fill="#F0D58C">
          {sel.label}
        </text>
      )}
    </svg>
  );
}
