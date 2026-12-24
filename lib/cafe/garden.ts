/**
 * Where the Café's herbs grow in the Academy garden. The garden can import
 * cafeForPlant(key) to show a plant's Café cups; the Café links to a bed with
 * gardenHref(bed).
 */
import type { BedKey } from "./types";
import { HERBS, ELIXIRS } from "./index";

export const GARDEN_BEDS: Record<BedKey, { name: string; line: string }> = {
  "walled-herb-garden": { name: "The walled herb garden", line: "The classic medicinals, sheltered by old brick." },
  "kitchen-beds": { name: "The kitchen beds", line: "The aromatics by the kitchen door, picked every day." },
  "meadow-edge": { name: "The meadow edge", line: "The nourishing weeds, left to grow where they want." },
  hedgerow: { name: "The hedgerow", line: "Roses, elder and wild cherry along the lane." },
  "woodland-walk": { name: "The woodland walk", line: "Willow by the pond, mushrooms on the logs, barks in the shade." },
  glasshouse: { name: "The glasshouse", line: "The warm-country plants: cacao, ginger, spices." },
};

export const gardenHref = (bed: BedKey) => `/garden?bed=${bed}#bed-${bed}`;

/** For a key in lib/world/plants.ts PLANTS or a Café herb key. */
export function cafeForPlant(key: string) {
  const herb = HERBS.find((h) => h.key === key || h.plantKey === key);
  if (!herb) return null;
  const elixirs = ELIXIRS.filter((e) => e.herbs.includes(herb.key)).map((e) => ({ slug: e.slug, name: e.name, href: `/cafe/${e.slug}` }));
  return { herb, bed: GARDEN_BEDS[herb.bed], pantryHref: `/cafe/pantry#${herb.key}`, elixirs };
}

export function herbsInBed(bed: BedKey) {
  return HERBS.filter((h) => h.bed === bed);
}
