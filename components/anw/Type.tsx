import { cn } from "@/lib/utils";

type Tone = "gold" | "copper" | "sepia" | "muted" | "parchment";

const TONES: Record<Tone, string> = {
  gold: "text-gold",
  copper: "text-copper-deep",
  sepia: "text-sepia",
  muted: "text-parchment/70",
  parchment: "text-parchment",
};

/** Small typed label: "A SCHOOL OF TRADITIONAL MEDICINE". */
export function Eyebrow({
  children,
  tone = "gold",
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
  as?: "p" | "span" | "div";
}) {
  return (
    <Tag className={cn("m-0 font-mono text-[12px] uppercase tracking-[0.28em]", TONES[tone], className)}>
      {children}
    </Tag>
  );
}

/**
 * Section header: eyebrow, a Garamond title whose second clause is set in
 * gold italic, and an optional aside paragraph.
 */
export function SectionHeader({
  eyebrow,
  title,
  accent,
  aside,
  tone = "night",
  as: Tag = "h2",
  className,
  align = "split",
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  /** Rendered in italic after the title: "Begin with one. <em>The others will call to you.</em>" */
  accent?: React.ReactNode;
  aside?: React.ReactNode;
  tone?: "night" | "paper";
  as?: "h1" | "h2" | "h3";
  className?: string;
  align?: "split" | "stack" | "center";
}) {
  const paper = tone === "paper";
  return (
    <div
      className={cn(
        "flex flex-wrap gap-6",
        align === "split" && "items-end justify-between",
        align === "stack" && "flex-col",
        align === "center" && "flex-col items-center text-center",
        className,
      )}
    >
      <div className={cn(align === "center" ? "max-w-3xl" : "max-w-[680px]")}>
        {eyebrow && (
          <Eyebrow tone={paper ? "copper" : "gold"} className="mb-4">
            {eyebrow}
          </Eyebrow>
        )}
        <Tag
          className={cn(
            "m-0 font-display font-normal",
            Tag === "h1" ? "text-[clamp(40px,5.2vw,76px)] leading-[1]" : "text-[clamp(34px,4vw,56px)] leading-[1.05]",
            paper ? "text-ink" : "text-parchment",
          )}
        >
          {title}
          {accent && (
            <>
              {" "}
              <em className={cn("italic", paper ? "text-copper-deep" : "text-gold")}>{accent}</em>
            </>
          )}
        </Tag>
      </div>
      {aside && (
        <div
          className={cn(
            "max-w-[400px] text-[16px] leading-[1.6]",
            paper ? "text-sepia-deep" : "text-parchment/75",
          )}
        >
          {aside}
        </div>
      )}
    </div>
  );
}

/** A thin gold ornament rule: ─── ✦ ───. */
export function Ornament({ className, tone = "gold" }: { className?: string; tone?: "gold" | "ink" }) {
  const c = tone === "gold" ? "bg-gold/40" : "bg-ink/30";
  return (
    <div className={cn("flex items-center gap-4", className)} aria-hidden="true">
      <span className={cn("h-px flex-1", c)} />
      <span className={cn("text-[12px]", tone === "gold" ? "text-gold" : "text-ink")}>✦</span>
      <span className={cn("h-px flex-1", c)} />
    </div>
  );
}

/** "SIX SCHOOLS ✦ LECTURES IN FULL ✦ …" band. */
export function TickerBand({ items, className }: { items: string[]; className?: string }) {
  return (
    <div className={cn("border-y border-gold/20", className)}>
      <div className="mx-auto flex max-w-campus flex-wrap justify-between gap-4 px-6 py-[18px] font-mono text-[12px] uppercase tracking-[0.2em] text-parchment/75 sm:px-8">
        {items.map((item, i) => (
          <span key={item} className="flex items-center gap-4">
            {i > 0 && (
              <span className="text-gold" aria-hidden="true">
                ✦
              </span>
            )}
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Page masthead for inner public pages: the night sky, a typed eyebrow and
 * a large Garamond title. Optional children render beneath the lede.
 */
export function PageHero({
  eyebrow,
  title,
  accent,
  lede,
  children,
  aside,
  className,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  accent?: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("anw-starfield relative overflow-hidden border-b border-gold/20", className)}>
      <div className="relative mx-auto flex max-w-campus flex-wrap items-center gap-14 px-6 pb-20 pt-20 sm:px-8 md:pb-24 md:pt-24">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="m-0 font-display text-[clamp(42px,5.6vw,80px)] font-normal leading-[1] tracking-[-0.01em] text-parchment">
            {title}
            {accent && (
              <>
                {" "}
                <em className="italic text-gold">{accent}</em>
              </>
            )}
          </h1>
          {lede && <div className="max-w-[600px] text-[18px] leading-[1.65] text-parchment/80">{lede}</div>}
          {children}
        </div>
        {aside && <div className="flex min-w-0 flex-[1_1_360px] justify-center">{aside}</div>}
      </div>
    </section>
  );
}
