/**
 * The Café of the Academy: herbs learned as drinks, on a ladder from a cup of
 * cacao and water to bark decoctions, honeys and broths. Dependency-free (no
 * database), so the garden, the admin and the pages can all import it.
 *
 * Measures: every amount, time and temperature in a method is written as
 * [ORELE: label]. Orel fills them in Admin › The Café; until then the site
 * shows the label as a visible gap. Each label is stored as a SiteCopy row
 * keyed measureKey(slug, label), so no migration is needed.
 */
import type { Elixir, Hour, Season, RungKey } from "./types";
import { EARLY } from "./menu/early";
import { LATE } from "./menu/late";
import { RUNGS, RUNG } from "./rungs";
import { HERBS, HERB, AVOID_IN_PREGNANCY, AVOID_FOR_CHILDREN, STRONG_WITH_MEDICINES, COLD_WATER, HARD } from "./herbs";

export * from "./types";
export { RUNGS, RUNG, HERBS, HERB, AVOID_IN_PREGNANCY, AVOID_FOR_CHILDREN, STRONG_WITH_MEDICINES, COLD_WATER, HARD };

export const ELIXIRS: Elixir[] = [...EARLY, ...LATE];
export const ELIXIR = new Map(ELIXIRS.map((e) => [e.slug, e]));
export const byRung = (k: RungKey) => ELIXIRS.filter((e) => e.rung === k);
export const elixirsWithHerb = (herbKey: string) => ELIXIRS.filter((e) => e.herbs.includes(herbKey));

/* ---------- measures ---------- */
export const MEASURE_PREFIX = "cafe.m.";
const TOKEN = /\[ORELE:\s*([^\]]+)\]/g;
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);
export const measureKey = (elixirSlug: string, label: string) => `${MEASURE_PREFIX}${elixirSlug}.${slugify(label)}`;

export type MeasureSlot = { key: string; label: string; elixir: string; where: "method" | "serve" | "keeps" };

/** Every [ORELE: …] slot in an elixir, in reading order, once each. */
export function measureSlots(e: Elixir): MeasureSlot[] {
  const seen = new Set<string>();
  const out: MeasureSlot[] = [];
  const scan = (text: string, where: MeasureSlot["where"]) => {
    for (const m of text.matchAll(TOKEN)) {
      const label = m[1].trim();
      const key = measureKey(e.slug, label);
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ key, label, elixir: e.slug, where });
    }
  };
  e.method.forEach((s) => scan(s, "method"));
  scan(e.serve, "serve");
  scan(e.keeps, "keeps");
  return out;
}
export const ALL_SLOTS: MeasureSlot[] = ELIXIRS.flatMap(measureSlots);
export const SLOT_KEYS = new Set(ALL_SLOTS.map((s) => s.key));

export type Piece = { text: string; slot?: { key: string; label: string; filled: boolean } };
/** Split a line into plain text and measure pieces, filled from Orel's values where he has written them. */
export function fillMeasures(elixirSlug: string, text: string, values: Record<string, string>): Piece[] {
  const out: Piece[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index! > last) out.push({ text: text.slice(last, m.index) });
    const label = m[1].trim();
    const key = measureKey(elixirSlug, label);
    const v = values[key]?.trim();
    out.push({ text: v || label, slot: { key, label, filled: !!v } });
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

/** Minutes in a filled measure ("10 minutes", "1 hour", "20–30 min"), for the brewing timer. The larger figure of a range. */
export function minutesIn(value: string): number | null {
  const v = value.toLowerCase();
  const nums = [...v.matchAll(/(\d+(?:\.\d+)?)/g)].map((m) => parseFloat(m[1]));
  if (!nums.length) return null;
  const n = Math.max(...nums);
  if (/\bhours?\b|\bhrs?\b/.test(v)) return n * 60;
  if (/\bmin(ute)?s?\b/.test(v)) return n;
  if (/\bsec(ond)?s?\b/.test(v)) return n / 60;
  return null;
}

/* ---------- the hour and the season ---------- */
export function hourOf(h: number): Hour {
  if (h >= 5 && h < 9) return "dawn";
  if (h >= 9 && h < 17) return "day";
  if (h >= 17 && h < 21) return "dusk";
  return "night";
}
export function seasonOf(month: number): Season {
  if (month <= 1 || month === 11) return "winter";
  if (month <= 4) return "spring";
  if (month <= 7) return "summer";
  return "autumn";
}

/** Today's pour: chosen by the hour and the season, steady through the day. */
export function todaysPour(d: Date, hour: Hour = hourOf(d.getHours())): Elixir {
  const season = seasonOf(d.getMonth());
  const fits = ELIXIRS.filter((e) => e.hours.includes(hour) && e.seasons.includes(season) && e.safety.pregnancy.level !== "avoid" && e.safety.children.level !== "avoid");
  const pool = fits.length ? fits : ELIXIRS;
  const day = Math.floor(d.getTime() / 86400000);
  return pool[day % pool.length];
}

export const HOUR_WORDS: Record<Hour, string> = {
  dawn: "Early morning at the Café. The kettle is on and the first light is on the jars.",
  day: "Daytime at the Café. The glasshouse doors are open and the counter is busy.",
  dusk: "Evening at the Café. The lamps are lit over the counter and the pots are slower.",
  night: "Night at the Café. One lamp, one kettle, and the calming jars within reach.",
};

export const TASTE_WORDS: Record<string, string> = {
  sweet: "Sweet", bitter: "Bitter", sour: "Sour", pungent: "Pungent", salty: "Salty", astringent: "Astringent", aromatic: "Aromatic", bland: "Bland",
};
export const tempWord = (t: number) => (t <= -2 ? "Cold" : t === -1 ? "Cooling" : t === 0 ? "Neutral" : t === 1 ? "Warming" : "Hot");
export const moistWord = (m: number) => (m < 0 ? "Drying" : m > 0 ? "Moistening" : "Balanced");
