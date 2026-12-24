/**
 * Garden plant drawings: the plate forms of lib/world/botanical.ts plus the
 * shapes a walled physic garden needs that a herbarium plate never did (trees,
 * shrubs in berry, roots below the soil, a bracket fungus). Same hand: ink
 * line with a pale wash of the plant's colour, viewBox 0 0 100 130, pure
 * strings. In the garden the ink is re-coloured by CSS for the hour.
 */
import { plateSvg } from "@/lib/world/botanical";

const INK = "#3d4a3a";
const n = (v: number) => +v.toFixed(1);
const stem = (d: string, w = 1.3) => `<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;

/** Small seeded wobble so repeated shapes don't look stamped. */
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function blob(cx: number, cy: number, r: number, tint: string, op = 0.3, seed = 1) {
  const R = rng(seed);
  const pts = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2, rr = r * (0.82 + R() * 0.3);
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.86];
  });
  const d = pts.map(([x, y], i) => {
    const [px, py] = pts[(i + pts.length - 1) % pts.length];
    return `${i ? "" : `M${n((px + x) / 2)} ${n((py + y) / 2)} `}Q${n(px)} ${n(py)} ${n((px + x) / 2)} ${n((py + y) / 2)}`;
  }).join(" ") + "Z";
  return `<path d="${d}" fill="${tint}" fill-opacity="${op}" stroke="${INK}" stroke-width="1"/>`;
}

function leafPair(x: number, y: number, a: number, l: number, tint: string) {
  return `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0 C${l * 0.4} -${l * 0.25} ${l * 0.42} -${l * 0.75} 0 -${l} C-${l * 0.42} -${l * 0.75} -${l * 0.4} -${l * 0.25} 0 0Z" fill="${tint}" fill-opacity=".3" stroke="${INK}" stroke-width=".9"/><path d="M0 0 V-${n(l * 0.9)}" stroke="${INK}" stroke-width=".5"/></g>`;
}

