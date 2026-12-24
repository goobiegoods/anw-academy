import Link from "next/link";
import { marks, type Mark, type MarkGlyph } from "@/lib/standing";
import "./trust-marks.css";

/** The small drawing inside each medallion (24×24, stroked). */
const GLYPHS: Record<MarkGlyph, string> = {
  ledger: "M5 4h14v16H5z M8 8h8 M8 11h8 M8 14h5",
  qr: "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h2v2h-2z M18 18h2v2h-2z M14 18h2 M18 14h2",
  letter: "M3 6h18v12H3z M3 6l9 7 9-7",
  syllabus: "M8 6h12 M8 12h12 M8 18h12 M4 6h.5 M4 12h.5 M4 18h.5",
  book: "M12 6c-2-1.4-5-2-8-2v14c3 0 6 .6 8 2 2-1.4 5-2 8-2V4c-3 0-6 .6-8 2z M12 6v14",
  scales: "M12 4v16 M7 20h10 M5 8h14 M5 8l-3 6h6z M19 8l-3 6h6z",
  quill: "M20 4C11 5 6 10 4 20 M20 4c-1 5-4 9-10 10 M9 15l-2-2",
  lock: "M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 017 0v3 M12 15v2",
  leaf: "M5 19C5 10 11 5 20 4c0 9-5 15-14 15z M5 19l8-8",
  nib: "M12 3l5 7-5 11-5-11z M12 11v7",
};

function Medallion({ mark, size }: { mark: Mark; size: number }) {
  const ring = `tm-ring-${mark.key}`;
  return (
    <svg className="tm-medal" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <path id={ring} d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" />
      </defs>
      <circle cx="50" cy="50" r="47" className="tm-edge" />
      <circle cx="50" cy="50" r="43.5" className="tm-edge tm-edge--thin" />
      <circle cx="50" cy="50" r="29" className="tm-edge tm-edge--dash" />
      <text className="tm-ringtext">
        <textPath href={`#${ring}`} startOffset="0">ACADEMY OF NATURAL WELLNESS · MMXXVI ·</textPath>
      </text>
      <g transform="translate(35 35) scale(1.25)">
        <path d={GLYPHS[mark.glyph]} className="tm-glyph" />
      </g>
    </svg>
  );
}

type Props = {
  /** band: medallion, title and line. strip: medallion and title. */
  variant?: "band" | "strip";
  only?: string[];
  heading?: string;
  className?: string;
};

/** Trust marks. Every one is a fact the site proves; each links to its proof. */
export default function TrustMarks({ variant = "strip", only, heading, className }: Props) {
  const list = marks(only);
  return (
    <section className={`tm tm--${variant}${className ? ` ${className}` : ""}`} aria-label={heading ?? "What you can check for yourself"}>
      {heading ? <p className="typed tm-heading">{heading}</p> : null}
      <ul className="tm-list">
        {list.map((m) => (
          <li key={m.key}>
            <Link href={m.href} className="tm-item">
              <Medallion mark={m} size={variant === "band" ? 84 : 52} />
              <span className="tm-text">
                <span className="tm-title">{m.title}</span>
                {variant === "band" ? <span className="tm-line">{m.line}</span> : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="tm-foot"><Link href="/standing">The Academy&apos;s standing, in full</Link></p>
    </section>
  );
}
