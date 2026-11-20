import { cn } from "@/lib/utils";

/**
 * Panel: the basic container on night surfaces. Square corners and a fine
 * gold rule, the way a framed plate or a ledger page is edged.
 */
export function Panel({
  children,
  className,
  tone = "night",
  as: Tag = "section",
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "night" | "raised" | "letter" | "glow";
  as?: "section" | "div" | "article" | "aside";
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={cn(
        "border p-6 sm:p-7",
        tone === "night" && "border-gold/20 bg-transparent",
        tone === "raised" && "border-gold/20 bg-night-raised",
        tone === "letter" && "border-gold/20 bg-gradient-to-b from-parchment/[0.04] to-transparent",
        tone === "glow" &&
          "border-gold/35 bg-[radial-gradient(ellipse_50%_70%_at_30%_40%,rgba(217,181,101,0.12),transparent_70%)] bg-night-raised",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** A grid of cards separated by hairlines, as in the Six Schools table. */
export function RuledGrid({
  children,
  className,
  cols = 3,
}: {
  children: React.ReactNode;
  className?: string;
  cols?: 2 | 3 | 4;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-px border border-gold/20 bg-gold/20",
        cols >= 2 && "md:grid-cols-2",
        cols === 3 && "lg:grid-cols-3",
        cols === 4 && "lg:grid-cols-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A rubber stamp, slightly askew: "FROM THE FOUNDER", "DRAFT", "SPECIMEN". */
export function Stamp({
  children,
  className,
  rotate = 8,
  tone = "copper",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  tone?: "copper" | "gold" | "ink";
}) {
  return (
    <span
      className={cn(
        "inline-block border-2 px-2.5 py-1.5 text-center font-mono text-[11px] uppercase leading-[1.4] tracking-[0.16em]",
        tone === "copper" && "border-copper text-copper",
        tone === "gold" && "border-gold text-gold",
        tone === "ink" && "border-ink text-ink",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

/** A note written in the margin by a mentor, in Pinyon Script. */
export function MarginNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("m-0 font-script text-[26px] leading-[1.2] text-copper-deep", className)}>{children}</p>
  );
}

/**
 * The lesson-letter sheet: warm paper, a typed header row closed by a double
 * rule, and generous margins. Use `margin` for a right-hand column of notes.
 */
export function LetterPaper({
  header,
  children,
  margin,
  stamp,
  className,
  as: Tag = "article",
  tilt = false,
  ...rest
}: {
  header?: React.ReactNode[];
  children: React.ReactNode;
  margin?: React.ReactNode;
  stamp?: React.ReactNode;
  className?: string;
  as?: "article" | "section" | "div";
  tilt?: boolean;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={cn(
        "anw-paper relative border border-parchment-fold p-[clamp(24px,5vw,64px)] shadow-letter",
        tilt && "md:-rotate-[0.6deg]",
        className,
      )}
      {...rest}
    >
      {stamp && <div className="absolute right-5 top-5 sm:right-7 sm:top-7">{stamp}</div>}
      {header && header.length > 0 && (
        <div className="flex flex-wrap justify-between gap-3 border-b-[3px] border-double border-ink pb-[18px] pr-24 font-mono text-[12px] uppercase tracking-[0.14em] text-sepia sm:pr-0">
          {header.map((h, i) => (
            <span key={i}>{h}</span>
          ))}
        </div>
      )}
      {margin ? (
        <div className="flex flex-wrap gap-8">
          <div className="min-w-0 flex-[3_1_380px]">{children}</div>
          <aside
            aria-label="Notes in the margin"
            className="flex min-w-0 flex-[1_1_200px] flex-col gap-5 border-l border-copper/50 pl-5"
          >
            {margin}
          </aside>
        </div>
      ) : (
        children
      )}
    </Tag>
  );
}

const PLATE_DRAWINGS = [
  // 0: a leafy stem with a bud
  <g key="0">
    <path d="M24 60V14" />
    <path d="M24 44c-9-1-14-8-14-16 9 1 14 8 14 16zM24 32c8-1 12-7 12-14-8 1-12 7-12 14z" />
    <circle cx="24" cy="10" r="4" />
  </g>,
  // 1: a branching umbel
  <g key="1">
    <path d="M24 60V20" />
    <path d="M24 20l-10-10M24 20l10-10M24 30l-12-6M24 30l12-6M24 40l-10-4M24 40l10-4" />
    <circle cx="14" cy="10" r="3" />
    <circle cx="34" cy="10" r="3" />
  </g>,
  // 2: a composite flower
  <g key="2">
    <path d="M24 60V26" />
    <circle cx="24" cy="16" r="9" />
    <circle cx="24" cy="16" r="4" />
    <path d="M24 46c-6 0-10-4-10-8 6 0 10 4 10 8z" />
  </g>,
  // 3: a root and rosette
  <g key="3">
    <path d="M24 34V16" />
    <path d="M24 34c-3 6-2 14 0 22M24 34c4 5 5 11 3 18M24 38c-5 3-8 8-8 13" />
    <path d="M24 22c-7-2-11-7-11-13 7 1 11 6 11 13zM24 22c7-2 11-7 11-13-7 1-11 6-11 13z" />
  </g>,
  // 4: berries on a twig
  <g key="4">
    <path d="M10 58C18 44 22 30 34 10" />
    <path d="M20 40c-6-1-9-5-10-10 6 1 9 5 10 10zM27 26c5-2 8-6 8-11-5 2-8 6-8 11z" />
    <circle cx="33" cy="34" r="2.6" />
    <circle cx="37" cy="38" r="2.6" />
    <circle cx="32" cy="40" r="2.6" />
  </g>,
  // 5: a fern frond
  <g key="5">
    <path d="M24 60C24 40 22 24 26 8" />
    <path d="M24 50l-9-4M24 50l9-4M24 42l-10-5M24 42l10-5M24 34l-9-5M24 34l9-5M25 26l-7-5M25 26l7-5M25 18l-5-4M25 18l5-4" />
  </g>,
];

/**
 * A pressed herbarium plate. `index` picks the drawing; `empty` draws the
 * dashed space for the next plate.
 */
export function Plate({
  index = 0,
  label,
  empty = false,
  tone = "parchment",
  className,
  title,
}: {
  index?: number;
  label?: string;
  empty?: boolean;
  tone?: "parchment" | "aged";
  className?: string;
  title?: string;
}) {
  if (empty) {
    return (
      <div
        className={cn(
          "flex aspect-[3/4] items-center justify-center border border-dashed border-gold/40 p-1 text-center font-mono text-[10px] uppercase leading-[1.5] tracking-[0.16em] text-parchment/60",
          className,
        )}
        title={title}
      >
        {label ?? "Next plate"}
      </div>
    );
  }
  return (
    <figure
      className={cn(
        "m-0 flex aspect-[3/4] flex-col items-center justify-center gap-1 border p-1.5",
        tone === "parchment" ? "border-gold/70 bg-parchment" : "border-parchment-rule bg-parchment-aged",
        className,
      )}
      title={title}
    >
      <svg
        width="58%"
        viewBox="0 0 48 64"
        fill="none"
        stroke={tone === "parchment" ? "#122018" : "#3F5A34"}
        strokeWidth="1.3"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {PLATE_DRAWINGS[Math.abs(index) % PLATE_DRAWINGS.length]}
      </svg>
      {label && (
        <figcaption className="font-mono text-[9px] tracking-[0.1em] text-sepia-deep">{label}</figcaption>
      )}
    </figure>
  );
}

/** A quiet "data" figure: big Garamond number with a small caption. */
export function Figure({
  value,
  label,
  className,
}: {
  value: React.ReactNode;
  label: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-night px-3 py-3.5", className)}>
      <span className="block font-display text-[28px] leading-tight text-gold">{value}</span>
      <span className="text-[12px] text-parchment/70">{label}</span>
    </div>
  );
}

/** Drifting motes rising from the bottom of a section. Decorative only. */
export function Motes({ count = 7, className }: { count?: number; className?: string }) {
  const xs = [180, 420, 760, 980, 1180, 1320, 600, 300, 880, 1060];
  return (
    <svg
      viewBox="0 0 1440 700"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    >
      <g fill="#F0D58C">
        {xs.slice(0, count).map((x, i) => (
          <circle
            key={x}
            className="anw-mote"
            cx={x}
            cy={660 + ((i * 17) % 40)}
            r={1.2 + ((i * 3) % 6) / 10}
            style={{ animationDelay: `${(i * 1.5) % 10}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
