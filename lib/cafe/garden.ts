/**
 * Where the Café's herbs grow: the rooms of the garden walk (lib/garden).
 * A herb the garden doesn't grow, such as cardamom or black pepper, comes
 * from the larder: bought dried, the way most kitchens keep spices.
 */
import { HERB_BY_KEY as GARDEN, ROOM_BY_KEY, ROOMS } from "@/lib/garden/herbs";
import type { Herb } from "./types";
import { HERBS } from "./index";

export type Spot = { room: string; numeral: string; roomKey: string; href: string; page: string } | null;

export function gardenSpot(h: Herb): Spot {
  const g = GARDEN.get(h.key) ?? (h.plantKey ? GARDEN.get(h.plantKey) : undefined) ?? (h.key === "rosehip" ? GARDEN.get("rose") : undefined);
  if (!g) return null;
  const room = ROOM_BY_KEY.get(g.room);
  if (!room) return null;
  return { room: room.name, numeral: room.numeral, roomKey: room.key, href: `/garden#${g.key}`, page: `/garden/herbs/${g.key}` };
}

export const LARDER = { key: "larder", numeral: "", name: "The larder", line: "Spices and dried fruits the garden doesn't grow, bought in the way most kitchens keep them." };

/** Café herbs grouped by garden room, in the order of the walk, then the larder. */
export function herbsByRoom() {
  const groups = ROOMS.map((r) => ({ key: r.key, numeral: r.numeral, name: r.name, line: r.line, herbs: HERBS.filter((h) => gardenSpot(h)?.roomKey === r.key) })).filter((g) => g.herbs.length);
  const larder = HERBS.filter((h) => !gardenSpot(h));
  return larder.length ? [...groups, { ...LARDER, herbs: larder }] : groups;
}

/** For a garden or Café herb key: the herb, its Café cups and its pantry card. */
export function cafeForPlant(key: string) {
  const herb = HERBS.find((h) => h.key === key || h.plantKey === key);
  if (!herb) return null;
  return { herb, pantryHref: `/cafe/pantry#${herb.key}` };
}
