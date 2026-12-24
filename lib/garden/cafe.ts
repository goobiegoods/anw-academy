/**
 * The bridge from the garden to the Café. Each herb card lists the Café
 * recipes that use it; the last room of the walk opens onto the Café itself.
 * Kept in one place so the garden reads the Café's own recipe list once both
 * live on the same branch.
 */
export type CafeLink = { name: string; href: string; note?: string };

/** The Café's front door, or null while the Café is not on this branch. */
export const CAFE_HREF: string | null = null;

/** Café recipes that use a herb (by garden herb key). */
export function cafeFor(_key: string): CafeLink[] {
  return [];
}
