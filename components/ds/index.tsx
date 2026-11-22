/**
 * ANW design system: the primitives every page is built from.
 * Classes and tokens live in app/ds.css (from the Stage 1 vision).
 * Rules: tokens only, long text only on <Paper>, one gold button per view.
 */
import Link from "next/link";
import type { ReactNode, CSSProperties } from "react";
import { sealSvg } from "@/lib/world/scene";
import { plateSvg } from "@/lib/world/botanical";

type C = { className?: string; children?: ReactNode; style?: CSSProperties };
const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** The Academy seal. With `orbit`, the six numerals turn slowly and fade. */
export function Seal({ size = 44, orbit = false, className, label }: { size?: number; orbit?: boolean; className?: string; label?: string }) {
  return <span className={cx("seal", className)} style={{ display: "inline-flex", color: "var(--gold)" }} dangerouslySetInnerHTML={{ __html: sealSvg({ size, orbit, label }) }} />;
}

export function Typed({ className, children, style }: C) {
  return <span className={cx("typed", className)} style={style}>{children}</span>;
}
export function Eyebrow({ className, children, style }: C) {
  return <div className={cx("typed eyebrow", className)} style={style}>{children}</div>;
}

/** "Learn to see|the whole person." renders the part after | in gold italic. */
export function GoldTitle({ value, as: As = "h2", className, id, style }: { value: string; as?: "h1" | "h2" | "h3"; className?: string; id?: string; style?: CSSProperties }) {
  const i = value.indexOf("|");
  const [a, b] = i === -1 ? [value, ""] : [value.slice(0, i), value.slice(i + 1)];
  return <As id={id} className={className} style={style}>{a}{b ? <>{" "}<em>{b}</em></> : null}</As>;
}

export function Paper({ className, children, style, fold, aged, as: As = "div", ...rest }: C & { fold?: boolean; aged?: boolean; as?: "div" | "article" | "section" | "figure" | "form" } & Record<string, unknown>) {
  return <As className={cx("paper", fold && "fold", aged && "paper--aged", className)} style={style} {...rest}>{children}</As>;
}

export function LetterHead({ left, right, className }: { left: ReactNode; right?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="letter-head" style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontFamily: "var(--f-typed)", fontSize: 11.5, letterSpacing: ".12em", color: "var(--on-paper-faint)", textTransform: "uppercase" }}>
        <span>{left}</span>{right ? <span>{right}</span> : null}
      </div>
      <div className="double-rule" style={{ margin: "14px 0 18px" }} />
    </div>
  );
}

type Variant = "gold" | "ghost" | "ink";
export function ButtonLink({ href, variant = "gold", small, className, children, style, ...rest }: C & { href: string; variant?: Variant; small?: boolean } & Record<string, unknown>) {
  return <Link href={href} className={cx("btn", `btn--${variant}`, small && "btn--small", className)} style={style} {...rest}>{children}</Link>;
}
export function Button({ variant = "gold", small, className, children, style, type = "button", ...rest }: C & { variant?: Variant; small?: boolean; type?: "button" | "submit" } & Record<string, unknown>) {
  return <button type={type} className={cx("btn", `btn--${variant}`, small && "btn--small", className)} style={style} {...rest}>{children}</button>;
}
export function LinkArrow({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <Link href={href} className={cx("link-arrow", className)}>{children}</Link>;
}

export function Stamp({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <span aria-hidden="true" style={{ position: "absolute", right: 24, top: 18, border: "2px solid rgba(168,88,46,.7)", color: "rgba(168,88,46,.85)", fontFamily: "var(--f-typed)", fontSize: 12, letterSpacing: ".22em", padding: "6px 10px", transform: "rotate(-6deg)", ...style }}>{children}</span>;
}

/** The mentor's hand: Garamond italic in copper ink. */
export function Hand({ className, children, style }: C) {
  return <span className={cx("hand", className)} style={style}>{children}</span>;
}
export function Signature({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <span className="signed" style={{ fontSize: "2.2rem", color: "var(--copper-deep)", ...style }}>{children}</span>;
}

/** A herbarium plate. `earned=false` shows the empty place on the shelf. */
export function Plate({ artKey, title, latin, no, earned = true, className }: { artKey?: string; title?: string; latin?: string | null; no?: string; earned?: boolean; className?: string }) {
  if (!earned) return <div className={cx("plate plate--empty", className)} aria-label={no ? `An empty place for plate ${no}` : "An empty place"}>{no ? <span className="typed" style={{ fontSize: 9.5 }}>{no}</span> : null}</div>;
  return (
    <figure className={cx("plate", className)} style={{ margin: 0 }} aria-label={`Herbarium plate${no ? " " + no : ""}: ${latin || title}`}>
      {no ? <span className="plate-no">{no}</span> : null}
      <span style={{ display: "block", minHeight: 0 }} dangerouslySetInnerHTML={{ __html: plateSvg(artKey || "") }} />
      <figcaption className="plate-name">{latin || title}</figcaption>
    </figure>
  );
}

export function WaxSeal({ mark = "A", size = 56, title }: { mark?: string; size?: number; title?: string }) {
  return <span className="wax" title={title} aria-label={title} style={{ width: size, height: size, fontStyle: "italic", fontSize: size * 0.36 }}>{mark}</span>;
}

/** Lamps lit: one per finished lesson. */
export function Lamps({ done, total, label }: { done: number; total: number; label?: string }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }} role="img" aria-label={label ?? `${done} of ${total} finished`}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} style={{ width: 11, height: 15, display: "inline-block", border: "1px solid rgba(217,181,101,.5)", background: i < done ? "var(--gold-light)" : "transparent", boxShadow: i < done ? "0 0 9px rgba(240,213,140,.6)" : "none" }} />
      ))}
    </div>
  );
}

export function Notice({ children, tone = "night" }: { children: ReactNode; tone?: "night" | "paper" }) {
  return <p role="status" style={{ margin: 0, padding: "12px 16px", border: tone === "night" ? "1px solid rgba(217,181,101,.35)" : "1px solid var(--paper-rule)", background: tone === "night" ? "rgba(217,181,101,.06)" : "rgba(168,88,46,.06)", fontSize: "1.02rem" }}>{children}</p>;
}

export function Placeholderish({ text }: { text: string }) {
  /* [PLACEHOLDER: …] text stays visible, but reads as a gap to fill. */
  const parts = text.split(/(\[[^\]]+\])/g);
  return <>{parts.map((p, i) => (/^\[.*\]$/.test(p) ? <mark key={i} style={{ background: "rgba(231,163,90,.18)", color: "inherit", padding: "0 3px", borderBottom: "1px dashed rgba(231,163,90,.8)" }}>{p}</mark> : <span key={i}>{p}</span>))}</>;
}
