import { cn } from "@/lib/utils";

export type SealSize = "xs" | "sm" | "md" | "lg" | "xl";
export type SealVariant = "dark" | "gold" | "light" | "paper" | "foil";

const SIZE_PX: Record<SealSize, number> = { xs: 32, sm: 44, md: 80, lg: 120, xl: 200 };

const VARIANT_COLORS: Record<SealVariant, { fill: string; ink: string; soft: string }> = {
  dark: { fill: "#122018", ink: "#D9B565", soft: "#D9B565" },
  gold: { fill: "transparent", ink: "#D9B565", soft: "#D9B565" },
  light: { fill: "transparent", ink: "#F7F2E4", soft: "#F7F2E4" },
  paper: { fill: "transparent", ink: "#122018", soft: "#122018" },
  foil: { fill: "#D9B565", ink: "#6E5420", soft: "#8A6A2E" },
};

/** The sprig at the centre of the seal, drawn in the 520-unit hero space. */
const SPRIG_PATHS = [
  "M260 316 C 260 270, 260 236, 260 200",
  "M260 288 C 238 280, 222 262, 218 240 C 240 244, 256 262, 260 288",
  "M260 262 C 282 254, 298 236, 302 214 C 280 218, 264 236, 260 262",
  "M260 234 C 244 226, 236 212, 236 196 C 252 202, 260 216, 260 234",
];

/**
 * The official seal of the Academy of Natural Wellness.
 * Pure SVG: sharp at every size, no external assets.
 */
export default function AcademySeal({
  size = "md",
  variant = "gold",
  className,
  decorative = false,
}: {
  size?: SealSize;
  variant?: SealVariant;
  className?: string;
  /** Hide from assistive tech when the seal sits beside the written name. */
  decorative?: boolean;
}) {
  const px = SIZE_PX[size];
  const { fill, ink, soft } = VARIANT_COLORS[variant];
  const uid = `anw-seal-${variant}`;
  const detailed = px >= 64;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("flex-shrink-0 select-none", className)}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": "Seal of the Academy of Natural Wellness, established MMXXVI" })}
    >
      <defs>
        {/* Top arc (200°, clockwise) for the name */}
        <path id={`${uid}-name`} d="M 22.2,113.7 A 79,79 0 1,1 177.8,113.7" />
        {/* Bottom arc (left to right through the bottom) for the motto */}
        <path id={`${uid}-motto`} d="M 27.3,142 A 84,84 0 0,0 172.7,142" />
      </defs>

      <circle cx="100" cy="100" r="98" fill={fill} />
      <circle cx="100" cy="100" r="96" stroke={ink} strokeWidth={detailed ? 2.5 : 5} />
      {detailed && <circle cx="100" cy="100" r="91" stroke={ink} strokeWidth="0.75" />}

      {detailed ? (
        <>
          <text
            fill={ink}
            fontSize="11.5"
            fontFamily="'EB Garamond', Garamond, Georgia, serif"
            fontWeight="500"
            letterSpacing="1.6"
          >
            <textPath href={`#${uid}-name`} startOffset="50%" textAnchor="middle">
              ACADEMY OF NATURAL WELLNESS
            </textPath>
          </text>
          <text
            fill={soft}
            fontSize="10"
            fontFamily="'EB Garamond', Garamond, Georgia, serif"
            fontStyle="italic"
            letterSpacing="0.6"
          >
            <textPath href={`#${uid}-motto`} startOffset="50%" textAnchor="middle">
              Natura Sanat · Sapientia Docet
            </textPath>
          </text>
          <circle cx="100" cy="100" r="68" stroke={ink} strokeWidth="1" />
          <circle cx="100" cy="100" r="64" stroke={ink} strokeWidth="0.5" strokeDasharray="1.5 3.5" />
          <g fill={ink}>
            <circle cx="24.5" cy="128" r="1.6" />
            <circle cx="175.5" cy="128" r="1.6" />
          </g>
        </>
      ) : (
        <circle cx="100" cy="100" r="78" stroke={ink} strokeWidth="2" />
      )}

      <g
        transform="translate(100 96) scale(0.5) translate(-260 -260)"
        stroke={ink}
        strokeWidth={detailed ? 3.2 : 7}
        strokeLinecap="round"
        fill="none"
      >
        {SPRIG_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {detailed && (
        <text
          x="100"
          y="146"
          textAnchor="middle"
          fill={soft}
          fontFamily="'IBM Plex Mono', ui-monospace, monospace"
          fontSize="7"
          letterSpacing="2.4"
        >
          MMXXVI
        </text>
      )}
    </svg>
  );
}

