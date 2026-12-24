/**
 * The tasting journal and café card, kept in the student's own browser
 * (localStorage). Nothing is sent anywhere. A later version can move this to
 * the student record once Orel decides it should count toward study.
 */
import type { Taste } from "./types";

export type Tasting = { slug: string; at: string; tastes: Taste[]; warmth: number; note: string };
export type SavedBlend = { id: string; name: string; herbs: string[]; at: string };
type Store = { tastings: Tasting[]; blends: SavedBlend[] };

const KEY = "anw-cafe-journal";
const EVENT = "anw:cafe";

function read(): Store {
  if (typeof window === "undefined") return { tastings: [], blends: [] };
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { tastings: Array.isArray(v.tastings) ? v.tastings.slice(-500) : [], blends: Array.isArray(v.blends) ? v.blends.slice(-100) : [] };
  } catch {
    return { tastings: [], blends: [] };
  }
}
function write(s: Store) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  cache = null;
  window.dispatchEvent(new CustomEvent(EVENT));
}

let cache: { raw: string | null; value: Store } | null = null;
/** Stable snapshot for useSyncExternalStore. */
export function snapshot(): Store {
  const raw = typeof window === "undefined" ? null : localStorage.getItem(KEY);
  if (cache && cache.raw === raw) return cache.value;
  cache = { raw, value: read() };
  return cache.value;
}
const EMPTY: Store = { tastings: [], blends: [] };
export const serverSnapshot = () => EMPTY;
export function subscribe(cb: () => void) {
  const on = (e: Event) => { if (e.type === EVENT || (e as StorageEvent).key === KEY) cb(); };
  window.addEventListener(EVENT, on);
  window.addEventListener("storage", on);
  return () => { window.removeEventListener(EVENT, on); window.removeEventListener("storage", on); };
}

export function addTasting(t: Omit<Tasting, "at">) {
  const s = read();
  s.tastings.push({ ...t, note: t.note.slice(0, 2000), at: new Date().toISOString() });
  write(s);
}
export function removeTasting(at: string) {
  const s = read();
  s.tastings = s.tastings.filter((t) => t.at !== at);
  write(s);
}
export function saveBlend(name: string, herbs: string[]) {
  const s = read();
  s.blends.push({ id: Math.random().toString(36).slice(2, 10), name: name.slice(0, 60) || "My blend", herbs: herbs.slice(0, 6), at: new Date().toISOString() });
  write(s);
}
export function removeBlend(id: string) {
  const s = read();
  s.blends = s.blends.filter((b) => b.id !== id);
  write(s);
}
