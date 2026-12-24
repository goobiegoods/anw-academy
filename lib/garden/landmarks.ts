/**
 * What stands behind the beds in each room of the garden walk. Each is an SVG
 * string (viewBox 0 0 800 400, ground at y=400) painted with the scene's s-*
 * classes, so the hour of the day lights it exactly as it lights the campus
 * scene (app/ds.css › ANW scene lighting).
 */

const lantern = (x: number, y: number, r = 1) =>
  `<g transform="translate(${x} ${y}) scale(${r})"><circle r="34" class="s-glow" fill="url(#gwGlow)"/><path d="M-7 -12 h14 l3 4 v14 l-3 4 h-14 l-3 -4 v-14Z" class="s-trim" opacity=".9"/><rect x="-6" y="-7" width="12" height="13" class="s-lit"/><path d="M-5 -16 h10 l-5 -5Z" class="s-trim"/></g>`;

const defs = `<defs><radialGradient id="gwGlow"><stop offset="0" class="s-lit-stop" stop-opacity=".55"/><stop offset="1" class="s-lit-stop" stop-opacity="0"/></radialGradient></defs>`;

function hedge(x: number, w: number, h: number, cls = "s-leaf1", seed = 1): string {
  let d = `M${x} 400 V${400 - h * 0.7}`;
  const bumps = Math.max(3, Math.round(w / 38));
  for (let i = 0; i < bumps; i++) {
    const x0 = x + (w / bumps) * i, x1 = x0 + w / bumps, top = 400 - h - ((i * 37 + seed * 13) % 17);
    d += ` Q${x0 + (x1 - x0) / 2} ${top - 10} ${x1} ${400 - h * 0.7 - ((i * 11 + seed) % 9)}`;
  }
  return `<path d="${d} V400Z" class="${cls}"/>`;
}

const dots = (n: number, x: number, y: number, w: number, h: number, cls: string, r = 3, seed = 1) => {
  let s = seed, out = "";
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280; const a = s / 233280;
    s = (s * 9301 + 49297) % 233280; const b = s / 233280;
    out += `<circle cx="${(x + a * w).toFixed(0)}" cy="${(y + b * h).toFixed(0)}" r="${r}" class="${cls}"/>`;
  }
  return out;
};

