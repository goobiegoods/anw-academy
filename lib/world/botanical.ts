/**
 * Herbarium plate drawings. artKey = "<form>:<tint>" (see lib/world/plants.ts).
 * Line drawings in ink with a pale wash of the plant's colour. Pure strings,
 * so they render on the server and cost nothing on the client.
 */
const INK = "#3d4a3a";

function leaf(x: number, y: number, a: number, l = 16, w = 6) {
  return `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0 C${w} -${l * 0.3} ${w} -${l * 0.7} 0 -${l} C-${w} -${l * 0.7} -${w} -${l * 0.3} 0 0Z" fill="none" stroke="${INK}" stroke-width="1.1"/><path d="M0 0 V-${l * 0.9}" stroke="${INK}" stroke-width=".6"/></g>`;
}
const stem = (d: string, w = 1.3) => `<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;

function flowerHead(cx: number, cy: number, petals: number, len: number, tint: string, centre = "#8a5a2a", wash = 0.35) {
  let s = "";
  for (let i = 0; i < petals; i++) s += `<path transform="translate(${cx} ${cy}) rotate(${(i * 360) / petals})" d="M0 -${len * 0.22} C${len * 0.18} -${len * 0.45} ${len * 0.18} -${len * 0.8} 0 -${len} C-${len * 0.18} -${len * 0.8} -${len * 0.18} -${len * 0.45} 0 -${len * 0.22}Z" fill="${tint}" fill-opacity="${wash}" stroke="${INK}" stroke-width=".9"/>`;
  return s + `<circle cx="${cx}" cy="${cy}" r="${len * 0.26}" fill="${centre}" fill-opacity=".5" stroke="${INK}" stroke-width=".9"/>`;
}

const FORMS: Record<string, (t: string) => string> = {
  daisy: (t) => stem("M50 120 C50 96 48 80 50 58") + leaf(50, 100, -50, 20, 7) + leaf(50, 88, 48, 18, 6) + leaf(50, 76, -40, 14, 5) + flowerHead(50, 46, 14, 22, t),
  bell: (t) =>
    stem("M50 120 C50 96 54 74 58 54") +
    [[-60, 106], [60, 104], [-30, 112], [30, 113]].map(([a, y]) => `<g transform="translate(50 ${y}) rotate(${a})">${[0, 1, 2, 3, 4].map((i) => `<path d="M0 0 l${-3 + i * 1.5} -${8 + i * 3}" stroke="${INK}" stroke-width=".8"/>`).join("")}</g>`).join("") +
    `<path d="M58 54 C50 52 42 40 46 28 C52 34 56 40 58 50 C60 40 66 32 74 28 C76 40 66 52 58 54Z" fill="${t}" fill-opacity=".32" stroke="${INK}" stroke-width="1"/>` + stem("M58 54 C56 44 56 36 58 26", 0.8),
  spike: (t) =>
    stem("M50 122 V40") + leaf(50, 110, -35, 18, 4) + leaf(50, 104, 35, 18, 4) + leaf(50, 96, -30, 14, 3) +
    Array.from({ length: 11 }, (_, i) => `<ellipse cx="${50 + (i % 2 ? 4 : -4)}" cy="${78 - i * 4}" rx="3.2" ry="2.2" fill="${t}" fill-opacity=".45" stroke="${INK}" stroke-width=".7"/>`).join(""),
  umbel: (t) =>
    stem("M50 122 C50 100 50 80 50 62") + leaf(50, 104, -55, 20, 8) + leaf(50, 92, 50, 18, 7) +
    Array.from({ length: 9 }, (_, i) => { const a = -70 + i * 17.5, x = 50 + Math.sin((a * Math.PI) / 180) * 26, y = 60 - Math.cos((a * Math.PI) / 180) * 20; return stem(`M50 62 L${x.toFixed(1)} ${y.toFixed(1)}`, 0.7) + [0, 1, 2, 3].map((k) => `<circle cx="${(x + (k - 1.5) * 2.4).toFixed(1)}" cy="${(y - 2 - (k % 2) * 2).toFixed(1)}" r="1.6" fill="${t}" stroke="${INK}" stroke-width=".5"/>`).join(""); }).join(""),
  leafy: (t) =>
    stem("M50 122 V34") +
    [[110, -55, 24], [110, 55, 24], [92, -50, 22], [92, 50, 22], [74, -45, 18], [74, 45, 18], [58, -35, 13], [58, 35, 13]].map(([y, a, l]) => `<g transform="translate(50 ${y}) rotate(${a})"><path d="M0 0 C${l * 0.4} -${l * 0.25} ${l * 0.42} -${l * 0.75} 0 -${l} C-${l * 0.42} -${l * 0.75} -${l * 0.4} -${l * 0.25} 0 0Z" fill="${t}" fill-opacity=".28" stroke="${INK}" stroke-width="1"/><path d="M0 0 V-${l * 0.92}" stroke="${INK}" stroke-width=".6"/></g>`).join("") +
    `<path d="M50 34 c-4 -6 4 -10 0 -16" stroke="${INK}" stroke-width=".9" fill="none"/>`,
  needle: (t) =>
    stem("M50 124 C52 100 46 70 50 30") +
    Array.from({ length: 22 }, (_, i) => { const y = 116 - i * 4, side = i % 2 ? 1 : -1, l = 10 - i * 0.25; return `<path d="M${50 + side * 0.5} ${y} l${side * l} -${l * 0.45}" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>`; }).join("") +
    [0, 1, 2].map((i) => `<circle cx="${44 + i * 6}" cy="${40 + i * 7}" r="2.6" fill="${t}" fill-opacity=".6" stroke="${INK}" stroke-width=".6"/>`).join(""),
  fivepetal: (t) =>
    stem("M50 122 C50 100 50 80 50 60 M50 84 C40 76 34 64 32 54 M50 92 C60 84 66 74 70 64") + leaf(50, 106, -60, 14, 5) + leaf(50, 100, 60, 14, 5) +
    [[50, 52, 1], [32, 48, 0.75], [70, 58, 0.75]].map(([x, y, k]) => Array.from({ length: 5 }, (_, i) => `<ellipse transform="translate(${x} ${y}) rotate(${i * 72}) translate(0 -${7 * k})" rx="${4 * k}" ry="${6 * k}" fill="${t}" fill-opacity=".4" stroke="${INK}" stroke-width=".8"/>`).join("") + `<circle cx="${x}" cy="${y}" r="${2 * k}" fill="#8a5a2a" fill-opacity=".6"/>`).join(""),
  dandelion: (t) =>
    stem("M50 122 C50 104 50 80 50 58") +
    [[-60, 24], [60, 24], [-30, 20], [30, 20]].map(([a, l]) => `<g transform="translate(50 118) rotate(${a})"><path d="M0 0 l-3 -${l * 0.3} l3 -2 l-4 -${l * 0.3} l4 -2 l-3 -${l * 0.3} l3 0 C4 -${l * 0.6} 3 -${l * 0.3} 0 0Z" fill="none" stroke="${INK}" stroke-width=".9"/></g>`).join("") +
    flowerHead(50, 46, 22, 18, t, t, 0.5),
  fan: (t) =>
    stem("M50 124 C48 100 52 80 50 56") +
    [[96, -40], [86, 40], [72, -30], [60, 25]].map(([y, a]) => `<g transform="translate(50 ${y}) rotate(${a})"><path d="M0 0 L-14 -22 C-6 -28 6 -28 14 -22 Z" fill="${t}" fill-opacity=".35" stroke="${INK}" stroke-width=".9"/><path d="M0 0 L-6 -24 M0 0 L0 -26 M0 0 L6 -24" stroke="${INK}" stroke-width=".5"/></g>`).join(""),
  vine: (t) =>
    `<path d="M24 122 C40 110 30 94 46 86 C64 78 52 62 66 54 C78 46 70 32 80 24" stroke="${INK}" stroke-width="1.2" fill="none"/>` +
    [[34, 104, -40], [52, 82, 30], [62, 58, -30], [74, 34, 20]].map(([x, y, a]) => leaf(x, y, a, 16, 8)).join("") +
    [[40, 96], [58, 70], [70, 46]].map(([x, y]) => `<path d="M${x} ${y} c4 2 6 -2 9 1 c-2 3 -6 2 -9 -1" stroke="${INK}" stroke-width=".7" fill="none"/><circle cx="${x + 10}" cy="${y + 6}" r="2.6" fill="${t}" fill-opacity=".7" stroke="${INK}" stroke-width=".5"/>`).join(""),
  seal: () => "",
};

/** SVG for a plate. Unknown keys fall back to a daisy in gold. */
export function plateSvg(artKey: string): string {
  const [form, tint] = (artKey || "daisy:#d9893a").split(":");
  const draw = FORMS[form] || FORMS.daisy;
  return `<svg viewBox="0 0 100 130" aria-hidden="true">${draw(tint || "#d9893a")}</svg>`;
}

export const PLATE_FORMS = Object.keys(FORMS).filter((f) => f !== "seal");
