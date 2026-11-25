/**
 * The Office form kit: calm, legible, paper-coloured. Server-friendly; pair
 * with server actions in lib/office/actions.ts. Every field has a real label.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import SaveButton from "./SaveButton";
import "./office.css";

export function PageHead({ eyebrow, title, lede, actions }: { eyebrow?: string; title: string; lede?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="o-head">
      <div>
        {eyebrow ? <p className="o-eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {lede ? <p className="o-lede">{lede}</p> : null}
      </div>
      {actions ? <div className="o-actions">{actions}</div> : null}
    </header>
  );
}

export function Saved({ show, children = "Saved. The site shows the change straight away." }: { show: boolean; children?: ReactNode }) {
  return show ? <p className="o-saved" role="status">{children}</p> : null;
}

export function Card({ title, children, id, aside }: { title?: ReactNode; children: ReactNode; id?: string; aside?: ReactNode }) {
  return (
    <section className="o-card" id={id} aria-label={typeof title === "string" ? title : undefined}>
      {title || aside ? <div className="o-card-head">{title ? <h2>{title}</h2> : <span />}{aside}</div> : null}
      {children}
    </section>
  );
}

export function Field({ label, name, defaultValue, hint, type = "text", required, placeholder, mono, width, uid }: { label: string; name: string; defaultValue?: string | number | null; hint?: ReactNode; type?: string; required?: boolean; placeholder?: string; mono?: boolean; width?: string; uid?: string }) {
  const id = `f-${name}${uid ? `-${uid}` : ""}`;
  return (
    <div className="o-field" style={width ? { maxWidth: width } : undefined}>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={name} type={type} defaultValue={defaultValue ?? ""} required={required} placeholder={placeholder} className={mono ? "mono" : undefined} />
      {hint ? <p className="o-hint">{hint}</p> : null}
    </div>
  );
}

export function Area({ label, name, defaultValue, hint, rows = 4, required, mono, uid }: { label: string; name: string; defaultValue?: string | null; hint?: ReactNode; rows?: number; required?: boolean; mono?: boolean; uid?: string }) {
  const id = `f-${name}${uid ? `-${uid}` : ""}`;
  return (
    <div className="o-field">
      <label htmlFor={id}>{label}</label>
      <textarea id={id} name={name} rows={rows} defaultValue={defaultValue ?? ""} required={required} className={mono ? "mono" : undefined} />
      {hint ? <p className="o-hint">{hint}</p> : null}
    </div>
  );
}

export function Select({ label, name, options, defaultValue, hint, uid }: { label: string; name: string; options: { value: string; label: string; disabled?: boolean }[]; defaultValue?: string | null; hint?: ReactNode; uid?: string }) {
  const id = `f-${name}${uid ? `-${uid}` : ""}`;
  return (
    <div className="o-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name} defaultValue={defaultValue ?? ""}>
        {options.map((o) => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
      </select>
      {hint ? <p className="o-hint">{hint}</p> : null}
    </div>
  );
}

export function Check({ label, name, defaultChecked, hint }: { label: string; name: string; defaultChecked?: boolean; hint?: ReactNode }) {
  return (
    <div className="o-check">
      <label><input type="checkbox" name={name} defaultChecked={defaultChecked} /> <span>{label}</span></label>
      {hint ? <p className="o-hint">{hint}</p> : null}
    </div>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return <div className="o-row">{children}</div>;
}

export function Save({ label = "Save" }: { label?: string }) {
  return <SaveButton label={label} />;
}

export function Danger({ label }: { label: string }) {
  return <button type="submit" className="o-btn o-btn--danger">{label}</button>;
}

export function GhostLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="o-btn o-btn--ghost">{children}</Link>;
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="o-table-wrap">
      <table className="o-table">
        <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Pill({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "good" | "warn" | "off" }) {
  return <span className={`o-pill o-pill--${tone}`}>{children}</span>;
}

/** The line at the top of every Office page after saving, or when something needs fixing. */
export function Flash({ sp }: { sp: { saved?: string; error?: string } }) {
  if (sp.error) return <p className="o-error" role="alert">{sp.error}</p>;
  if (sp.saved) return <p className="o-saved" role="status">Saved. The site shows the change straight away.</p>;
  return null;
}
