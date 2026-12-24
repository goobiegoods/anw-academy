/**
 * The bridge from the garden to the Café. Each herb card lists the Café
 * recipes that use it; the last room of the walk opens onto the Café itself.
 * Reads the Café's own recipe list (lib/cafe), so the two never drift apart.
 */
import { ELIXIRS, HERBS as CAFE_HERBS } from "@/lib/cafe";

export type CafeLink = { name: string; href: string; note?: string };

/** The Café's front door. */
export const CAFE_HREF: string | null = "/cafe";

/** Café recipes that use a herb (by garden herb key). */
export function cafeFor(key: string): CafeLink[] {
  const herb = CAFE_HERBS.find((h) => h.key === key || h.plantKey === key);
  if (!herb) return [];
  return ELIXIRS.filter((e) => e.herbs.includes(herb.key)).map((e) => ({ name: e.name, href: `/cafe/${e.slug}`, note: e.line }));
}