const FORMS: Record<string, (t: string) => string> = {
  /** A round-crowned tree; trunk and a few scaffold limbs show through. */
  tree: (t) => {
    const seed = [...t].reduce((a, c) => a * 31 + c.charCodeAt(0), 7);
    const R = rng(seed);
    const crown = Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2 + R();
      return blob(50 + Math.cos(a) * (14 + R() * 8), 52 + Math.sin(a) * (12 + R() * 6), 15 + R() * 7, t, 0.22 + R() * 0.12, seed + i);
    }).join("") + blob(50, 46 + R() * 6, 20 + R() * 5, t, 0.3, seed + 9);
    const marks = Array.from({ length: 22 }, () => { const x = 24 + R() * 52, y = 30 + R() * 42; return `<path d="M${n(x)} ${n(y)} q2 -3 4 0" stroke="${INK}" stroke-width=".55" fill="none"/>`; }).join("");
    return `<path d="M47 128 C48 110 46 96 44 82 L56 82 C54 96 52 110 53 128 Z" fill="${t}" fill-opacity=".12" stroke="${INK}" stroke-width="1.2"/>` +
      stem("M49 92 C42 82 34 74 26 66 M51 90 C58 80 66 72 76 64 M50 86 C50 72 50 60 50 44", 1.1) + crown + marks;
  },
  /** A weeping willow: long falling strands. */
  weeping: (t) =>
    `<path d="M46 128 C47 108 44 92 40 74 L60 74 C55 92 53 108 54 128 Z" fill="${t}" fill-opacity=".1" stroke="${INK}" stroke-width="1.2"/>` +
    stem("M48 82 C40 64 30 52 18 46 M52 80 C60 62 70 52 84 46 M50 76 C50 56 50 40 50 22", 1.1) +
    Array.from({ length: 17 }, (_, i) => {
      const x = 12 + i * 4.6, top = 26 + Math.abs(8 - i) * 2.2, len = 58 + ((i * 37) % 22);
      return `<path d="M${n(x)} ${n(top)} C${n(x + 3)} ${n(top + len * 0.4)} ${n(x - 2)} ${n(top + len * 0.7)} ${n(x + 1)} ${n(top + len)}" stroke="${t}" stroke-opacity=".85" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M${n(x)} ${n(top)} C${n(x + 3)} ${n(top + len * 0.4)} ${n(x - 2)} ${n(top + len * 0.7)} ${n(x + 1)} ${n(top + len)}" stroke="${INK}" stroke-width=".5" fill="none"/>`;
    }).join(""),
  /** A shrub in berry (hawthorn, guelder rose, raspberry, ashwagandha). */
  berry: (t) => {
    const R = rng(17);
    return stem("M50 128 C48 110 40 96 30 80 M50 128 C52 108 60 94 70 78 M50 120 C50 100 50 82 50 60") +
      [[30, 80, -30], [36, 70, 30], [70, 78, 30], [64, 68, -30], [50, 62, 0], [44, 92, -50], [58, 92, 50], [50, 76, 0]].map(([x, y, a]) => leafPair(x, y, a, 14, "#6a8a5a")).join("") +
      Array.from({ length: 16 }, (_, i) => {
        const x = 26 + R() * 48, y = 50 + R() * 46;
        return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(2.6 + R() * 1.2)}" fill="${t}" fill-opacity=".85" stroke="${INK}" stroke-width=".6"/>${i % 3 ? "" : `<circle cx="${n(x - 0.8)}" cy="${n(y - 0.9)}" r=".7" fill="#fff" fill-opacity=".7"/>`}`;
      }).join("");
  },
  /** Cacao: a slim trunk with ribbed pods growing straight from it. */
  pod: (t) =>
    `<path d="M47 128 C47 100 46 70 48 40 L53 40 C54 70 53 100 54 128 Z" fill="${t}" fill-opacity=".08" stroke="${INK}" stroke-width="1.1"/>` +
    stem("M50 52 C40 44 30 40 20 40 M50 48 C60 40 70 36 82 36 M50 44 C48 34 46 26 44 16", 1) +
    [[22, 38, -70], [34, 30, -40], [70, 30, 40], [82, 34, 70], [46, 18, -10], [58, 22, 20]].map(([x, y, a]) => leafPair(x, y, a, 18, "#4f7a4a")).join("") +
    [[44, 80, -20], [57, 94, 18], [43, 106, -12], [58, 66, 22]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 -14 C8 -12 9 8 0 14 C-9 8 -8 -12 0 -14Z" fill="${t}" fill-opacity=".55" stroke="${INK}" stroke-width=".9"/><path d="M0 -13 V13 M-4 -10 C-6 0 -5 8 -3 11 M4 -10 C6 0 5 8 3 11" stroke="${INK}" stroke-width=".45" fill="none"/></g>`).join(""),
  /** Oat and the grasses: nodding spikelets. */
  grass: (t) =>
    Array.from({ length: 7 }, (_, i) => {
      const x = 30 + i * 6.5, lean = (i - 3) * 5, top = 30 + (i % 3) * 6;
      return stem(`M${n(x)} 128 C${n(x)} 100 ${n(x + lean * 0.4)} 70 ${n(x + lean)} ${top}`, 0.9) +
        Array.from({ length: 5 }, (_, k) => { const yy = top + 6 + k * 9, xx = x + lean * (1 - (yy - top) / 98); return `<path d="M${n(xx)} ${n(yy)} c5 3 6 8 3 12 c-4 -2 -5 -7 -3 -12Z" fill="${t}" fill-opacity=".5" stroke="${INK}" stroke-width=".6"/>`; }).join("");
    }).join("") +
    `<path d="M26 128 C30 110 34 100 40 92 M74 128 C70 112 66 100 60 90" stroke="${INK}" stroke-width=".8" fill="none"/>`,
  /** A leafy herb with its knobbed rhizome drawn below a line of soil. */
  rhizome: (t) =>
    stem("M50 100 V40 M44 100 C42 80 36 66 30 56 M56 100 C58 80 64 66 70 56") +
    [[50, 70, -30, 20], [50, 58, 30, 18], [30, 58, -20, 16], [70, 58, 20, 16], [50, 46, 0, 14]].map(([x, y, a, l]) => leafPair(x, y, a, l, "#6a9a5a")).join("") +
    `<path d="M8 100 H92" stroke="${INK}" stroke-width=".7" stroke-dasharray="2 3"/>` +
    `<path d="M26 108 C30 102 40 103 46 106 C52 101 62 101 66 106 C72 104 80 106 78 112 C74 118 64 114 58 116 C52 120 42 118 38 114 C32 118 24 115 26 108Z" fill="${t}" fill-opacity=".6" stroke="${INK}" stroke-width=".9"/>` +
    stem("M34 116 l-3 8 M48 118 l1 9 M62 116 l3 8 M72 113 l5 6", 0.6),
  /** Reishi: lacquered shelves on a short log. */
  bracket: (t) =>
    `<path d="M14 118 C14 108 86 106 86 116 C86 126 14 128 14 118Z" fill="#8a6a4a" fill-opacity=".25" stroke="${INK}" stroke-width="1"/><ellipse cx="84" cy="116" rx="4" ry="6" fill="none" stroke="${INK}" stroke-width=".8"/>` +
    [[36, 104, 22], [60, 92, 26], [44, 78, 18]].map(([x, y, r]) => `<path d="M${x - r} ${y} C${x - r} ${y - r * 0.7} ${x + r} ${y - r * 0.7} ${x + r} ${y} C${x + r * 0.5} ${y + 4} ${x - r * 0.5} ${y + 4} ${x - r} ${y}Z" fill="${t}" fill-opacity=".6" stroke="${INK}" stroke-width=".9"/><path d="M${x - r * 0.7} ${y - 2} C${x - r * 0.6} ${y - r * 0.45} ${x + r * 0.6} ${y - r * 0.45} ${x + r * 0.7} ${y - 2}" stroke="#f2d49a" stroke-opacity=".6" stroke-width=".8" fill="none"/>`).join(""),
  /** Burdock: big low leaves and a candelabra of hooked burrs. */
  burr: (t) =>
    stem("M50 128 V40 M50 70 C42 62 36 56 30 46 M50 64 C58 56 64 50 70 40 M50 52 C46 46 44 40 42 32") +
    `<path d="M50 126 C30 124 14 112 18 96 C30 96 44 104 50 120Z M50 126 C70 124 86 112 82 96 C70 96 56 104 50 120Z" fill="#6a8a5a" fill-opacity=".28" stroke="${INK}" stroke-width="1"/>` +
    [[30, 44], [42, 30], [50, 38], [70, 38], [58, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#8a9a6a" fill-opacity=".35" stroke="${INK}" stroke-width=".7"/>` + Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<path d="M${n(x + Math.cos(a) * 5)} ${n(y + Math.sin(a) * 5)} l${n(Math.cos(a) * 2.5)} ${n(Math.sin(a) * 2.5)}" stroke="${INK}" stroke-width=".5"/>`; }).join("") + `<path d="M${x - 3} ${y - 5} q3 -4 6 0" fill="${t}" fill-opacity=".8" stroke="${INK}" stroke-width=".5"/>`).join(""),
  /** Passionflower: a climbing vine with one clock-face flower. */
  passion: (t) =>
    `<path d="M20 126 C34 112 24 96 40 88 C58 80 46 62 62 56 C74 50 68 36 80 28" stroke="${INK}" stroke-width="1.2" fill="none"/>` +
    [[30, 106, -40], [52, 78, 30], [70, 44, -20]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0 C-8 -6 -10 -14 -6 -18 C-3 -12 0 -12 0 -20 C0 -12 3 -12 6 -18 C10 -14 8 -6 0 0Z" fill="#6a8a5a" fill-opacity=".3" stroke="${INK}" stroke-width=".8"/></g>`).join("") +
    `<path d="M40 88 c6 -2 8 4 4 6 c-3 1 -4 -2 -2 -3 M62 56 c6 0 7 6 3 7" stroke="${INK}" stroke-width=".6" fill="none"/>` +
    `<g transform="translate(64 84)">${Array.from({ length: 10 }, (_, i) => `<ellipse transform="rotate(${i * 36}) translate(0 -10)" rx="3.6" ry="8" fill="#f4efe6" fill-opacity=".35" stroke="${INK}" stroke-width=".6"/>`).join("")}${Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2; return `<path d="M${n(Math.cos(a) * 4)} ${n(Math.sin(a) * 4)} L${n(Math.cos(a) * 13)} ${n(Math.sin(a) * 13)}" stroke="${t}" stroke-width="1.1"/>`; }).join("")}<circle r="3.6" fill="${t}" fill-opacity=".5" stroke="${INK}" stroke-width=".6"/><path d="M-3 -5 L3 5 M3 -5 L-3 5 M0 -6 V6" stroke="${INK}" stroke-width=".6"/></g>`,
};

/** SVG markup for a garden plant (garden forms first, then plate forms). */
export function plantSvg(art: string, cls = ""): string {
  const [form, tint] = (art || "daisy:#d9893a").split(":");
  const draw = FORMS[form];
  if (!draw) return cls ? plateSvg(art).replace("<svg ", `<svg class="${cls}" `) : plateSvg(art);
  return `<svg viewBox="0 0 100 130" aria-hidden="true"${cls ? ` class="${cls}"` : ""}>${draw(tint || "#d9893a")}</svg>`;
}

/**
 * One drawing per plant, defined once and reused: a <symbol> for the page's
 * sprite, and a small <svg><use/></svg> wherever the plant appears. The ink is
 * a CSS variable (--pi) so a plant in the moonlit garden and the same plant on
 * a paper card can each take their own colour.
 */
export function plantSymbol(key: string, art: string): string {
  const inner = plantSvg(art).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  return `<symbol id="gwp-${key}" viewBox="0 0 100 130">${inner.replaceAll(`stroke="${INK}"`, `style="stroke:var(--pi,${INK})"`).replaceAll(`fill="${INK}"`, `style="fill:var(--pi,${INK})"`)}</symbol>`;
}

export function plantUse(key: string): string {
  return `<svg viewBox="0 0 100 130" aria-hidden="true" focusable="false"><use href="#gwp-${key}"/></svg>`;
}

export const GARDEN_FORMS = Object.keys(FORMS);
