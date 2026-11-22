/**
 * A student's letter with the mentor's notes beside the passages they mark.
 * Used by the student (read-only) and as the base of the mentor's view.
 */
export type Note = { id: string; start: number; end: number; quote: string; body: string; author: string };

export function segments(text: string, notes: Note[]) {
  const valid = notes.filter((n) => n.start >= 0 && n.end <= text.length && n.end > n.start && text.slice(n.start, n.end) === n.quote).sort((a, b) => a.start - b.start);
  const out: { text: string; note?: Note }[] = [];
  let at = 0;
  for (const n of valid) {
    if (n.start < at) continue;
    if (n.start > at) out.push({ text: text.slice(at, n.start) });
    out.push({ text: text.slice(n.start, n.end), note: n });
    at = n.end;
  }
  if (at < text.length) out.push({ text: text.slice(at) });
  const loose = notes.filter((n) => !valid.includes(n));
  return { parts: out, loose };
}

export default function AnnotatedLetter({ text, notes }: { text: string; notes: Note[] }) {
  const { parts, loose } = segments(text, notes);
  const marked = parts.filter((p) => p.note);
  return (
    <div className="annotated">
      <div className="annotated-text" style={{ whiteSpace: "pre-wrap", fontFamily: "var(--f-typed)", fontSize: 14.5, lineHeight: 1.9, color: "#2b3329" }}>
        {parts.map((p, i) => p.note ? (
          <mark key={i} id={`q-${p.note.id}`} style={{ background: "none", color: "inherit", borderBottom: "2px solid rgba(168,88,46,.6)" }}>{p.text}<sup style={{ fontFamily: "var(--f-print)", color: "var(--copper-deep)", fontStyle: "italic", marginLeft: 2 }}>{marked.indexOf(p) + 1}</sup></mark>
        ) : <span key={i}>{p.text}</span>)}
      </div>
      <ol className="annotated-notes" aria-label="Notes in the margin" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 16, alignContent: "start" }}>
        {[...marked.map((p) => p.note!), ...loose].map((n, i) => (
          <li key={n.id} className="hand" style={{ fontSize: "1.12rem", lineHeight: 1.32, transform: `rotate(${i % 2 ? -0.8 : 1.2}deg)` }}>
            <span className="typed" style={{ display: "block", fontStyle: "normal", fontSize: 9.5, color: "var(--on-paper-faint)", marginBottom: 3 }}>{i + 1} · {n.author}</span>
            {n.body}
          </li>
        ))}
      </ol>
      <style>{`.annotated{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:36px}@media (max-width:800px){.annotated{grid-template-columns:1fr}}`}</style>
    </div>
  );
}
