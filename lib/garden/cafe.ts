/**
 * The bridge from the garden to the Café. Each herb card lists the Café
 * recipes that use it and its jar in the pantry; the last room of the walk
 * opens onto the Café itself. Reads the Café's own recipe list (lib/cafe),
 * so the two never drift apart.
 */
import { ELIXIRS, HERBS as CAFE_HERBS } from "@/lib/cafe";

export type CafeLink = { name: string; href: string; note?: string };

/** The Café's front door. */
export const CAFE_HREF: string | null = "/cafe";

/** Café herbs a garden plant also answers for (the rose gives petals and hips). */
const ALSO: Record<string, string[]> = { rose: ["rosehip"] };

/** Café recipes that use a herb (by garden herb key), up to four, then its pantry jar. */
export function cafeFor(key: string): CafeLink[] {
  const jars = CAFE_HERBS.filter((h) => h.key === key || h.plantKey === key || ALSO[key]?.includes(h.key));
  if (!jars.length) return [];
  const keys = new Set(jars.map((j) => j.key));
  const cups = ELIXIRS.filter((e) => e.herbs.some((k) => keys.has(k))).map((e) => ({ name: e.name, href: `/cafe/${e.slug}`, note: e.line }));
  return [...cups.slice(0, 4), { name: "Its jar in the pantry", href: `/cafe/pantry#${jars[0].key}`, note: "Its taste and nature, and every cup it goes into" }];
}
