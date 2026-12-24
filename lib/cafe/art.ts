/**
 * Herbarium drawings for the Café pantry: the herbarium forms from
 * lib/world/botanical.ts, plus the parts the Café needs that the garden
 * plates don't draw (bark, root, pod, berry, seed, mushroom). Same ink and
 * wash, same 100×130 plate. Pure strings, rendered on the server.
 */
import { plateSvg } from "@/lib/world/botanical";

const INK = "#3d4a3a";
const p = (d: string, fill = "none", w = 1, op = 1) => `<path d="${d}" fill="${fill}" fill-opacity="${op}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const EXTRA: Record<string, (t: string) => string> = {
  /* Rolled quills of bark, tied with string. */
  bark: (t) => {
    let s = "";
    [[34, -8], [50, 0], [66, 8]].forEach(([x, a], i) => {
      s += `<g transform="translate(${x} 66) rotate(${a})">` +
        p("M-7 -46 C-9 -16 -9 16 -7 46 L7 46 C9 16 9 -16 7 -46 Z", t, 1, 0.38) +
        p("M-7 -46 C-2 -50 4 -50 7 -46 C2 -42 -3 -42 -7 -46Z", t, 0.9, 0.6) +
        p(`M-3 -38 C-4 -10 -4 12 -3 40`, "none", 0.5) + p(`M3 -30 C2 -4 2 18 3 36`, "none", 0.5) +
        Array.from({ length: 5 }, (_, k) => p(`M-6 ${-30 + k * 16} l4 2`, "none", 0.5)).join("") +
        `</g>`;
      void i;
    });
    return s + p("M26 72 C40 78 60 78 74 70", "none", 1.3) + p("M30 76 C42 82 58 82 72 74", "none", 0.7);
  },
  /* A knobbly rhizome or root with rootlets. */
  root: (t) =>
    p("M18 78 C24 64 38 66 44 70 C50 58 64 56 70 64 C78 58 88 64 84 76 C80 88 64 84 58 86 C50 94 36 92 30 86 C20 90 12 86 18 78Z", t, 1.1, 0.4) +
    p("M44 70 C46 76 46 82 44 86", "none", 0.6) + p("M70 64 C68 72 66 78 62 84", "none", 0.6) +
    p("M30 86 C28 96 24 104 20 112", "none", 0.8) + p("M42 90 C42 100 44 108 40 118", "none", 0.8) + p("M58 86 C60 96 64 104 62 114", "none", 0.8) + p("M76 82 C80 92 84 98 86 106", "none", 0.8) +
    p("M50 60 C50 48 52 38 50 24", "none", 1.1) + p("M50 40 C44 34 40 26 42 18", "none", 0.8) + p("M50 34 C56 28 60 20 58 12", "none", 0.8) +
    `<g transform="translate(50 30) rotate(-30)">${p("M0 0 C5 -5 5 -13 0 -18 C-5 -13 -5 -5 0 0Z", t, 0.8, 0.3)}</g><g transform="translate(51 26) rotate(28)">${p("M0 0 C5 -5 5 -13 0 -18 C-5 -13 -5 -5 0 0Z", t, 0.8, 0.3)}</g>`,
  /* A long taproot with fine side roots, leaves above. */
  taproot: (t) =>
    p("M46 52 C44 70 46 92 50 122 C54 92 56 70 54 52 Z", t, 1.1, 0.42) +
    p("M48 64 C40 68 34 72 28 80", "none", 0.7) + p("M52 76 C60 80 66 86 70 94", "none", 0.7) + p("M49 90 C42 94 38 100 36 108", "none", 0.6) + p("M51 100 C56 104 60 110 62 116", "none", 0.6) +
    p("M48 60 h4 M48 72 h4 M49 84 h3 M49 96 h2", "none", 0.5) +
    p("M50 52 C50 40 50 30 50 16", "none", 1.1) +
    [[-55, 44, 22], [55, 44, 22], [-35, 30, 18], [35, 30, 18], [0, 18, 14]].map(([a, y, l]) => `<g transform="translate(50 ${y}) rotate(${a})">${p(`M0 0 C${l * 0.4} -${l * 0.3} ${l * 0.4} -${l * 0.75} 0 -${l} C-${l * 0.4} -${l * 0.75} -${l * 0.4} -${l * 0.3} 0 0Z`, "#5e7a5a", 0.9, 0.25)}</g>`).join(""),
  /* A bulb of garlic with its cloves and stalk. */
  bulb: (t) =>
    p("M50 62 C70 62 80 80 78 96 C76 110 62 116 50 116 C38 116 24 110 22 96 C20 80 30 62 50 62Z", t, 1.1, 0.5) +
    p("M50 64 C42 76 40 100 46 116 M50 64 C58 76 60 100 54 116 M50 64 C34 72 28 92 32 110 M50 64 C66 72 72 92 68 110", "none", 0.7) +
    p("M50 62 C50 48 52 34 50 12", "none", 1.3) + p("M50 40 C56 30 62 22 70 18", "none", 0.8) + p("M50 34 C44 26 38 20 30 18", "none", 0.8) +
    p("M40 116 l-4 8 M46 117 l-1 8 M54 117 l1 8 M60 116 l4 8", "none", 0.6),
  /* A cacao pod on its stalk, opened to show beans. */
  pod: (t) =>
    p("M50 10 C50 16 50 20 50 24", "none", 1.3) +
    p("M50 24 C70 26 78 52 74 76 C70 100 58 112 50 114 C42 112 30 100 26 76 C22 52 30 26 50 24Z", t, 1.1, 0.4) +
    p("M50 24 C46 50 46 88 50 114", "none", 0.6) + p("M38 30 C34 56 36 90 44 110", "none", 0.5) + p("M62 30 C66 56 64 90 56 110", "none", 0.5) +
    [[78, 96], [84, 106], [90, 98], [86, 116]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.4" fill="${t}" fill-opacity=".7" stroke="${INK}" stroke-width=".8"/>`).join("") +
    p("M14 40 C20 34 30 34 34 38 C28 44 20 44 14 40Z", "#5e7a5a", 0.8, 0.3),
  /* A spray of berries. */
  berry: (t) =>
    p("M50 122 C50 100 48 80 52 60", "none", 1.2) + p("M52 60 C44 50 36 46 30 46", "none", 0.8) + p("M52 60 C60 50 68 48 74 50", "none", 0.8) + p("M52 60 C52 50 54 42 54 34", "none", 0.8) +
    [[30, 46], [26, 52], [34, 52], [74, 50], [78, 56], [70, 56], [54, 34], [50, 28], [58, 28], [54, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${t}" fill-opacity=".75" stroke="${INK}" stroke-width=".7"/>`).join("") +
    `<g transform="translate(50 96) rotate(-55)">${p("M0 0 C6 -6 6 -16 0 -22 C-6 -16 -6 -6 0 0Z", "#5e7a5a", 0.9, 0.28)}</g><g transform="translate(50 86) rotate(50)">${p("M0 0 C6 -6 6 -16 0 -22 C-6 -16 -6 -6 0 0Z", "#5e7a5a", 0.9, 0.28)}</g>`,
  /* Seeds and pods scattered on the plate. */
  seed: (t) =>
    [[30, 40, 20], [56, 30, -30], [70, 58, 60], [38, 72, -10], [60, 86, 35], [34, 100, 70], [72, 106, -40]].map(([x, y, a]) =>
      `<g transform="translate(${x} ${y}) rotate(${a})">${p("M0 -12 C7 -8 7 8 0 12 C-7 8 -7 -8 0 -12Z", t, 1, 0.45)}${p("M0 -11 V11", "none", 0.5)}</g>`).join(""),
  /* A bracket mushroom with a lacquered cap. */
  mushroom: (t) =>
    p("M12 70 C16 46 40 34 60 36 C80 38 92 52 90 64 C76 62 64 66 54 72 C40 80 24 78 12 70Z", t, 1.1, 0.55) +
    p("M20 66 C34 54 54 48 82 54", "none", 0.6) + p("M28 70 C42 60 58 56 80 60", "none", 0.5) +
    p("M54 72 C54 86 52 100 48 118", "none", 1.3) + p("M58 72 C58 88 58 102 56 118", "none", 0.8) +
    p("M30 118 C42 114 62 114 74 118", "none", 1),
};

/** SVG for a herb card. Extra Café forms first, then the herbarium forms. */
export function herbSvg(artKey: string): string {
  const [form, tint] = (artKey || "").split(":");
  const draw = EXTRA[form];
  if (!draw) return plateSvg(artKey);
  return `<svg viewBox="0 0 100 130" aria-hidden="true">${draw(tint || "#a8582e")}</svg>`;
}

/* ---------- the drawn cup on each recipe card ---------- */
const LIQUID: Record<string, string> = {
  "cacao-and-water": "#5a3220", "garden-water": "#d8e4c8", "cacao-husk-tea": "#8a4a2a",
  "peppermint-tea": "#9ab04a", "chamomile-two-ways": "#e0c060", "lemon-balm-tea": "#c8d070", "nettle-overnight": "#4a6a2a",
  "evening-blend": "#d8b860", "after-supper-blend": "#b8a850", "winter-three": "#a89a4a", "tulsi-and-rose": "#c88060",
  "cold-hibiscus": "#a8203a", "cold-marshmallow": "#e8dcc8",
  "ginger-simmered": "#d8a040", "masala-chai": "#b07a4a", "roasted-root-coffee": "#3a2418", "licorice-root": "#a87830",
  "ceylon-cinnamon-bark": "#a0482a", "slippery-elm-gruel": "#d8c4a0", "willow-bark": "#a8803a", "cramp-bark": "#8a4a30", "wild-cherry-bark": "#7a3028", "reishi-long-simmer": "#5a2a1a",
  "golden-milk": "#e8b030", "ashwagandha-moon-milk": "#e0d0b0", "forest-cacao": "#6a4030",
  "elderberry-syrup": "#3a1430", "cellar-oxymel": "#c8903a", "thyme-honey": "#d8a030", "rosehip-syrup": "#c03a20",
  "astragalus-broth": "#d8b060", "ginger-scallion-broth": "#d8c880", "goji-ginger-congee": "#efe6d8",
};
type Vessel = "teacup" | "glass" | "mug" | "bowl" | "bottle";
const VESSEL: Record<string, Vessel> = { "first-cup": "teacup", "leaf-flower": "teacup", "cold-pot": "glass", "seed-root": "mug", "bark-wood": "mug", milks: "bowl", "honey-vinegar": "bottle", broth: "bowl" };

/** A cup of this recipe, steaming if it's served hot. Ink and wash, like the plates. */
export function cupSvg(slug: string, rung: string, hot: boolean): string {
  const c = LIQUID[slug] ?? "#c8903a";
  const v = VESSEL[rung] ?? "teacup";
  const steam = hot ? [38, 50, 62].map((x, i) => `<path class="cup-steam" style="animation-delay:${i * 1.1}s" d="M${x} 40 c-6 -8 6 -14 0 -22 c-6 -8 6 -14 0 -20" fill="none" stroke="#f2ecdc" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>`).join("") : "";
  const body: Record<Vessel, string> = {
    teacup: `${p("M22 58 h56 c0 26 -12 40 -28 40 c-16 0 -28 -14 -28 -40Z", "#f4ecd8", 1.3)}<ellipse cx="50" cy="58" rx="28" ry="6" fill="${c}" stroke="${INK}" stroke-width="1"/>${p("M78 64 c14 0 14 18 -2 18", "none", 1.6)}${p("M14 102 c10 6 62 6 72 0", "#efe6cf", 1.1)}`,
    glass: `${p("M28 46 l6 56 h32 l6 -56Z", "rgba(240,240,230,.25)", 1.3)}${p("M30 60 l5 40 h30 l5 -40Z", c, 0.8, 0.85)}<rect x="40" y="64" width="9" height="9" fill="#fff" fill-opacity=".5" transform="rotate(14 44 68)"/><rect x="52" y="74" width="8" height="8" fill="#fff" fill-opacity=".45" transform="rotate(-10 56 78)"/>${p("M58 40 l10 -16", "none", 2)}<circle cx="70" cy="22" r="5" fill="#4f7a4a"/>`,
    mug: `${p("M26 48 h44 v46 c0 6 -4 8 -8 8 h-28 c-4 0 -8 -2 -8 -8Z", "#e8dcc4", 1.3)}<ellipse cx="48" cy="50" rx="21" ry="4.5" fill="${c}" stroke="${INK}" stroke-width="1"/>${p("M70 58 c16 0 16 26 0 26", "none", 2)}`,
    bowl: `${p("M14 58 h72 c0 26 -16 40 -36 40 c-20 0 -36 -14 -36 -40Z", "#f4ecd8", 1.3)}<ellipse cx="50" cy="58" rx="36" ry="7" fill="${c}" stroke="${INK}" stroke-width="1"/>${p("M40 104 h20", "none", 3)}`,
    bottle: `${p("M40 30 h20 v14 c10 6 14 14 14 24 v30 c0 4 -3 6 -6 6 h-36 c-3 0 -6 -2 -6 -6 v-30 c0 -10 4 -18 14 -24Z", "rgba(240,240,230,.25)", 1.3)}${p("M28 70 c0 -6 4 -10 8 -12 h28 c4 2 8 6 8 12 v28 c0 2 -2 4 -4 4 h-36 c-2 0 -4 -2 -4 -4Z", c, 0.8, 0.9)}<rect x="38" y="22" width="24" height="10" fill="#a8873f" stroke="${INK}" stroke-width="1"/><rect x="34" y="76" width="32" height="16" fill="#efe6cf" stroke="${INK}" stroke-width=".8"/>`,
  };
  return `<svg viewBox="0 0 100 110" aria-hidden="true">${steam}${body[v]}</svg>`;
}
