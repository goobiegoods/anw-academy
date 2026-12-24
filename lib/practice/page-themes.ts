// Looks for a practitioner's own page. Colours come from each school's world.
export const PAGE_THEMES = {
  garden: { label: "Walled garden (herbal)", bg: "#F4EFE1", ink: "#1F2A1C", accent: "#5E7A4E", band: "#2F4A2A", bandInk: "#F4EFE1", mark: "❦" },
  remedy: { label: "Apothecary shelf (homeopathy)", bg: "#F6F1EA", ink: "#2A1F1A", accent: "#8E4824", band: "#3A2A22", bandInk: "#F6F1EA", mark: "✣" },
  meridian: { label: "Five elements (TCM)", bg: "#F3EEE6", ink: "#1E1A17", accent: "#A3322B", band: "#1E1A17", bandInk: "#F3EEE6", mark: "☯" },
} as const;
export type PageThemeKey = keyof typeof PAGE_THEMES;
export const isTheme = (v: string): v is PageThemeKey => v in PAGE_THEMES;

export type PageService = { name: string; length?: string; price?: string; blurb?: string };

export const RESERVED_SLUGS = new Set(["admin", "api", "login", "practitioner", "dashboard", "care", "with", "anw", "academy", "new", "edit"]);
export function cleanSlug(v: string) {
  return v.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
}
