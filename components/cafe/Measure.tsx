/**
 * A line of a recipe with its measures. A measure Orel has written shows in
 * gold; one he hasn't shows its label as a visible gap, the way [ORELE: …]
 * shows in the lesson letters.
 */
import { fillMeasures, type Piece } from "@/lib/cafe";
import { loadCopy } from "@/lib/copy";
import { MEASURE_PREFIX } from "@/lib/cafe";

export async function loadMeasures(): Promise<Record<string, string>> {
  const all = await loadCopy();
  return Object.fromEntries(Object.entries(all).filter(([k]) => k.startsWith(MEASURE_PREFIX)));
}

export function MeasureLine({ slug, text, values }: { slug: string; text: string; values: Record<string, string> }) {
  const pieces = fillMeasures(slug, text, values);
  return <>{pieces.map((p, i) => (p.slot ? <Slot key={i} p={p} /> : <span key={i}>{p.text}</span>))}</>;
}

function Slot({ p }: { p: Piece }) {
  return p.slot!.filled
    ? <strong className="cafe-measure">{p.text}</strong>
    : <mark className="cafe-measure cafe-measure--open" title="Orel writes this measure">[{p.slot!.label}]</mark>;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function measureHtml(slug: string, text: string, values: Record<string, string>): string {
  return fillMeasures(slug, text, values).map((p) => (p.slot ? (p.slot.filled ? `<strong class="cafe-measure">${esc(p.text)}</strong>` : `<mark class="cafe-measure cafe-measure--open">[${esc(p.slot.label)}]</mark>`) : esc(p.text))).join("");
}
