import type { Config } from "tailwindcss";

/**
 * ANW design tokens.
 *
 * Locked brand: ink green #122018, parchment #F7F2E4, gold #D9B565, copper #A8582E.
 * Night palette (Direction A) for the public site and the student's study;
 * paper palette (Direction B) for lesson letters, diplomas and the ledger.
 *
 * Legacy keys (cream, green, greenDeep, textMuted, border…) are kept so the
 * admin console and untouched screens keep compiling and rendering.
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Brand ────────────────────────────────────────────────────
        ink: { DEFAULT: "#122018", soft: "#1A2C21", lift: "#1F3427" },
        night: {
          DEFAULT: "#0B1510",
          raised: "#0F1B14",
          deep: "#070E0A",
          soft: "#13241A",
        },
        parchment: {
          DEFAULT: "#F7F2E4",
          paper: "#FBF8EE",
          aged: "#EFE8D6",
          vellum: "#E6DCC2",
          fold: "#DCD0B0",
          rule: "#C9BA94",
          tab: "#D3C5A0",
        },
        gold: { DEFAULT: "#D9B565", light: "#F0D58C", deep: "#9C7C36" },
        copper: { DEFAULT: "#A8582E", deep: "#8E4824" },
        moss: { DEFAULT: "#5E7A4E", deep: "#3F5A34", lit: "#8FBF7A" },
        sepia: { DEFAULT: "#5A5A48", deep: "#33402F" },
        // ── Legacy (kept for admin + untouched screens) ─────────────
        cream: "#faf8f4",
        cream2: "#f5f1ea",
        cream3: "#ede8de",
        green: "#4a7c59",
        greenLight: "#6aab7e",
        greenDeep: "#2d5240",
        goldLight: "#F0D58C",
        text: "#1a1a1a",
        textMuted: "#6b6459",
        border: "#e2ddd5",
      },
      fontFamily: {
        display: ["var(--font-garamond)", "Garamond", "Georgia", "serif"],
        sans: ["var(--font-garamond)", "Georgia", "serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
        script: ["var(--font-pinyon)", "cursive"],
        // Legacy alias: everything that asked for Playfair now gets Garamond.
        playfair: ["var(--font-garamond)", "Garamond", "Georgia", "serif"],
      },
      borderRadius: {
        card: "2px",
      },
      boxShadow: {
        card: "0 2px 12px rgba(0,0,0,0.08)",
        "card-hover": "0 6px 24px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
        letter: "0 24px 60px rgba(18,32,24,0.16)",
        plate: "0 40px 120px rgba(0,0,0,0.55)",
        lamp: "0 0 12px #D9B565",
      },
      letterSpacing: {
        label: "0.24em",
        eyebrow: "0.28em",
      },
      maxWidth: {
        campus: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