const NUMERALS = ["I", "II", "III", "IV", "V", "VI"];
const ORBIT_POINTS: [number, number][] = [
  [260, 64],
  [430, 162],
  [430, 358],
  [260, 456],
  [90, 358],
  [90, 162],
];

/**
 * The hero seal: the Academy seal ringed by the six schools, turning very
 * slowly, with numerals that fade in and out like breath. Motion stops under
 * prefers-reduced-motion.
 */
export function OrbitSeal({
  className,
  label = "The Academy seal, ringed by the numerals of the six schools",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 520 520"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id="anw-orbit-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D9B565" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#D9B565" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#D9B565" stopOpacity="0" />
        </radialGradient>
        <path id="anw-orbit-top" d="M 140,260 A 120,120 0 0 1 380,260" />
        <path id="anw-orbit-bottom" d="M 150,272 A 110,110 0 0 0 370,272" />
      </defs>
      <circle className="anw-breath" cx="260" cy="260" r="250" fill="url(#anw-orbit-glow)" />
      <circle
        className="anw-orbit-rev"
        cx="260"
        cy="260"
        r="228"
        fill="none"
        stroke="#D9B565"
        strokeOpacity="0.25"
        strokeDasharray="2 8"
      />
      <circle cx="260" cy="260" r="196" fill="none" stroke="#D9B565" strokeOpacity="0.25" />
      <g className="anw-orbit">
        <g fill="#0B1510" stroke="#D9B565" strokeWidth="1" strokeOpacity="0.35">
          {ORBIT_POINTS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="22" />
          ))}
        </g>
        <g fill="#D9B565" fontFamily="'EB Garamond', Garamond, serif" fontSize="17" textAnchor="middle">
          {ORBIT_POINTS.map(([x, y], i) => (
            <text
              key={NUMERALS[i]}
              className="anw-fade"
              x={x}
              y={y + 6}
              style={{ animationDelay: `${i * 1.5}s` }}
            >
              {NUMERALS[i]}
            </text>
          ))}
        </g>
      </g>
      <circle cx="260" cy="260" r="150" fill="#122018" stroke="#D9B565" strokeWidth="3" />
      <circle cx="260" cy="260" r="138" fill="none" stroke="#D9B565" strokeWidth="1" />
      <circle cx="260" cy="260" r="92" fill="none" stroke="#D9B565" strokeWidth="1" />
      <text fill="#D9B565" fontFamily="'EB Garamond', Garamond, serif" fontSize="15" letterSpacing="4">
        <textPath href="#anw-orbit-top" startOffset="50%" textAnchor="middle">
          ACADEMY OF NATURAL WELLNESS
        </textPath>
      </text>
      <text
        fill="#D9B565"
        fontFamily="'EB Garamond', Garamond, serif"
        fontStyle="italic"
        fontSize="14"
        letterSpacing="2"
      >
        <textPath href="#anw-orbit-bottom" startOffset="50%" textAnchor="middle">
          Natura Sanat · Sapientia Docet
        </textPath>
      </text>
      <g fill="none" stroke="#D9B565" strokeWidth="2" strokeLinecap="round">
        {SPRIG_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <text
        x="260"
        y="352"
        textAnchor="middle"
        fill="#D9B565"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="11"
        letterSpacing="4"
      >
        MMXXVI
      </text>
    </svg>
  );
}

/** The academy motto with its translation, for use beneath wordmarks. */
export function AcademyMotto({
  className,
  color = "#8a7a6a",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <span className={cn("font-display italic tracking-[0.08em]", className)} style={{ color }}>
      Natura Sanat · Sapientia Docet
    </span>
  );
}