const LANDMARKS: Record<string, string> = {
  gate:
    hedge(-600, 850, 150, "s-leaf1", 2) + hedge(550, 850, 150, "s-leaf1", 5) + hedge(-600, 830, 110, "s-leaf2", 3) + hedge(570, 830, 110, "s-leaf2", 7) +
    /* pillars */
    `<rect x="262" y="150" width="56" height="250" class="s-stone"/><rect x="482" y="150" width="56" height="250" class="s-stone"/>` +
    `<rect x="256" y="140" width="68" height="14" class="s-stone2"/><rect x="476" y="140" width="68" height="14" class="s-stone2"/>` +
    `<circle cx="290" cy="124" r="15" class="s-stone"/><circle cx="510" cy="124" r="15" class="s-stone"/>` +
    [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M262 ${180 + i * 28} h56 M482 ${180 + i * 28} h56" stroke-width="1.5" style="stroke:var(--stone-2)"/>`).join("") +
    /* arch of climbing rose */
    `<path d="M290 140 C300 40 500 40 510 140" fill="none" style="stroke:var(--trunk)" stroke-width="6"/>` +
    `<path d="M290 140 C300 40 500 40 510 140" fill="none" style="stroke:var(--leaf-2)" stroke-width="22" stroke-linecap="round" stroke-dasharray="26 10" opacity=".95"/>` +
    dots(26, 300, 56, 200, 60, "s-b2", 4, 3) + dots(12, 296, 90, 30, 60, "s-b2", 3.5, 9) + dots(12, 476, 90, 30, 60, "s-b2", 3.5, 4) +
    /* the open wicket gate */
    `<g style="stroke:var(--wood)" stroke-width="6" fill="none"><path d="M330 400 V250 M330 250 L390 236 V400 M330 290 L390 280 M330 340 L390 332 M330 300 L390 380"/></g>` +
    `<path d="M410 400 V246 h60 V400" fill="none" style="stroke:var(--path-edge)" stroke-width="2" stroke-dasharray="4 6"/>` +
    lantern(400, 118) +
    /* sign */
    `<g transform="translate(600 250)"><rect x="-4" y="0" width="8" height="150" class="s-wood2"/><rect x="-74" y="-46" width="148" height="52" class="s-wood"/><rect x="-68" y="-40" width="136" height="40" fill="none" class="s-trim-s" stroke-width="1"/><text x="0" y="-24" text-anchor="middle" font-family="var(--f-typed)" font-size="11" letter-spacing="2.5" class="s-trim">THE PHYSIC</text><text x="0" y="-9" text-anchor="middle" font-family="var(--f-typed)" font-size="11" letter-spacing="2.5" class="s-trim">GARDEN</text></g>`,

  plot:
    hedge(-700, 2200, 100, "s-leaf0", 9) +
    /* potting shed */
    `<path d="M470 400 V250 L560 200 L650 250 V400Z" class="s-wood"/><path d="M458 254 L560 192 L662 254 L650 262 L560 210 L470 262Z" class="s-roof"/>` +
    `<rect x="500" y="300" width="44" height="100" class="s-wood2"/><circle cx="536" cy="352" r="3" class="s-trim"/>` +
    `<rect x="574" y="282" width="50" height="40" class="s-pane"/><rect x="574" y="282" width="50" height="40" class="s-lit" opacity=".8"/><path d="M599 282 V322 M574 302 H624" class="s-trim-s" stroke-width="2"/>` +
    `<ellipse cx="560" cy="330" rx="150" ry="80" fill="url(#gwGlow)" class="s-glow"/>` +
    /* picket fence */
    `<g class="s-woodtop">${Array.from({ length: 16 }, (_, i) => `<path d="M${70 + i * 22} 400 V346 l5 -8 l5 8 V400Z"/>`).join("")}</g><rect x="66" y="356" width="356" height="6" class="s-wood"/><rect x="66" y="382" width="356" height="6" class="s-wood"/>` +
    /* watering can and fork */
    `<g transform="translate(700 400)"><path d="M-24 0 h40 l-4 -30 h-32Z" class="s-stone2"/><path d="M16 -22 l26 -18" style="stroke:var(--stone-2)" stroke-width="4"/><path d="M-24 -26 c-14 -6 -14 -20 0 -14" fill="none" style="stroke:var(--stone-2)" stroke-width="3"/></g>` +
    `<g transform="translate(436 400) rotate(-8)" style="stroke:var(--trunk)" stroke-width="3" fill="none"><path d="M0 0 V-84 M-8 -84 h16 M-6 0 V18 M0 0 V20 M6 0 V18"/></g>`,

  kitchen:
    hedge(-700, 2200, 120, "s-leaf0", 4) +
    /* bean poles */
    `<g style="stroke:var(--wood)" stroke-width="3"><path d="M90 400 L130 200 L170 400 M110 400 L130 200 L150 400"/></g>` + dots(30, 96, 210, 70, 180, "s-leaf2", 6, 11) + dots(10, 100, 230, 60, 150, "s-b2", 3, 5) +
    /* potting bench */
    `<rect x="470" y="300" width="230" height="10" class="s-woodtop"/><rect x="480" y="310" width="8" height="90" class="s-wood2"/><rect x="682" y="310" width="8" height="90" class="s-wood2"/><rect x="476" y="360" width="218" height="6" class="s-wood"/>` +
    `<rect x="476" y="232" width="218" height="6" class="s-wood"/><rect x="476" y="238" width="4" height="62" class="s-wood2"/><rect x="690" y="238" width="4" height="62" class="s-wood2"/>` +
    [500, 540, 590, 640].map((x, i) => `<path d="M${x - 14 - i} 300 l4 -26 h${20 + i * 2} l4 26Z" fill="#a8582e" opacity=".85"/><rect x="${x - 16 - i}" y="270" width="${32 + i * 2}" height="6" fill="#8a4422"/>` + dots(6, x - 16, 238, 30, 30, "s-leaf2", 5, x)).join("") +
    `<g transform="translate(600 360)"><path d="M-20 0 h40 l-4 -26 h-32Z" class="s-stone2"/><path d="M20 -18 l26 -16" style="stroke:var(--stone-2)" stroke-width="4"/><path d="M-20 -22 c-14 -6 -14 -20 0 -14" fill="none" style="stroke:var(--stone-2)" stroke-width="3"/></g>` +
    /* cold frame */
    `<path d="M220 400 V340 L360 316 V400Z" class="s-wood2"/><path d="M226 342 L354 320 V336 L226 356Z" class="s-glass"/>`,

  meadow:
    dots(170, -700, 300, 2200, 90, "s-b1", 3, 2) + dots(150, -700, 310, 2200, 80, "s-b3", 3, 6) + dots(110, -700, 320, 2200, 70, "s-b2", 2.5, 8) +
    /* skeps on a bench */
    `<rect x="120" y="330" width="250" height="10" class="s-woodtop"/><rect x="130" y="340" width="10" height="60" class="s-wood2"/><rect x="350" y="340" width="10" height="60" class="s-wood2"/>` +
    [170, 245, 320].map((x) => `<path d="M${x - 34} 330 C${x - 36} 280 ${x - 18} 250 ${x} 248 C${x + 18} 250 ${x + 36} 280 ${x + 34} 330Z" fill="#c9a86a" opacity=".82"/>` + [262, 276, 290, 304, 318].map((y) => `<path d="M${x - 33 + (330 - y) * 0.04} ${y} Q${x} ${y - 6} ${x + 33 - (330 - y) * 0.04} ${y}" fill="none" stroke="#8a6a3a" stroke-width="1.5" opacity=".7"/>`).join("") + `<path d="M${x - 6} 330 a6 6 0 0 1 12 0Z" class="s-trunk"/>`).join("") +
    /* sundial */
    `<g transform="translate(600 400)"><rect x="-16" y="-110" width="32" height="110" class="s-stone"/><rect x="-28" y="-120" width="56" height="12" class="s-stone2"/><rect x="-24" y="-12" width="48" height="12" class="s-stone2"/><ellipse cx="0" cy="-122" rx="34" ry="6" class="s-stone"/><path d="M0 -124 L22 -150 V-124Z" class="s-trim"/></g>` +
    `<g class="gw-bees">${[0, 1, 2, 3, 4, 5].map((i) => `<circle class="gw-bee" style="--i:${i}" cx="${180 + i * 32}" cy="${236 - (i % 3) * 14}" r="2.6" fill="#e8b43a"/>`).join("")}</g>`,

  hedgerow:
    hedge(-700, 1030, 190, "s-leaf0", 1) + hedge(470, 1030, 200, "s-leaf0", 8) + hedge(-700, 1030, 140, "s-leaf1", 3) + hedge(470, 1030, 150, "s-leaf1", 6) +
    dots(90, -600, 220, 910, 80, "s-b3", 3.5, 4) + dots(90, 490, 210, 910, 80, "s-b3", 3.5, 7) + dots(18, 40, 260, 260, 60, "s-b2", 3, 12) +
    /* five-bar gate */
    `<rect x="330" y="236" width="14" height="164" class="s-wood2"/><rect x="456" y="236" width="14" height="164" class="s-wood2"/>` +
    `<g style="stroke:var(--wood)" stroke-width="7"><path d="M344 262 H456 M344 290 H456 M344 318 H456 M344 346 H456 M344 374 H456 M346 372 L454 264"/></g>`,

  moon:
    `<rect x="-700" y="210" width="2200" height="190" class="s-stone2"/>` +
    [0, 1, 2, 3, 4, 5].map((r) => Array.from({ length: 29 }, (_, c) => c).map((c) => `<rect x="${c * 80 + (r % 2) * 40 - 760}" y="${214 + r * 31}" width="76" height="27" class="s-stone"/>`).join("")).join("") +
    `<rect x="-700" y="196" width="2200" height="16" class="s-stone"/>` +
    `<circle cx="400" cy="300" r="96" class="s-path"/><circle cx="400" cy="300" r="96" fill="url(#gwGlow)" class="s-glow"/><circle cx="400" cy="300" r="104" fill="none" style="stroke:var(--stone)" stroke-width="14"/>` +
    `<rect x="300" y="300" width="200" height="100" class="s-path"/>` + hedge(330, 140, 70, "s-leaf1", 9) +
    dots(50, 20, 170, 220, 60, "gw-pale", 3, 3) + dots(50, 560, 170, 220, 60, "gw-pale", 3, 9) +
    dots(160, -690, 186, 2180, 26, "s-leaf2", 7, 5) + dots(110, -690, 184, 2180, 26, "gw-pale", 2.6, 13) +
    /* bench */
    `<g transform="translate(610 400)"><rect x="-70" y="-52" width="140" height="12" class="s-stone"/><rect x="-60" y="-40" width="14" height="40" class="s-stone2"/><rect x="46" y="-40" width="14" height="40" class="s-stone2"/></g>`,

  glasshouse:
    `<path d="M140 400 V236 H660 V400Z" class="s-glass"/><path d="M140 236 C150 120 650 120 660 236Z" class="s-glass"/>` +
    `<ellipse cx="400" cy="300" rx="300" ry="140" fill="url(#gwGlow)" class="s-glassglow"/>` +
    /* palms and leaves inside */
    `<g opacity=".7"><path d="M300 400 C304 330 298 280 306 220" style="stroke:var(--trunk)" stroke-width="6" fill="none"/>${[-60, -20, 20, 60, 100].map((a) => `<path transform="translate(306 220) rotate(${a})" d="M0 0 C20 -10 50 -6 70 10 C50 0 20 0 0 0Z" class="s-leaf2"/>`).join("")}` +
    `<path d="M520 400 C516 340 524 300 516 250" style="stroke:var(--trunk)" stroke-width="5" fill="none"/>${[-50, -10, 30, 70].map((a) => `<path transform="translate(516 250) rotate(${a + 180})" d="M0 0 C18 -8 44 -4 60 8 C44 0 18 0 0 0Z" class="s-leaf1"/>`).join("")}</g>` +
    /* frame */
    `<g fill="none" class="s-trim-s" stroke-width="3"><path d="M140 400 V236 H660 V400 M140 236 C150 120 650 120 660 236"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => `<path d="M${140 + i * 40} 400 V236"/>`).join("")}<path d="M140 300 H660"/>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const x = 140 + i * 43.3; const y = 236 - Math.sin((i / 12) * Math.PI) * 88; return `<path d="M${x.toFixed(0)} 236 L${(400 + (x - 400) * 0.25).toFixed(0)} ${y.toFixed(0)}"/>`; }).join("")}</g>` +
    `<path d="M380 140 h40 v-20 h-40Z" class="s-trim"/>` + `<rect x="372" y="300" width="56" height="100" class="s-pane"/>`,

  grove:
    /* two old trunks and a canopy */
    `<path d="M70 400 C90 320 80 220 60 120 L140 120 C126 220 130 320 160 400Z" class="s-trunk"/><path d="M600 400 C622 330 618 240 600 150 L690 150 C674 240 680 330 712 400Z" class="s-trunk"/>` +
    `<path d="M-700 0 H1500 V170 C1400 210 1300 160 1200 190 C1100 220 1000 170 900 200 C840 170 800 200 760 190 C700 160 650 190 650 190 C600 220 560 170 500 200 C440 160 380 210 320 180 C260 220 200 160 140 200 C90 170 40 210 0 180 C-100 210 -200 160 -300 190 C-400 220 -500 170 -600 200 C-650 190 -700 200 -700 190Z" class="s-leaf0"/>` +
    `<path d="M-700 0 H1500 V120 C1400 160 1300 120 1200 140 C1100 170 1000 120 900 150 C850 130 800 150 750 145 C690 120 640 140 640 140 C590 170 540 120 480 150 C430 120 380 160 320 130 C260 170 200 120 140 150 C90 130 40 160 0 140 C-100 170 -200 120 -300 150 C-400 170 -500 120 -600 150 C-650 140 -700 150 -700 140Z" class="s-leaf1"/>` +
    /* root cellar in a mound */
    `<path d="M250 400 C270 300 530 300 550 400Z" class="s-hill1"/><path d="M360 400 V346 C360 320 440 320 440 346 V400Z" class="s-wood"/><path d="M400 324 V400" style="stroke:var(--wood-2)" stroke-width="3"/><circle cx="430" cy="368" r="3" class="s-trim"/>` +
    lantern(472, 336, 0.8) +
    /* log pile */
    [0, 1, 2].map((r) => [0, 1, 2, 3].slice(r).map((c) => `<circle cx="${190 + c * 24 + r * 12}" cy="${388 - r * 22}" r="12" class="s-wood"/><circle cx="${190 + c * 24 + r * 12}" cy="${388 - r * 22}" r="6" fill="none" style="stroke:var(--wood-2)" stroke-width="2"/>`).join("")).join(""),

  locked:
    hedge(-700, 2200, 170, "s-leaf0", 6) + hedge(-700, 2200, 120, "s-leaf1", 2) +
    `<rect x="320" y="200" width="160" height="200" class="s-path" opacity=".35"/>`,

  cafe:
    /* shopfront */
    `<rect x="160" y="150" width="480" height="250" class="s-stone"/><path d="M140 150 H660 L640 120 H160Z" class="s-roof"/>` +
    `<rect x="190" y="210" width="150" height="130" class="s-pane"/><rect x="190" y="210" width="150" height="130" class="s-lit" opacity=".9"/><rect x="460" y="210" width="150" height="130" class="s-pane"/><rect x="460" y="210" width="150" height="130" class="s-lit" opacity=".9"/>` +
    `<g class="s-trim-s" stroke-width="2" fill="none"><path d="M265 210 V340 M190 275 H340 M535 210 V340 M460 275 H610"/></g>` +
    `<rect x="365" y="220" width="70" height="180" class="s-wood"/><rect x="373" y="230" width="54" height="70" class="s-lit" opacity=".7"/>` +
    `<ellipse cx="400" cy="300" rx="320" ry="150" fill="url(#gwGlow)" class="s-glow"/>` +
    /* awning */
    `<path d="M176 196 H624 L640 176 H160Z" fill="#a8582e"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<path d="M${176 + i * 37.3} 196 l-1 0 l${i % 2 ? 0 : 1} -20 h18.6 l0 20Z" fill="#f2ecdc" opacity="${i % 2 ? 0 : 0.85}"/>`).join("")}<path d="M176 196 ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `q18.6 12 37.3 0`).join(" ")}" fill="#a8582e"/>` +
    `<text x="400" y="140" text-anchor="middle" font-family="var(--f-print)" font-style="italic" font-size="22" class="s-trim">The Café</text>` +
    /* string lights */
    `<path d="M0 90 Q200 140 400 96 T800 90" fill="none" style="stroke:var(--trunk)" stroke-width="1.5"/>` +
    Array.from({ length: 17 }, (_, i) => { const t = i / 16, x = t * 800, y = 90 + Math.sin(t * Math.PI * 2) * -18 + 22 * Math.sin(t * Math.PI); return `<circle cx="${x.toFixed(0)}" cy="${(y + 6).toFixed(0)}" r="4" class="s-lit"/><circle cx="${x.toFixed(0)}" cy="${(y + 6).toFixed(0)}" r="14" fill="url(#gwGlow)" class="s-lamp"/>`; }).join("") +
    /* chalkboard */
    `<g transform="translate(700 400)"><path d="M-40 0 L-28 -120 H28 L40 0" fill="none" style="stroke:var(--wood)" stroke-width="5"/><rect x="-30" y="-116" width="60" height="78" fill="#1d2a22"/><text x="0" y="-96" text-anchor="middle" font-family="var(--f-signed)" font-size="15" fill="#f2ecdc">Elixirs</text><text x="0" y="-78" text-anchor="middle" font-family="var(--f-typed)" font-size="7" letter-spacing="1" fill="#f2ecdc" opacity=".8">FROM THE</text><text x="0" y="-66" text-anchor="middle" font-family="var(--f-typed)" font-size="7" letter-spacing="1" fill="#f2ecdc" opacity=".8">GARDEN</text></g>` +
    /* bistro tables */
    [100, 560].map((x) => `<g transform="translate(${x} 400)"><ellipse cx="0" cy="-70" rx="34" ry="7" class="s-stone2"/><path d="M0 -70 V0 M-16 0 H16" style="stroke:var(--stone-2)" stroke-width="4"/><path d="M-10 -84 h10 v12 h-10Z" fill="#f2ecdc" opacity=".85"/><path d="M-6 -90 c-3 -6 3 -8 0 -14 M-1 -90 c-3 -6 3 -8 0 -14" fill="none" stroke="#f2ecdc" stroke-width="1" opacity=".5" class="gw-steam"/><path d="M-56 0 V-56 h22 M-46 -30 h12 V0" fill="none" style="stroke:var(--trunk)" stroke-width="3"/></g>`).join(""),
};

/** The landmark SVG for a room. */
export function landmarkSvg(key: string, label: string): string {
  const body = LANDMARKS[key] ?? "";
  return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${label.replace(/"/g, "&quot;")}" focusable="false">${defs}${body}</svg>`;
}

/** Iron railings drawn in front of the locked garden's plants. */
export function railingSvg(): string {
  const bars = Array.from({ length: 40 }, (_, i) => `<path d="M${10 + i * 20} 200 V40"/><path d="M${10 + i * 20} 40 l-5 10 h10Z" class="gw-iron-f"/>`).join("");
  return `<svg viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden="true" focusable="false"><g class="gw-iron" stroke-width="4" fill="none">${bars}<path d="M0 64 H800 M0 176 H800"/></g></svg>`;
}
