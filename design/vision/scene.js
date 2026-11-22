/* ==========================================================================
   ANW scene system (Stage 1 reference implementation, framework-free).

   A scene is DATA: a spec listing layers, places, props, seats and ambient
   life. The renderer turns a spec into one inline SVG. Lighting is never
   drawn in: every part paints with an s-* class, and the scene root's
   data-tod attribute picks the light (see scene.css).

   In the app this becomes:
     components/world/SceneStage.tsx   (client island: mount, pause, tod)
     components/world/parts/*.tsx      (the parts below, one per file)
     lib/world/scenes/*.ts             (the specs below, as typed data)
     lib/world/presence.ts             (PresenceProvider interface)
   See design/ARCHITECTURE.md › Scene system.
   ========================================================================== */
(function () {
  "use strict";
  const ANW = (window.ANW = window.ANW || {});

  /* ---------- small utilities ---------- */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const f = (n) => Math.round(n * 10) / 10;
  const attrs = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false).map(([k, v]) => `${k}="${v}"`).join(" ");
  const g = (inner, o = {}) => `<g ${attrs(o)}>${inner}</g>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- time of day ---------- */
  ANW.timeOfDay = function (date = new Date()) {
    const h = date.getHours() + date.getMinutes() / 60;
    if (h >= 5 && h < 7.5) return "dawn";
    if (h >= 7.5 && h < 17) return "day";
    if (h >= 17 && h < 20) return "dusk";
    return "night";
  };
  ANW.currentTod = function () {
    const q = new URLSearchParams(location.search).get("tod");
    if (q) return q;
    try { const s = sessionStorage.getItem("anw-tod"); if (s) return s; } catch (e) {}
    return ANW.timeOfDay();
  };

  /* ---------- palettes for people (skin/hair/coats) ---------- */
  const COATS = ["#7a3b2e", "#3d5a4a", "#5a4a6e", "#2f4a5e", "#8a6a3a", "#6a2f3a", "#4f6a3a", "#7d5a44", "#355a5a", "#8a4a5a"];
  const SKIN = ["#efcfae", "#c99a6e", "#8d5a3b", "#f3d8bd", "#a87452", "#6e4329", "#dcb48c"];
  const HAIR = ["#2a1a10", "#5a3a22", "#c9a26a", "#151010", "#9a9690", "#7a3a1e", "#3a2a1e"];

  /* ==========================================================================
     PARTS. Each returns an SVG string. Parts never choose colours for light;
     they use s-* classes. Only people and books carry their own colours.
     ========================================================================== */
  const P = (ANW.parts = {});

  /* ---- sky ---- */
  P.sky = ({ id, w, h }) =>
    `<defs><linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop class="s-sky0" offset="0"/><stop class="s-sky1" offset=".55"/><stop class="s-sky2" offset="1"/></linearGradient></defs>
     <rect width="${w}" height="${h}" fill="url(#${id}-sky)"/>`;

  P.stars = ({ seed = 7, w, h, n = 90 }) => {
    const r = rng(seed); let s = "";
    for (let i = 0; i < n; i++) {
      const x = f(r() * w), y = f(r() * h), rad = f(0.4 + r() * 1.1);
      const cls = i % 7 === 0 ? ` class="m-fade" style="animation-delay:${f(r() * 9)}s"` : "";
      s += `<circle cx="${x}" cy="${y}" r="${rad}" fill="#f7f2e4"${cls}/>`;
    }
    return g(s, { class: "s-stars" });
  };

  P.moon = ({ id, x, y, r = 30 }) =>
    `<defs><radialGradient id="${id}-moonglow"><stop offset="0" stop-color="#f7f2e4" stop-opacity=".35"/><stop offset="1" stop-color="#f7f2e4" stop-opacity="0"/></radialGradient></defs>
     <g class="s-moon"><circle cx="${x}" cy="${y}" r="${r * 4}" fill="url(#${id}-moonglow)" class="m-breath-slow"/>
     <circle cx="${x}" cy="${y}" r="${r}" fill="#f4eedb"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.18}" fill="#e2dac2"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.3}" r="${r * 0.12}" fill="#e2dac2"/></g>`;

  P.sun = ({ id, x, y, r = 34 }) =>
    `<defs><radialGradient id="${id}-sunglow"><stop offset="0" stop-color="#fff6dc" stop-opacity=".85"/><stop offset=".35" stop-color="#fff0c8" stop-opacity=".35"/><stop offset="1" stop-color="#fff0c8" stop-opacity="0"/></radialGradient></defs>
     <g class="s-sun"><circle cx="${x}" cy="${y}" r="${r * 5}" fill="url(#${id}-sunglow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff8e6"/></g>`;

  P.cloud = ({ x, y, s = 1, o = 0.5 }) =>
    g(`<g class="m-drift"><path transform="translate(${x} ${y}) scale(${s})" d="M0 0 C20 -26 60 -26 74 -8 C92 -28 140 -22 146 4 C170 2 182 18 168 26 L-10 26 C-30 20 -22 2 0 0Z" fill="#f7f2e4" opacity="${o}"/></g>`, { class: "s-mist" });

  /* ---- land ---- */
  P.hill = ({ d, cls }) => `<path d="${d}" class="${cls}"/>`;

  P.treeLine = ({ seed = 3, x0, x1, y, size = 18, cls = "s-leaf0" }) => {
    const r = rng(seed); let s = ""; let x = x0;
    while (x < x1) { const rr = size * (0.6 + r() * 0.8); s += `<circle cx="${f(x)}" cy="${f(y - rr * 0.6)}" r="${f(rr)}"/>`; x += rr * 1.1; }
    return `<g class="${cls}">${s}</g>`;
  };

  P.mist = ({ id, y, h = 60, o = 1, w = 1600, delay = 0 }) =>
    `<defs><linearGradient id="${id}-mist-${y}" x1="0" y1="0" x2="0" y2="1"><stop class="s-mist-stop" offset="0" stop-opacity="0"/><stop class="s-mist-stop" offset=".5" stop-opacity="${o}"/><stop class="s-mist-stop" offset="1" stop-opacity="0"/></linearGradient></defs>
     <g class="s-mist"><rect class="m-drift" style="animation-delay:-${delay}s" x="-500" y="${y}" width="${w + 1000}" height="${h}" fill="url(#${id}-mist-${y})"/></g>`;

  /* ---- trees ---- */
  P.oak = ({ x, y, s = 1, seed = 1, shade = false }) => {
    const r = rng(seed);
    const blobs = [[-30, -70, 30], [26, -74, 32], [0, -100, 36], [-12, -56, 24], [18, -52, 22], [40, -92, 22], [-42, -94, 22]];
    const leaf = blobs.map(([bx, by, br]) => `<circle cx="${f(bx + (r() - 0.5) * 8)}" cy="${f(by + (r() - 0.5) * 8)}" r="${f(br * (0.9 + r() * 0.2))}"/>`).join("");
    const hi = blobs.slice(2, 5).map(([bx, by, br]) => `<circle cx="${f(bx + 6)}" cy="${f(by - 8)}" r="${f(br * 0.45)}"/>`).join("");
    return g(
      (shade ? `<ellipse cx="6" cy="2" rx="56" ry="8" class="s-shade"/>` : "") +
      `<path d="M-7 0 C-5 -20 -9 -36 -4 -58 L-14 -76 M-4 -58 L4 -58 L16 -80 M4 -58 C6 -36 6 -18 8 0 Z" class="s-trunk s-trunk-s" stroke-width="5" stroke-linecap="round"/>` +
      `<g class="s-leaf1">${leaf}</g><g class="s-leafhi">${hi}</g>`,
      { transform: `translate(${x} ${y}) scale(${s})` }
    );
  };

  P.willow = ({ x, y, s = 1 }) => {
    let strands = "";
    for (let i = 0; i < 18; i++) {
      const dx = -50 + i * 6, top = -84 + Math.abs(dx) * 0.3, len = 58 + ((i * 7) % 20);
      strands += `<path d="M${f(dx * 0.55)} ${f(top)} C${f(dx * 0.9)} ${f(top + 16)} ${f(dx * 1.05)} ${f(top + len * 0.6)} ${f(dx * 1.1 + (i % 2 ? 2 : -2))} ${f(top + len)}" stroke-width="3.6" stroke-linecap="round" fill="none" class="${["s-leaf2", "s-leaf1", "s-leaf0"][i % 3]}-st"/>`;
    }
    return g(
      `<path d="M-6 0 C-3 -24 -9 -50 -2 -78 L6 -78 C3 -50 6 -24 7 0 Z" class="s-trunk"/>
       <path d="M-52 -66 C-44 -104 44 -108 54 -66 C34 -80 -28 -80 -52 -66 Z" class="s-leaf1"/>
       <g class="m-sway" style="animation-delay:-${(x % 7)}s">${strands}</g>`,
      { transform: `translate(${x} ${y}) scale(${s})` }
    );
  };

  P.fruitTree = ({ x, y, s = 1, seed = 5 }) => {
    const r = rng(seed); let fruit = "";
    for (let i = 0; i < 6; i++) fruit += `<circle cx="${f((r() - 0.5) * 34)}" cy="${f(-40 + (r() - 0.5) * 22)}" r="2.4" class="s-b2"/>`;
    return g(`<path d="M-3 0 L-2 -26 L2 -26 L3 0Z" class="s-trunk"/><circle cx="0" cy="-40" r="22" class="s-leaf2"/><circle cx="-12" cy="-34" r="12" class="s-leaf1"/>${fruit}`, { transform: `translate(${x} ${y}) scale(${s})` });
  };

  P.hedge = ({ x, y, w, h = 18, seed = 9 }) => {
    const r = rng(seed); let s = "";
    for (let i = 0; i <= w; i += 12) s += `<circle cx="${f(x + i)}" cy="${f(y - h * 0.5 + (r() - 0.5) * 4)}" r="${f(h * 0.62)}"/>`;
    return `<g class="s-leaf0">${s}</g>`;
  };

  P.herbs = ({ x, y, w, rows = 3, seed = 11 }) => {
    const r = rng(seed); let s = "";
    for (let row = 0; row < rows; row++) {
      for (let i = 0; i < w; i += 15) {
        const cx = x + i + (row % 2) * 7, cy = y + row * 13;
        s += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="7" ry="5" class="${row % 2 ? "s-leaf2" : "s-leaf1"}"/>`;
        if (r() > 0.45) s += `<circle cx="${f(cx + (r() - 0.5) * 6)}" cy="${f(cy - 4)}" r="1.8" class="s-b${1 + Math.floor(r() * 3)}"/>`;
      }
    }
    return s;
  };

  P.meadow = ({ seed = 31, n = 260, x0, x1, y0, y1, avoid = [] }) => {
    const r = rng(seed); let t = "", fl = "";
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + Math.pow(r(), 0.7) * (y1 - y0);
      if (avoid.some(([ax, ay, rx, ry]) => ((x - ax) / rx) ** 2 + ((y - ay) / ry) ** 2 < 1)) continue;
      const k = 0.6 + ((y - y0) / (y1 - y0)) * 1.1; // nearer = larger
      t += `<path d="M${f(x)} ${f(y)} l${f(-2 * k)} ${f(-7 * k)} M${f(x)} ${f(y)} l${f(0.5 * k)} ${f(-9 * k)} M${f(x)} ${f(y)} l${f(2.5 * k)} ${f(-6 * k)}"/>`;
      if (r() > 0.72) fl += `<circle cx="${f(x + 3 * k)}" cy="${f(y - 8 * k)}" r="${f(1.3 * k)}" class="s-b${1 + Math.floor(r() * 3)}"/>`;
    }
    return `<g class="s-leaf2-st" stroke-width="1.3" stroke-linecap="round" fill="none" opacity=".75">${t}</g><g>${fl}</g>`;
  };

  P.lavender = ({ x, y, w, rows = 3, seed = 13 }) => {
    const r = rng(seed); let s = "";
    for (let row = 0; row < rows; row++) {
      const yy = y + row * 16;
      s += `<ellipse cx="${x + w / 2}" cy="${yy + 2}" rx="${w / 2}" ry="5" class="s-leaf1"/>`;
      for (let i = 0; i < w; i += 5) s += `<path d="M${f(x + i)} ${yy} l${f((r() - 0.5) * 3)} -${f(7 + r() * 5)}" stroke-width="2.2" stroke-linecap="round" class="${row === 1 ? "s-b3" : "s-b1"}-st"/>`;
    }
    return s;
  };

  P.skep = ({ x, y, s = 1 }) => g(`<rect x="-14" y="-4" width="28" height="4" class="s-trunk"/><path d="M-12 -4 C-13 -22 13 -22 12 -4 Z" class="s-trim"/><path d="M-12 -9 H12 M-11 -14 H11 M-8 -19 H8" class="s-trunk-s" stroke-width="1" opacity=".5"/><rect x="-3" y="-8" width="6" height="4" fill="#1a1410"/>`, { transform: `translate(${x} ${y}) scale(${s})` });

  P.reeds = ({ x, y, n = 7, seed = 3 }) => { const r = rng(seed); let s = ""; for (let i = 0; i < n; i++) { const dx = i * 5 + r() * 3, h = 18 + r() * 16; s += `<path d="M${f(x + dx)} ${y} q${f((r() - 0.5) * 6)} -${f(h / 2)} ${f((r() - 0.5) * 8)} -${f(h)}"/>`; if (r() > 0.6) s += `<rect x="${f(x + dx - 1.6)}" y="${f(y - h - 2)}" width="3.2" height="8" rx="1.5" fill="#5a3a22" stroke="none"/>`; } return `<g class="s-leaf1-st" stroke-width="1.8" fill="none" stroke-linecap="round">${s}</g>`; };

  /* ---- light ---- */
  P.glowDefs = (id) =>
    `<defs>
      <radialGradient id="${id}-warm"><stop class="s-lit-stop" offset="0" stop-opacity=".75"/><stop class="s-lit-stop" offset=".45" stop-opacity=".22"/><stop class="s-lit-stop" offset="1" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}-pool" cx=".5" cy=".5" r=".5"><stop class="s-lit-stop" offset="0" stop-opacity=".55"/><stop class="s-lit-stop" offset="1" stop-opacity="0"/></radialGradient>
    </defs>`;

  P.lantern = ({ id, x, y, delay = 0, s = 1 }) =>
    g(`<circle class="s-lamp m-breath" style="animation-delay:-${delay}s" cx="0" cy="-20" r="26" fill="url(#${id}-warm)"/>
       <path d="M0 0 V-14" stroke="#100c08" stroke-width="1.6"/><rect x="-3.4" y="-22" width="6.8" height="8" class="s-pane"/><rect x="-3.4" y="-22" width="6.8" height="8" class="s-lit"/>
       <path d="M-4.5 -22 L0 -26.5 L4.5 -22 Z" fill="#100c08"/>`, { transform: `translate(${x} ${y}) scale(${s})` });

  P.fireflies = ({ seed = 21, n = 18, x0, x1, y0, y1 }) => {
    const r = rng(seed); let s = "";
    for (let i = 0; i < n; i++) s += `<circle class="m-firefly" style="animation-delay:-${f(r() * 7)}s;animation-duration:${f(6 + r() * 5)}s" cx="${f(x0 + r() * (x1 - x0))}" cy="${f(y0 + r() * (y1 - y0))}" r="1.7" fill="#f6e6a6"/>`;
    return g(s, { class: "s-firefly m-only" });
  };

  P.smoke = ({ x, y }) => {
    let s = "";
    for (let i = 0; i < 4; i++) s += `<circle class="m-rise s-smoke" style="animation-delay:-${i * 4}s" cx="${x + (i % 2) * 3}" cy="${y}" r="${4 + i}" opacity=".35"/>`;
    return g(s, { class: "m-only" });
  };

  /* ---- buildings: small, organic, lived-in ---- */
  const win = (id, x, y, w, h, lit, arch) => {
    const d = arch ? `M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z` : `M${x} ${y}h${w}v${h}h${-w}z`;
    return (lit ? `<ellipse class="s-glow m-breath-slow" cx="${x + w / 2}" cy="${y + h / 2}" rx="${w * 1.9}" ry="${h * 1.4}" fill="url(#${id}-warm)"/>` : "") +
      `<path d="${d}" class="s-pane"/>` + (lit ? `<path d="${d}" class="s-lit"/>` : "") +
      `<path d="M${x + w / 2} ${y + (arch ? w / 2 : 0)} V${y + h} M${x} ${y + h * 0.55} H${x + w}" stroke="#0e0a06" stroke-opacity=".55" stroke-width="1"/>`;
  };
  P.window = win;

  /** A stone cottage. lit: number of lit windows (from real progress later). */
  P.cottage = ({ id, x, y, s = 1, w = 120, lit = 1, chimney = true, porch = false, rack = false, seed = 2 }) => {
    const h = 58, roofH = 54;
    const wins = [[w * 0.18, -h + 18], [w * 0.62, -h + 18]].map(([wx, wy], i) => win(id, wx, wy, 14, 18, i < lit)).join("");
    const r = rng(seed);
    let stones = "";
    for (let i = 0; i < 9; i++) stones += `<rect x="${f(r() * (w - 14))}" y="${f(-h + 6 + r() * (h - 14))}" width="${f(8 + r() * 8)}" height="3" class="s-stone2" opacity=".55"/>`;
    return g(
      `<ellipse cx="${w / 2}" cy="3" rx="${w * 0.7}" ry="7" class="s-shade"/>` +
      (chimney ? `<rect x="${w * 0.74}" y="${-h - roofH + 6}" width="12" height="30" class="s-stone2"/>` + P.smoke({ x: w * 0.74 + 6, y: -h - roofH + 2 }) : "") +
      `<rect x="0" y="${-h}" width="${w}" height="${h}" class="s-stone"/>${stones}` +
      `<path d="M-10 ${-h + 2} L${w * 0.5} ${-h - roofH} L${w + 10} ${-h + 2} Z" class="s-roof"/>` +
      `<path d="M${w * 0.5} ${-h - roofH} L${w + 10} ${-h + 2} L${w * 0.5 + 6} ${-h + 2} Z" class="s-roof2"/>` +
      wins +
      `<path d="M${w * 0.42} 0 V-26 A8 8 0 0 1 ${w * 0.42 + 16} -26 V0 Z" class="s-roof2"/>` +
      (porch ? `<path d="M${w * 0.34} -30 L${w * 0.42 + 8} -40 L${w * 0.58 + 10} -30 Z" class="s-roof"/><rect x="${w + 6}" y="-10" width="26" height="4" class="s-trunk"/><rect x="${w + 8}" y="-6" width="3" height="6" class="s-trunk"/><rect x="${w + 27}" y="-6" width="3" height="6" class="s-trunk"/>` : "") +
      (rack ? `<path d="M${w * 0.08} ${-h + 4} H${w * 0.34}" class="s-trunk-s" stroke-width="2"/>` + [0, 1, 2, 3].map((i) => `<path d="M${w * 0.1 + i * 7} ${-h + 4} l-2 9 l4 0 z" class="${i % 2 ? "s-leaf2" : "s-b1"}"/>`).join("") : ""),
      { transform: `translate(${x} ${y}) scale(${s})` }
    );
  };

  /** The library cottage: the Reading Room, heart of the garden. Humble, not grand. */
  P.libraryCottage = ({ id, x, y, s = 1 }) => {
    const w = 210, h = 96;
    return g(
      `<ellipse cx="${w / 2}" cy="4" rx="${w * 0.75}" ry="10" class="s-shade"/>` +
      `<rect x="${w * 0.12}" y="${-h - 86}" width="14" height="40" class="s-stone2"/>` + P.smoke({ x: w * 0.12 + 7, y: -h - 90 }) +
      `<rect x="0" y="${-h}" width="${w}" height="${h}" class="s-stone"/>` +
      `<path d="M-14 ${-h + 2} C10 ${-h - 30} 40 ${-h - 66} ${w * 0.5} ${-h - 74} C${w - 40} ${-h - 66} ${w - 10} ${-h - 30} ${w + 14} ${-h + 2} Z" class="s-roof"/>` +
      `<path d="M${w * 0.5} ${-h - 74} C${w - 40} ${-h - 66} ${w - 10} ${-h - 30} ${w + 14} ${-h + 2} L${w * 0.55} ${-h + 2} Z" class="s-roof2"/>` +
      /* dormer */
      `<path d="M${w * 0.42} ${-h - 22} L${w * 0.5} ${-h - 44} L${w * 0.58} ${-h - 22} Z" class="s-stone"/>` + win(id, w * 0.5 - 6, -h - 34, 12, 12, true) +
      /* the great reading window */
      win(id, w * 0.5 - 26, -h + 14, 52, 70, true, true) +
      win(id, 18, -h + 30, 18, 24, true) + win(id, w - 36, -h + 30, 18, 24, true) +
      `<path d="M${w * 0.5 - 30} -2 H${w * 0.5 + 30}" class="s-trim-s" stroke-width="2"/>` +
      /* climbing rose on the left wall */
      `<g>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="${4 + (i % 3) * 5}" cy="${-8 - i * 12}" r="5" class="s-leaf2"/>`).join("")}${[1, 3, 5].map((i) => `<circle cx="${6 + (i % 2) * 4}" cy="${-10 - i * 12}" r="2" class="s-b2"/>`).join("")}</g>`,
      { transform: `translate(${x} ${y}) scale(${s})` }
    );
  };

  /** Curvilinear glasshouse with plants inside; glows from within at night. */
  P.glasshouse = ({ id, x, y, s = 1 }) => {
    const w = 190, h = 70;
    let ribs = ""; for (let i = 1; i < 10; i++) ribs += `<path d="M${(w / 10) * i} 0 V${-h + 10} " stroke="#f2ecdc" stroke-opacity=".55" stroke-width="1.2"/>`;
    let plants = ""; const r = rng(4);
    for (let i = 0; i < 9; i++) plants += `<path d="M${14 + i * 20} -4 c${f(-6 + r() * 4)} -18 ${f(2 + r() * 6)} -26 ${f(-2 + r() * 4)} -${f(22 + r() * 18)}" class="s-leaf2" stroke="currentColor" stroke-width="0" /><ellipse cx="${14 + i * 20}" cy="-${f(14 + r() * 16)}" rx="${f(7 + r() * 5)}" ry="${f(9 + r() * 6)}" class="${i % 2 ? "s-leaf2" : "s-leaf1"}"/>`;
    return g(
      `<ellipse cx="${w / 2}" cy="4" rx="${w * 0.7}" ry="8" class="s-shade"/>` +
      `<ellipse class="s-glassglow m-breath-slow" cx="${w / 2}" cy="${-h / 2}" rx="${w * 0.8}" ry="${h * 1.1}" fill="url(#${id}-warm)"/>` +
      `<rect x="-4" y="-10" width="${w + 8}" height="10" class="s-stone"/>` +
      plants +
      `<path d="M0 -10 V${-h + 14} C0 ${-h - 18} ${w} ${-h - 18} ${w} ${-h + 14} V-10 Z" class="s-glass"/>` +
      `<path d="M0 -10 V${-h + 14} C0 ${-h - 18} ${w} ${-h - 18} ${w} ${-h + 14} V-10" fill="none" stroke="#f2ecdc" stroke-opacity=".8" stroke-width="2"/>` +
      ribs +
      `<path d="M${w * 0.18} ${-h - 2} C${w * 0.35} ${-h - 14} ${w * 0.65} ${-h - 14} ${w * 0.82} ${-h - 2}" fill="none" stroke="#e8e2cc" stroke-opacity=".35"/>` +
      `<path d="M${w / 2 - 10} -10 V-40 H${w / 2 + 10} V-10" class="s-pane"/><path d="M${w / 2 - 10} -10 V-40 H${w / 2 + 10} V-10" class="s-lit" style="opacity:calc(var(--lit-o) * .6)"/>` +
      `<path d="M${w / 2} ${-h - 4} V${-h - 18}" stroke="#e8e2cc" stroke-opacity=".5"/><circle cx="${w / 2}" cy="${-h - 20}" r="2.5" class="s-trim"/>`,
      { transform: `translate(${x} ${y}) scale(${s})` }
    );
  };

  /** A plain timber shelter at the water's edge. Not a temple, not a pagoda. */
  P.pavilion = ({ id, x, y, s = 1 }) =>
    g(
      `<rect x="-8" y="-4" width="116" height="6" class="s-trunk"/>` +
      `<rect x="2" y="-56" width="5" height="54" class="s-trunk"/><rect x="93" y="-56" width="5" height="54" class="s-trunk"/>` +
      `<path d="M-14 -54 Q50 -72 114 -54 L104 -46 Q50 -60 -4 -46 Z" class="s-roof"/>` +
      `<rect x="20" y="-20" width="60" height="4" class="s-trunk"/>` +
      `<g class="s-lamp"><circle cx="50" cy="-44" r="22" fill="url(#${id}-warm)" class="m-breath"/></g><rect x="47" y="-50" width="6" height="8" class="s-lit"/>`,
      { transform: `translate(${x} ${y}) scale(${s})` }
    );

  /** Low dry-stone wall, curved. d is the wall's centre line. */
  P.wall = ({ d, h = 14 }) =>
    `<path d="${d}" fill="none" class="s-stone2-st" stroke-width="${h + 4}" stroke-linecap="round"/><path d="${d}" fill="none" class="s-stone-st" stroke-width="${h}" stroke-linecap="round" stroke-dasharray="14 2"/>`;

  P.bench = ({ x, y, s = 1 }) =>
    g(`<rect x="-20" y="-12" width="40" height="3.5" class="s-trunk"/><rect x="-20" y="-20" width="40" height="3" class="s-trunk"/><rect x="-17" y="-9" width="3" height="9" class="s-trunk"/><rect x="14" y="-9" width="3" height="9" class="s-trunk"/>`, { transform: `translate(${x} ${y}) scale(${s})` });

  P.sundial = ({ x, y }) => g(`<rect x="-5" y="-22" width="10" height="22" class="s-stone"/><ellipse cx="0" cy="-23" rx="13" ry="4" class="s-stone2"/><path d="M0 -24 L8 -30 L8 -24Z" class="s-trim"/>`, { transform: `translate(${x} ${y})` });

  P.pond = ({ id, cx, cy, rx, ry, moonX }) =>
    g(
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx + 6}" ry="${ry + 4}" class="s-stone2"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="s-water"/>` +
      `<g class="s-moon"><ellipse cx="${moonX}" cy="${cy - ry * 0.2}" rx="16" ry="4" class="s-waterhi"/><ellipse cx="${moonX}" cy="${cy + 2}" rx="9" ry="2" class="s-waterhi" opacity=".6"/></g>` +
      `<g class="s-sun"><ellipse cx="${cx - rx * 0.2}" cy="${cy - ry * 0.3}" rx="${rx * 0.5}" ry="3" class="s-waterhi" opacity=".5"/></g>` +
      `<g class="m-only">${[0, 1, 2].map((i) => `<ellipse class="m-ripple s-waterhi-s" style="animation-delay:-${i * 2}s" cx="${cx + rx * 0.3}" cy="${cy + 4}" rx="14" ry="3.5" fill="none" stroke-width="1"/>`).join("")}</g>` +
      `<g>${[[-0.6, 0.1], [-0.45, 0.4], [0.5, -0.2]].map(([px, py]) => `<ellipse cx="${f(cx + rx * px)}" cy="${f(cy + ry * py)}" rx="9" ry="3" class="s-leaf2"/>`).join("")}<circle cx="${f(cx - rx * 0.45)}" cy="${f(cy + ry * 0.4 - 2)}" r="2.2" fill="#f2e6ee" opacity=".9"/></g>`,
      {}
    );

  /* ---- people ---- */
  function look(seed) {
    const r = rng(seed * 97 + 13);
    return { coat: COATS[Math.floor(r() * COATS.length)], skin: SKIN[Math.floor(r() * SKIN.length)], hair: HAIR[Math.floor(r() * HAIR.length)], long: r() > 0.5, bun: r() > 0.75 };
  }
  ANW.look = look;

  function head(L, y = -62, r = 11.5) {
    const hair = L.long
      ? `<path d="M${-r - 1} ${y + 2} C${-r - 2} ${y - r - 6} ${r + 2} ${y - r - 6} ${r + 1} ${y + 2} L${r + 1} ${y + r + 6} L${r - 4} ${y + r + 6} L${r - 4} ${y} C${r - 8} ${y - 6} ${-r + 8} ${y - 6} ${-r + 4} ${y} L${-r + 4} ${y + r + 6} L${-r - 1} ${y + r + 6} Z" fill="${L.hair}"/>`
      : `<path d="M${-r - 0.5} ${y} C${-r - 1} ${y - r - 5} ${r + 1} ${y - r - 5} ${r + 0.5} ${y} C${r - 3} ${y - 7} ${-r + 3} ${y - 7} ${-r - 0.5} ${y} Z" fill="${L.hair}"/>`;
    return `<circle cy="${y}" r="${r}" fill="${L.skin}"/>` + hair + (L.bun ? `<circle cy="${y - r - 3}" r="5" fill="${L.hair}"/>` : "");
  }

  /** Seated, seen across a table. Origin = where the table surface meets them. */
  P.seated = ({ id, x, y, seed = 1, activity = "reading", s = 1, label, part = "all" }) => {
    const L = look(seed);
    const torso = `<path d="M-23 4 C-23 -26 -18 -42 0 -45 C18 -42 23 -26 23 4 Z" fill="${L.coat}"/><path d="M-6 -44 L0 -34 L6 -44" fill="#f2ecdc" opacity=".8"/><rect x="-4.5" y="-52" width="9" height="9" fill="${L.skin}"/>`;
    let arms = "", prop = "";
    if (activity === "writing") {
      arms = `<path d="M-19 -28 C-24 -10 -16 -2 -8 0" stroke="${L.coat}" stroke-width="8" stroke-linecap="round" fill="none"/><g class="m-write"><path d="M19 -28 C24 -12 18 -4 10 -1" stroke="${L.coat}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M9 -2 l7 -9" stroke="#2a1a10" stroke-width="1.6"/></g>`;
      prop = `<path d="M-14 2 L18 2 L22 8 L-10 8 Z" fill="#f4ecd8"/><path d="M-6 5 H12" stroke="#7a6a58" stroke-width=".6"/>`;
    } else if (activity === "tea") {
      arms = `<path d="M-19 -28 C-24 -10 -16 -2 -8 0" stroke="${L.coat}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M19 -28 C26 -14 24 -4 16 -2" stroke="${L.coat}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
      prop = `<path d="M-16 2 L6 2 L4 8 L-14 8Z" fill="#efe6cf"/><rect x="14" y="-6" width="9" height="9" rx="1.5" fill="#e9e1cc"/><g class="m-only">${[0, 1].map((i) => `<path class="m-steam" style="animation-delay:-${i * 2.5}s" d="M${17 + i * 3} -8 c-3 -4 3 -7 0 -11" stroke="#f2ecdc" stroke-opacity=".6" fill="none" stroke-width="1.2"/>`).join("")}</g>`;
    } else if (activity === "thinking") {
      arms = `<path d="M-19 -28 C-24 -10 -16 -2 -8 0" stroke="${L.coat}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M18 -30 C24 -18 16 -14 9 -50" stroke="${L.coat}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
      prop = `<path d="M-18 2 L14 2 L18 8 L-14 8 Z" fill="#f4ecd8"/><path d="M-2 2 V8" stroke="#bfae8c" stroke-width=".8"/>`;
    } else {
      arms = `<path d="M-19 -28 C-24 -10 -16 -2 -8 0" stroke="${L.coat}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M19 -28 C24 -10 16 -2 8 0" stroke="${L.coat}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
      prop = `<path d="M-20 2 L0 0 L20 2 L22 9 L0 7 L-22 9 Z" fill="#f4ecd8"/><path d="M0 0 V7" stroke="#bfae8c" stroke-width=".8"/><path class="m-page" style="animation-delay:-${seed * 3}s" d="M0 0 L18 2 L20 8 L0 7 Z" fill="#fbf6ea"/>`;
    }
    const eyes = activity === "thinking" ? `<path d="M-5 -63 h3 M2 -63 h3" stroke="#2a1a10" stroke-width="1.3" stroke-linecap="round"/>` : `<path d="M-5.5 -61 q1.8 1.4 3.6 0 M2 -61 q1.8 1.4 3.6 0" stroke="#2a1a10" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    const figure = g(torso + head(L, -64) + eyes + arms, { class: "m-bob", style: `animation-duration:${4 + (seed % 3)}s` });
    const t = { transform: `translate(${x} ${y}) scale(${s})` };
    if (part === "prop") return g(prop, t);
    if (part === "body") return g(figure + (label ? `<title>${esc(label)}</title>` : ""), { ...t, class: "figure" });
    return g(figure + prop + (label ? `<title>${esc(label)}</title>` : ""), { ...t, class: "figure" });
  };

  /** Standing / walking figure. Origin = feet. */
  P.standing = ({ x, y, seed = 3, s = 1, books = true, walk = false, facing = 1, label }) => {
    const L = look(seed);
    const legs = walk
      ? `<path d="M-5 -34 L-9 0 M5 -34 L9 0" stroke="#1a1410" stroke-width="6" stroke-linecap="round"/>`
      : `<path d="M-5 -34 L-5 0 M5 -34 L5 0" stroke="#1a1410" stroke-width="6" stroke-linecap="round"/>`;
    const body = `<path d="M-15 -30 C-15 -58 -11 -76 0 -78 C11 -76 15 -58 15 -30 Z" fill="${L.coat}"/>`;
    const arm = books ? `<path d="M10 -66 C16 -56 12 -48 4 -46" stroke="${L.coat}" stroke-width="7" stroke-linecap="round" fill="none"/><rect x="-6" y="-54" width="14" height="10" fill="#7a3b2e"/><rect x="-5" y="-58" width="13" height="5" fill="#2f4a5e"/>` : `<path d="M12 -66 L14 -40" stroke="${L.coat}" stroke-width="7" stroke-linecap="round"/>`;
    return g(`<ellipse cx="0" cy="1" rx="14" ry="3" class="s-shade"/>` + legs + body + `<rect x="-4" y="-84" width="8" height="8" fill="${L.skin}"/>` + head(L, -92, 10.5) + arm + (label ? `<title>${esc(label)}</title>` : ""),
      { transform: `translate(${x} ${y}) scale(${s * facing} ${s})` });
  };

  /** Someone on the library ladder, reaching for a book. */
  P.onLadder = ({ x, y, seed = 8, s = 1 }) => {
    const L = look(seed);
    return g(
      `<path d="M-5 -30 L-6 0 M5 -30 L8 -6" stroke="#1a1410" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M-14 -28 C-14 -56 -10 -72 0 -74 C10 -72 14 -56 14 -28 Z" fill="${L.coat}"/>` +
      `<rect x="-4" y="-80" width="8" height="8" fill="${L.skin}"/>` + head(L, -88, 10.5) +
      `<g class="m-sway" style="animation-duration:6s"><path d="M10 -66 C20 -80 22 -96 20 -110" stroke="${L.coat}" stroke-width="7" stroke-linecap="round" fill="none"/><rect x="15" y="-122" width="8" height="14" fill="#8a6a3a"/></g>`,
      { transform: `translate(${x} ${y}) scale(${s})` }
    );
  };

  /** The cat. Asleep on the sill. Breathes. */
  P.cat = ({ x, y, s = 1 }) =>
    g(
      `<g class="m-breath-slow" style="opacity:1"><path d="M-30 0 C-32 -18 -12 -26 6 -24 C22 -22 30 -12 30 0 Z" fill="#3a2f27"/></g>` +
      `<path d="M14 -20 C18 -30 30 -30 32 -18 C34 -8 24 -2 16 -6 Z" fill="#3a2f27"/><path d="M18 -28 L20 -36 L24 -29 M26 -29 L30 -35 L31 -26" fill="#3a2f27"/>` +
      `<path d="M20 -16 q3 2 6 0" stroke="#3a2e24" stroke-width="1" fill="none"/>` +
      `<g class="m-tail"><path d="M-30 -2 C-44 -2 -46 8 -34 10 C-26 11 -14 8 -6 4" stroke="#3a2f27" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
      { transform: `translate(${x} ${y}) scale(${s})` }
    );

  /* ---- interior furniture ---- */
  const BOOK_COLORS = ["#6e2a22", "#2e4a3a", "#7a5a2a", "#28384e", "#8a6a3a", "#3a2a3e", "#5a3a22", "#a8873f", "#e9dfc6", "#4a5a3a", "#7a3b2e", "#22302a"];
  P.bookcase = ({ x, y, w, h, shelves = 6, seed = 1 }) => {
    const r = rng(seed); const sh = (h - 20) / shelves; let books = "";
    for (let i = 0; i < shelves; i++) {
      let bx = x + 12; const by = y + 12 + (i + 1) * sh;
      while (bx < x + w - 16) {
        const bw = 7 + Math.floor(r() * 9), bh = sh * (0.58 + r() * 0.32), c = BOOK_COLORS[Math.floor(r() * BOOK_COLORS.length)];
        if (r() > 0.94) { bx += 10; continue; } // a gap where a book is out on a table
        if (r() > 0.92) { books += `<rect x="${f(bx)}" y="${f(by - 8)}" width="${f(bh)}" height="8" fill="${c}" transform="rotate(-6 ${f(bx)} ${f(by)})"/>`; bx += bh * 0.9; continue; }
        books += `<rect x="${f(bx)}" y="${f(by - bh)}" width="${bw}" height="${f(bh)}" fill="${c}"/>`;
        if (r() > 0.6) books += `<rect x="${f(bx)}" y="${f(by - bh + 6)}" width="${bw}" height="1.6" fill="#d9b565" opacity=".55"/>`;
        bx += bw + 1;
      }
    }
    let boards = "";
    for (let i = 0; i <= shelves; i++) boards += `<rect x="${x + 6}" y="${f(y + 12 + i * sh)}" width="${w - 12}" height="5" class="s-wood"/>`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="s-wood2"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" class="s-shelf"/>` +
      `<g class="s-books">${books}</g>` + boards +
      `<rect x="${x}" y="${y}" width="10" height="${h}" class="s-wood"/><rect x="${x + w - 10}" y="${y}" width="10" height="${h}" class="s-wood"/><rect x="${x - 6}" y="${y - 12}" width="${w + 12}" height="14" class="s-wood"/>`;
  };

  P.pendant = ({ id, x, y, top = 0 }) =>
    `<path d="M${x} ${top} V${y - 14}" stroke="#0a0806" stroke-width="1.5"/>` +
    `<g class="s-lamp"><circle class="m-breath" cx="${x}" cy="${y}" r="70" fill="url(#${id}-warm)" style="animation-duration:9s"/></g>` +
    `<path d="M${x - 16} ${y} L${x - 7} ${y - 14} H${x + 7} L${x + 16} ${y} Z" fill="#2a3a2e"/><path d="M${x - 16} ${y} H${x + 16}" stroke="#d9b565" stroke-width="1.5"/>` +
    `<ellipse cx="${x}" cy="${y + 2}" rx="6" ry="3" class="s-lit" style="opacity:max(var(--lamp-o), .25)"/>`;

  P.table = ({ id, x, y, w, lamps = [] }) =>
    lamps.map((lx) => `<ellipse class="s-pool" cx="${lx}" cy="${y - 2}" rx="120" ry="18" fill="url(#${id}-pool)"/>`).join("") +
    `<rect x="${x}" y="${y - 10}" width="${w}" height="10" class="s-woodtop"/><rect x="${x}" y="${y}" width="${w}" height="14" class="s-wood"/>` +
    `<rect x="${x + 14}" y="${y + 14}" width="10" height="76" class="s-wood2"/><rect x="${x + w - 24}" y="${y + 14}" width="10" height="76" class="s-wood2"/>` +
    lamps.map((lx) => `<g><rect x="${lx - 2}" y="${y - 34}" width="4" height="24" fill="#2a2016"/><path d="M${lx - 14} ${y - 30} Q${lx} ${y - 46} ${lx + 14} ${y - 30} Z" fill="#2f5a3a"/><ellipse cx="${lx}" cy="${y - 30}" rx="12" ry="2.6" class="s-lit" style="opacity:max(var(--lamp-o), .3)"/></g>`).join("");

  P.chair = ({ x, y }) => `<rect x="${x - 16}" y="${y - 60}" width="32" height="6" class="s-wood"/><rect x="${x - 15}" y="${y - 56}" width="4" height="54" class="s-wood2"/><rect x="${x + 11}" y="${y - 56}" width="4" height="54" class="s-wood2"/>`;

  P.clock = ({ x, y }) =>
    g(`<rect x="-22" y="-260" width="44" height="260" class="s-wood"/><rect x="-26" y="-272" width="52" height="16" class="s-wood2"/>` +
      `<circle cx="0" cy="-226" r="17" fill="#efe6cf"/><circle cx="0" cy="-226" r="17" fill="none" stroke="#a8873f" stroke-width="2"/>` +
      `<path d="M0 -226 V-238 M0 -226 L8 -222" stroke="#2a1a10" stroke-width="1.6" stroke-linecap="round"/>` +
      `<rect x="-12" y="-196" width="24" height="150" class="s-wood2"/>` +
      `<g class="m-pendulum"><path d="M0 -196 V-80" stroke="#a8873f" stroke-width="1.6"/><circle cx="0" cy="-78" r="8" fill="#d9b565"/></g>`, { transform: `translate(${x} ${y})` });

  P.frame = ({ x, y, w = 46, h = 60, plant = "fern" }) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#a8873f"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="#efe6cf" class="s-books"/>` +
    `<g transform="translate(${x + w / 2} ${y + h - 10})" stroke="#4a6a46" stroke-width="1.2" fill="none">${plant === "fern" ? `<path d="M0 0 V-34"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M0 ${-6 - i * 6} l-${8 - i} -4 M0 ${-6 - i * 6} l${8 - i} -4"/>`).join("")}` : `<path d="M0 0 V-30"/><circle cx="0" cy="-34" r="5" fill="#a8582e" stroke="none"/><path d="M0 -14 q-9 -2 -10 -10 M0 -20 q9 -2 10 -9"/>`}</g>`;

  P.plantPot = ({ x, y, kind = 0 }) =>
    g(`<path d="M-9 0 L-7 -14 H7 L9 0Z" fill="#9a5a34"/>` + (kind === 0 ? `<path d="M0 -14 C-2 -26 -12 -30 -14 -36 M0 -14 C2 -28 10 -32 14 -38 M0 -14 V-40" stroke="#5e7a5a" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : `<circle cx="-5" cy="-20" r="7" fill="#4b6e48"/><circle cx="5" cy="-22" r="8" fill="#5e7a5a"/><circle cx="0" cy="-28" r="7" fill="#628a58"/>`), { transform: `translate(${x} ${y})` });

  P.motes = ({ seed = 4, n = 22, x0, x1, y0, y1 }) => {
    const r = rng(seed); let s = "";
    for (let i = 0; i < n; i++) s += `<circle class="m-rise" style="animation-delay:-${f(r() * 16)}s;animation-duration:${f(14 + r() * 10)}s" cx="${f(x0 + r() * (x1 - x0))}" cy="${f(y0 + r() * (y1 - y0))}" r="${f(0.8 + r() * 1.2)}" fill="#fff4d6" opacity=".7"/>`;
    return g(s, { class: "m-only" });
  };

  /* ==========================================================================
     PRESENCE. The UI never knows where people come from. Today a placeholder
     provider returns illustrative figures (clearly flagged); later a
     real-time provider (Supabase Realtime presence channel per room) returns
     real students. Same shape either way.
     ========================================================================== */
  const ACTIVITIES = [
    ["reading", "Reading the Organon, §83 onward"],
    ["writing", "Writing up a practice case"],
    ["reading", "Materia medica: Pulsatilla"],
    ["tea", "Lecture IV, The Bitter Herbs"],
    ["thinking", "The five phases, Lesson 2"],
    ["writing", "A letter back to their mentor"],
    ["reading", "Lymphatic Atlas, Plate III"],
    ["reading", "Kent's Lectures, the second time"],
    ["tea", "Preparing for the examination"],
  ];
  ANW.presence = {
    live: false,
    /** @returns {{room:string, count:number|null, illustrative:boolean, people:Array}} */
    snapshot(room, seats) {
      const people = seats.map((seat, i) => {
        const [activity, doing] = ACTIVITIES[(i * 4 + room.length) % ACTIVITIES.length];
        return { id: `${room}-${i}`, seat: seat.id, seed: seat.seed ?? i + 3, activity, doing, name: null, school: null, illustrative: true };
      });
      return { room, count: null, illustrative: true, people };
    },
  };

  /* ==========================================================================
     SCENE SPECS (data). In the app: lib/world/scenes/<id>.ts
     ========================================================================== */
  const SPECS = (ANW.scenes = {});

  /* ---------- The Reading Room ---------- */
  SPECS.readingRoom = {
    id: "reading-room",
    w: 1440, h: 800,
    seats: [
      { id: "t1-a", x: 214, y: 590, seed: 3 }, { id: "t1-b", x: 312, y: 590, seed: 11 }, { id: "t1-c", x: 438, y: 590, seed: 5 }, { id: "t1-d", x: 556, y: 590, seed: 17 },
      { id: "t2-a", x: 890, y: 590, seed: 8 }, { id: "t2-c", x: 1110, y: 590, seed: 2 }, { id: "t2-d", x: 1222, y: 590, seed: 23 },
    ],
    yourSeat: { x: 1002, y: 590 },
    draw(id, { people }) {
      const W = 1440, H = 800;
      const bySeat = Object.fromEntries(people.map((p) => [p.seat, p]));
      const seated = this.seats.map((s) => {
        const p = bySeat[s.id]; if (!p) return P.chair({ x: s.x, y: s.y + 10 });
        return P.seated({ id, x: s.x, y: s.y - 12, s: 1.12, seed: p.seed, activity: p.activity, part: "body", label: p.illustrative ? `Illustrative figure · ${p.doing}` : `${p.name} · ${p.doing}` });
      }).join("");
      const props = this.seats.map((s) => { const p = bySeat[s.id]; return p ? P.seated({ id, x: s.x, y: s.y - 17, s: 1.12, seed: p.seed, activity: p.activity, part: "prop" }) : ""; }).join("");
      const ys = this.yourSeat;
      return [
        `<defs><linearGradient id="${id}-win" x1="0" y1="0" x2="0" y2="1"><stop class="s-win0" offset="0"/><stop class="s-win1" offset=".6"/><stop class="s-win2" offset="1"/></linearGradient>
          <linearGradient id="${id}-beam" x1="0" y1="0" x2="0" y2="1"><stop class="s-beam-stop" offset="0" stop-opacity=".9"/><stop class="s-beam-stop" offset="1" stop-opacity="0"/></linearGradient></defs>`,
        P.glowDefs(id),
        /* room */
        `<rect width="${W}" height="${H}" class="s-wall"/>`,
        `<rect y="0" width="${W}" height="26" class="s-wood2"/>`,
        `<rect y="560" width="${W}" height="90" class="s-wall2"/><rect y="556" width="${W}" height="6" class="s-wood"/>`,
        `<rect y="650" width="${W}" height="150" class="s-floor"/>`,
        `<g class="s-floor2-s" stroke-width="2">${Array.from({ length: 12 }, (_, i) => `<path d="M${-200 + i * 160} 800 L${360 + i * 62} 650"/>`).join("")}</g>`,
        /* window */
        `<path d="M590 540 V230 A130 130 0 0 1 850 230 V540 Z" class="s-wood2"/>`,
        `<path d="M604 530 V232 A116 116 0 0 1 836 232 V530 Z" fill="url(#${id}-win)"/>`,
        `<clipPath id="${id}-winclip"><path d="M604 530 V232 A116 116 0 0 1 836 232 V530 Z"/></clipPath>`,
        g(P.stars({ seed: 12, w: 240, h: 300, n: 30 }).replace("<g ", `<g transform="translate(600 120)" `) + P.moon({ id, x: 760, y: 220, r: 24 }) + P.sun({ id, x: 690, y: 250, r: 22 }) +
          P.cloud({ x: 620, y: 330, s: 0.6, o: 0.45 }) +
          `<path d="M604 470 C660 440 720 452 780 436 C810 430 830 440 836 446 V530 H604Z" class="s-hill2"/>` + P.treeLine({ seed: 6, x0: 604, x1: 840, y: 476, size: 12, cls: "s-leaf0" }),
          { "clip-path": `url(#${id}-winclip)` }),
        `<path d="M720 116 V530 M604 330 H836 M604 430 H836" stroke-width="7" class="s-wood-s"/>`,
        `<rect x="584" y="526" width="272" height="16" class="s-woodtop"/>`,
        P.plantPot({ x: 616, y: 526, kind: 1 }), P.plantPot({ x: 646, y: 526, kind: 0 }), P.cat({ x: 780, y: 526, s: 0.9 }),
        /* light from the window */
        `<path class="s-beam" d="M604 300 L836 300 L1040 800 L380 800 Z" fill="url(#${id}-beam)"/>`,
        /* bookcases + ladder */
        P.bookcase({ x: 96, y: 70, w: 450, h: 500, shelves: 6, seed: 31 }),
        P.bookcase({ x: 894, y: 70, w: 450, h: 500, shelves: 6, seed: 57 }),
        `<path d="M1278 90 L1318 610 M1312 82 L1352 610" stroke-width="6" class="s-wood-s"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${1281 + i * 3.1} ${130 + i * 38} H${1316 + i * 3.1}" stroke-width="4" class="s-wood-s"/>`).join(""),
        P.onLadder({ x: 1300, y: 396, seed: 41, s: 1.05 }),
        /* A discovery: one book, faintly lit, with something tucked inside. */
        `<a class="discovery" href="#found" aria-label="One book on the left shelves is faintly lit. Look inside."><rect x="372" y="276" width="11" height="58" fill="#d9b565" opacity=".18" class="m-breath-slow"/><rect x="373" y="280" width="9" height="54" fill="#7a5a2a"/><rect x="373" y="288" width="9" height="1.6" fill="#f0d58c"/><rect x="368" y="270" width="19" height="70" fill="transparent"/></a>`,
        /* clock and plates */
        P.clock({ x: 1398, y: 650 }),
        P.frame({ x: 30, y: 180, plant: "fern" }), P.frame({ x: 30, y: 270, plant: "flower" }),
        P.frame({ x: 556, y: 150, w: 26, h: 36, plant: "fern" }), P.frame({ x: 858, y: 150, w: 26, h: 36, plant: "flower" }),
        /* pendants */
        P.pendant({ id, x: 280, y: 330, top: 26 }), P.pendant({ id, x: 500, y: 330, top: 26 }),
        P.pendant({ id, x: 940, y: 330, top: 26 }), P.pendant({ id, x: 1160, y: 330, top: 26 }),
        /* students, then tables in front of them */
        seated,
        /* your seat: an empty chair, kept */
        `<a class="seat-yours" href="#take-a-seat" aria-label="Your seat, Table 2. Sit down and study.">` +
          `<ellipse class="ring m-breath" cx="${ys.x}" cy="${ys.y - 40}" rx="34" ry="44" fill="none" stroke="#f0d58c" stroke-width="1.4" stroke-dasharray="3 5"/>` +
          P.chair({ x: ys.x, y: ys.y + 8 }) + `<rect x="${ys.x - 16}" y="${ys.y - 70}" width="32" height="20" fill="transparent"/></a>`,
        P.table({ id, x: 150, y: 590, w: 470, lamps: [260, 500] }),
        P.table({ id, x: 820, y: 590, w: 470, lamps: [940, 1170] }),
        props,
        `<rect x="${ys.x - 14}" y="579" width="28" height="7" fill="#f4ecd8" opacity=".9"/><path d="M${ys.x - 4} 579 v7" stroke="#bfae8c" stroke-width=".8"/>`,
        /* someone passing with an armful of books */
        `<g class="walker" style="--walk:1500px"><g style="animation:anw-walk-x 70s linear infinite;animation-delay:-22s">${P.standing({ x: -60, y: 792, seed: 29, s: 1.55, walk: true })}</g></g>`,
        P.motes({ seed: 8, n: 26, x0: 620, x1: 900, y0: 420, y1: 760 }),
        /* vignette */
        `<defs><radialGradient id="${id}-vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}-vig)" pointer-events="none"/>`,
      ].join("");
    },
  };

  /* ---------- The Campus: a garden sanctuary, seen as a landscape ---------- */
  SPECS.campus = {
    id: "campus",
    w: 1600, h: 900,
    /** Places are data. A new school = a new row (from the School table), not new drawing code. */
    places: [
      { key: "reading-room", numeral: "", name: "The Reading Room", sub: "THE LIBRARY COTTAGE", x: 726, y: 372, part: "library" },
      { key: "homeopathic-studies", numeral: "III", name: "Homeopathic Studies", sub: "THE GLASSHOUSE", x: 1088, y: 456, part: "glasshouse" },
      { key: "herbal-medicine", numeral: "I", name: "Herbal Medicine", sub: "THE WALLED HERB GARDEN", x: 286, y: 706, part: "garden" },
      { key: "traditional-chinese-medicine", numeral: "II", name: "Traditional Chinese Medicine", sub: "THE POND SHELTER", x: 1338, y: 646, part: "pavilion" },
      { key: "functional-wellness", numeral: "IV", name: "Functional Wellness", sub: "THE PHYSIC COTTAGE", x: 404, y: 430, part: "cottage" },
      { key: "practice-building", numeral: "V", name: "Practice Building", sub: "THE CONSULTING COTTAGE", x: 560, y: 560, part: "cottage" },
      { key: "wellness-entrepreneurship", numeral: "VI", name: "Wellness Entrepreneurship", sub: "THE ORCHARD HOUSE", x: 1372, y: 404, part: "cottage" },
      { key: "commons", numeral: "", name: "The Commons", sub: "KEPT FOR LATER", x: 980, y: 800, reserved: true },
    ],
    draw(id, opts) {
      const W = 1600, H = 900;
      const lit = opts.lit || {};
      const place = (p, art) => {
        if (opts.interactive === false) return p.reserved ? "" : art;
        const tagW = Math.max(p.name.length, p.sub.length * 0.75) * 9.4 + 34;
        const tx = Math.min(Math.max(p.x - tagW / 2, 8), W - tagW - 8);
        return `<a class="place" href="#${p.key}" data-place="${p.key}" aria-label="${esc(p.name)}, ${esc(p.sub.toLowerCase())}">` +
          `<ellipse class="halo" cx="${p.x}" cy="${p.y + 40}" rx="120" ry="70" fill="url(#${id}-warm)"/>` + art +
          `<g class="marker"><circle cx="${p.x}" cy="${p.y}" r="${p.numeral ? 13 : 9}"/>${p.numeral ? `<text x="${p.x}" y="${p.y + 1}">${p.numeral}</text>` : `<circle cx="${p.x}" cy="${p.y}" r="3" fill="#f0d58c"/>`}</g>` +
          `<g class="tag"><rect x="${f(tx)}" y="${p.y - 70}" width="${f(tagW)}" height="46" rx="2"/><text class="tag-sub" x="${f(tx + 14)}" y="${p.y - 51}">${esc(p.sub)}</text><text x="${f(tx + 14)}" y="${p.y - 32}">${esc(p.name)}</text></g></a>`;
      };
      const P_ = Object.fromEntries(this.places.map((p) => [p.key, p]));
      return [
        P.glowDefs(id),
        P.sky({ id, w: W, h: H }).replace('<rect width', '<rect x="-420" width="2440" data-w'),
        P.stars({ seed: 2, w: W, h: 420, n: 140 }), `<g transform="translate(-420 0)">${P.stars({ seed: 9, w: 420, h: 420, n: 40 })}</g>`,
        P.moon({ id, x: 1220, y: 140, r: 30 }),
        P.sun({ id, x: 360, y: 190, r: 30 }),
        P.cloud({ x: 160, y: 150, s: 1.1, o: 0.35 }), P.cloud({ x: 980, y: 90, s: 0.8, o: 0.3 }),
        /* far hills, with a tree line, then mist */
        P.hill({ cls: "s-hill3", d: "M-420 380 L0 380 C180 330 320 350 470 372 C640 398 760 330 940 318 C1120 306 1260 360 1400 346 C1490 338 1560 330 1600 334 V900 H-420Z" }),
        P.treeLine({ seed: 41, x0: -420, x1: 1600, y: 392, size: 13, cls: "s-hill2" }),
        P.mist({ id, y: 350, h: 90, o: 0.9, delay: 10 }),
        P.hill({ cls: "s-hill2", d: "M-420 452 L0 452 C140 420 300 420 430 440 C560 460 680 430 820 424 C980 418 1100 450 1260 440 C1400 430 1520 420 1600 426 V900 H-420Z" }),
        P.treeLine({ seed: 7, x0: 840, x1: 1260, y: 452, size: 15, cls: "s-leaf0" }),
        /* orchard on the far right slope */
        [1290, 1330, 1450, 1490, 1530].map((x, i) => P.fruitTree({ x, y: 446 + (i % 2) * 8, s: 0.8, seed: 5 + i })).join(""),
        /* the near land */
        P.hill({ cls: "s-hill1", d: "M-420 520 L0 520 C200 480 380 470 560 490 C760 512 900 486 1080 488 C1260 490 1420 500 1600 486 V900 H-420Z" }),
        P.hill({ cls: "s-ground", d: "M-420 640 L0 640 C220 600 460 590 700 610 C940 630 1160 610 1600 600 V900 H-420Z" }),
        P.meadow({ seed: 5, n: 420, x0: -420, x1: 1600, y0: 600, y1: 900, avoid: [[280, 830, 300, 110], [1250, 724, 200, 60]] }),
        P.meadow({ seed: 9, n: 150, x0: -420, x1: 1600, y0: 500, y1: 600 }),
        P.mist({ id, y: 470, h: 70, o: 0.6, delay: 40 }),
        /* stream down to the pond */
        `<path d="M980 492 C960 520 1010 540 1000 566 C990 600 1080 620 1150 660 C1180 676 1210 690 1230 700" fill="none" class="s-water-st" stroke-width="9" stroke-linecap="round"/>`,
        /* paths: one main walk up to the library, gentle branches */
        `<g fill="none" stroke-linecap="round">` +
          `<path d="M820 900 C800 820 700 790 720 720 C736 660 800 640 790 590 C782 556 770 520 772 500" class="s-pathedge-s" stroke-width="30"/><path d="M820 900 C800 820 700 790 720 720 C736 660 800 640 790 590 C782 556 770 520 772 500" class="s-path-s" stroke-width="26"/>` +
          `<path d="M722 716 C620 700 520 720 460 760" class="s-pathedge-s" stroke-width="16"/><path d="M722 716 C620 700 520 720 460 760" class="s-path-s" stroke-width="13"/>` +
          `<path d="M790 590 C880 580 980 560 1060 540" class="s-pathedge-s" stroke-width="14"/><path d="M790 590 C880 580 980 560 1060 540" class="s-path-s" stroke-width="11"/>` +
          `<path d="M760 660 C900 680 1080 700 1240 690" class="s-pathedge-s" stroke-width="15"/><path d="M760 660 C900 680 1080 700 1240 690" class="s-path-s" stroke-width="12"/>` +
          `<path d="M772 520 C700 510 580 480 470 488" class="s-pathedge-s" stroke-width="10"/><path d="M772 520 C700 510 580 480 470 488" class="s-path-s" stroke-width="8"/>` +
          `<path d="M1060 540 C1180 520 1300 500 1380 472" class="s-pathedge-s" stroke-width="9"/><path d="M1060 540 C1180 520 1300 500 1380 472" class="s-path-s" stroke-width="7"/>` +
        `</g>`,
        /* back row of places */
        place(P_["functional-wellness"], P.cottage({ id, x: 344, y: 494, s: 0.9, w: 120, lit: lit["functional-wellness"] ?? 1, rack: true, seed: 4 })),
        place(P_["wellness-entrepreneurship"], P.cottage({ id, x: 1330, y: 470, s: 0.72, w: 110, lit: lit["wellness-entrepreneurship"] ?? 1, seed: 6 })),
        P.hedge({ x: 330, y: 500, w: 40, h: 16, seed: 2 }), P.hedge({ x: 456, y: 500, w: 30, h: 14, seed: 6 }), P.hedge({ x: 1300, y: 474, w: 24, h: 12, seed: 8 }),
        /* the old oak, and the library cottage beneath it */
        P.oak({ x: 640, y: 520, s: 2.3, seed: 3 }),
        P.oak({ x: 930, y: 506, s: 1.3, seed: 9 }),
        place(P_["reading-room"], P.libraryCottage({ id, x: 668, y: 520, s: 1 })),
        P.lantern({ id, x: 760, y: 540, delay: 1 }), P.lantern({ id, x: 806, y: 600, delay: 3 }),
        /* glasshouse: homeopathy, close to the heart */
        place(P_["homeopathic-studies"], P.glasshouse({ id, x: 1000, y: 552, s: 0.95 })),
        P.oak({ x: 1210, y: 560, s: 1.1, seed: 13 }),
        P.hedge({ x: 990, y: 560, w: 30, h: 14, seed: 12 }), P.hedge({ x: 1186, y: 560, w: 26, h: 14, seed: 14 }),
        P.lantern({ id, x: 980, y: 566, delay: 2 }),
        /* consulting cottage with its porch and bench */
        place(P_["practice-building"], P.cottage({ id, x: 500, y: 620, s: 0.85, w: 110, lit: lit["practice-building"] ?? 1, porch: true, chimney: true, seed: 8 })),
        P.lantern({ id, x: 470, y: 676, delay: 4 }), P.hedge({ x: 486, y: 624, w: 20, h: 14, seed: 4 }), P.hedge({ x: 598, y: 624, w: 26, h: 15, seed: 10 }),
        /* pond, willow and the shelter */
        P.pond({ id, cx: 1250, cy: 724, rx: 170, ry: 40, moonX: 1220 }),
        P.reeds({ x: 1076, y: 724, n: 8, seed: 2 }), P.reeds({ x: 1394, y: 748, n: 9, seed: 7 }),
        place(P_["traditional-chinese-medicine"], P.pavilion({ id, x: 1296, y: 712, s: 0.95 })),
        P.willow({ x: 1480, y: 744, s: 1.25 }),
        P.lantern({ id, x: 1110, y: 700, delay: 5 }),
        /* two on the bench by the pond */
        P.bench({ x: 1110, y: 740, s: 1 }),
        P.seated({ id, x: 1100, y: 728, seed: 14, s: 0.32, activity: "reading" }), P.seated({ id, x: 1120, y: 728, seed: 22, s: 0.32, activity: "tea" }),
        /* the walled herb garden, foreground left */
        place(P_["herbal-medicine"],
          `<path d="M60 900 C60 790 120 750 250 742 C380 736 520 752 560 800 L600 900Z" class="s-grass"/>` +
          `<g>${P.lavender({ x: 118, y: 792, w: 150, rows: 3, seed: 3 })}${P.herbs({ x: 318, y: 788, w: 170, rows: 3, seed: 8 })}${P.lavender({ x: 150, y: 852, w: 330, rows: 2, seed: 15 })}</g>` +
          P.sundial({ x: 300, y: 836 }) +
          `<path d="M60 900 C60 790 120 750 250 742 C380 736 520 752 560 800" fill="none" stroke-width="26" class="s-stone2-st" stroke-linecap="butt" transform="translate(0 4)"/>` +
          `<path d="M60 900 C60 790 120 750 250 742 C380 736 520 752 560 800" fill="none" stroke-width="22" class="s-stone-st" stroke-linecap="butt" stroke-dasharray="20 2 12 2"/>` +
          `<path d="M60 900 C60 790 120 750 250 742 C380 736 520 752 560 800" fill="none" stroke-width="5" stroke="#fff" stroke-opacity=".14" transform="translate(0 -9)"/>` +
          `<path d="M150 752 c10 -8 22 -8 30 0 M330 744 c8 -6 18 -6 26 0" class="s-leaf2-st" stroke-width="6" fill="none" stroke-linecap="round"/>` +
          `<rect x="452" y="752" width="40" height="8" class="s-pane"/><path d="M450 772 V744 M494 776 V748" stroke-width="7" class="s-stone2-st"/>`),
        P.lantern({ id, x: 520, y: 770, delay: 6, s: 1.2 }),
        P.skep({ x: 610, y: 812, s: 1.1 }), P.skep({ x: 646, y: 818, s: 1.1 }),
        /* students walking slowly on the main walk (motion follows the path) */
        `<g class="m-only"><g style="offset-path:path('M820 900 C800 820 700 790 720 720 C736 660 800 640 790 590');offset-rotate:0deg;animation:anw-walk-path 120s linear infinite;animation-delay:-30s">${P.standing({ x: 0, y: 0, seed: 31, s: 0.42, walk: true })}</g>` +
        `<g style="offset-path:path('M760 660 C900 680 1080 700 1240 690');offset-rotate:0deg;animation:anw-walk-path 150s linear infinite;animation-delay:-80s">${P.standing({ x: 0, y: 0, seed: 12, s: 0.36, walk: true })}</g>` +
        `<g style="offset-path:path('M722 716 C620 700 520 720 460 760');offset-rotate:0deg;animation:anw-walk-path 110s linear infinite reverse;animation-delay:-40s">${P.standing({ x: 0, y: 0, seed: 19, s: 0.38, walk: true, facing: -1 })}</g></g>`,
        P.standing({ x: 860, y: 640, seed: 5, s: 0.4, books: true }), P.standing({ x: 880, y: 642, seed: 26, s: 0.4, books: false, facing: -1 }),
        /* foreground: an oak's edge and grasses frame the view */
        P.oak({ x: 1590, y: 930, s: 2.6, seed: 17 }),
        P.hedge({ x: 620, y: 900, w: 160, h: 26, seed: 3 }),
        place(P_["commons"], `<g data-hinge-svg="6"><ellipse cx="980" cy="820" rx="110" ry="30" fill="none" stroke="#f0d58c" stroke-opacity=".35" stroke-dasharray="4 7"/></g>`),
        P.fireflies({ seed: 2, n: 26, x0: 80, x1: 1560, y0: 560, y1: 880 }),
        P.mist({ id, y: 780, h: 120, o: 0.5, delay: 70 }),
        `<defs><radialGradient id="${id}-vig" cx=".5" cy=".42" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}-vig)" pointer-events="none"/>`,
      ].join("");
    },
  };

  /* ---------- Fixups for classes used as strokes ---------- */
  const STROKE_CSS = `.scene .s-stone-st{stroke:var(--stone)}.scene .s-stone2-st{stroke:var(--stone-2)}.scene .s-water-st{stroke:var(--water)}.scene .s-leaf0-st{stroke:var(--leaf-0)}.scene .s-leaf1-st{stroke:var(--leaf-1)}.scene .s-leaf2-st{stroke:var(--leaf-2)}.scene .s-b1-st{stroke:var(--bloom-1);opacity:var(--bloom-o)}.scene .s-b2-st{stroke:var(--bloom-2);opacity:var(--bloom-o)}.scene .s-b3-st{stroke:var(--bloom-3);opacity:var(--bloom-o)}@keyframes anw-walk-path{from{offset-distance:0%}to{offset-distance:100%}}`;
  const st = document.createElement("style"); st.textContent = STROKE_CSS; document.head.appendChild(st);

  /* ==========================================================================
     MOUNT. Renders a spec into an element; handles light, camera, pausing.
     opts: { tod, camera:{x,y,w,h}, lit:{schoolSlug: n}, onPlace(key) }
     ========================================================================== */
  let uid = 0;
  ANW.mount = function (el, specId, opts = {}) {
    const spec = SPECS[specId];
    const id = `sc${++uid}`;
    const cam = opts.camera || { x: 0, y: 0, w: spec.w, h: spec.h };
    const presence = spec.seats ? ANW.presence.snapshot(spec.id, spec.seats) : null;
    el.classList.add("scene");
    el.dataset.tod = opts.tod || ANW.currentTod();
    el.innerHTML = `<svg viewBox="${cam.x} ${cam.y} ${cam.w} ${cam.h}" preserveAspectRatio="${opts.fit === "meet" ? "xMidYMid meet" : "xMidYMid slice"}" role="img" aria-label="${esc(opts.label || spec.id)}" focusable="false">${spec.draw(id, { ...opts, people: presence ? presence.people : [] })}</svg>`;
    if (opts.onPlace) {
      el.querySelectorAll(".place").forEach((a) => {
        a.addEventListener("click", (e) => { e.preventDefault(); opts.onPlace(a.dataset.place); });
        a.addEventListener("keydown", (e) => { if (e.key === " ") { e.preventDefault(); opts.onPlace(a.dataset.place); } });
      });
    }
    /* Pause everything when offscreen; nothing animates that nobody sees. */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => entries.forEach((en) => el.classList.toggle("is-paused", !en.isIntersecting)), { rootMargin: "80px" }).observe(el);
    }
    ANW._mounted = ANW._mounted || [];
    ANW._mounted.push(el);
    return { el, presence, setTod: (t) => (el.dataset.tod = t) };
  };
  ANW.setTodAll = function (t) {
    try { sessionStorage.setItem("anw-tod", t); } catch (e) {}
    (ANW._mounted || []).forEach((el) => (el.dataset.tod = t));
    document.documentElement.dataset.tod = t;
    document.dispatchEvent(new CustomEvent("anw:tod", { detail: t }));
  };
})();

/* ==========================================================================
   THE SEAL. Same mark everywhere; the orbit (six school numerals, turning
   once every few minutes, each fading in and out) appears only where the
   seal is large. In the app: components/brand/Seal.tsx.
   ========================================================================== */
(function () {
  const ANW = window.ANW;
  let n = 0;
  ANW.seal = function ({ size = 44, orbit = false, label = "Seal of the Academy of Natural Wellness" } = {}) {
    const id = `seal${++n}`;
    const R = orbit ? 150 : 100, vb = orbit ? 300 : 200, c = vb / 2;
    const nums = ["I", "II", "III", "IV", "V", "VI"];
    const orbitSvg = orbit
      ? `<g class="orbit" style="transform-origin:${c}px ${c}px;transform-box:view-box"><circle cx="${c}" cy="${c}" r="136" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="1 7"/>` +
        nums.map((t, i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2, x = c + Math.cos(a) * 136, y = c + Math.sin(a) * 136;
          return `<g class="numeral" style="animation-delay:-${i * 1.8}s"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="#0b1510" stroke="currentColor" stroke-opacity=".6"/><text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" text-anchor="middle" font-family="EB Garamond, serif" font-size="13" fill="currentColor">${t}</text></g>`; }).join("") + `</g>`
      : "";
    const o = orbit ? 50 : 0;
    return `<svg class="seal" width="${size}" height="${size}" viewBox="0 0 ${vb} ${vb}" role="img" aria-label="${label}">` + orbitSvg +
      `<g transform="translate(${o} ${o})"><defs><path id="${id}-top" d="M100 100 m-74 0 a74 74 0 1 1 148 0"/><path id="${id}-bot" d="M100 100 m-80 0 a80 80 0 0 0 160 0"/></defs>` +
      `<circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" stroke-width=".8"/><circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" stroke-width="1.2"/>` +
      (size >= 80 ? `<text font-family="EB Garamond, serif" font-size="13.5" letter-spacing="3.2" fill="currentColor"><textPath href="#${id}-top" startOffset="50%" text-anchor="middle">ACADEMY OF NATURAL WELLNESS</textPath></text>` +
        `<text font-family="EB Garamond, serif" font-style="italic" font-size="11" letter-spacing="1.4" fill="currentColor"><textPath href="#${id}-bot" startOffset="50%" text-anchor="middle">Natura Sanat · Sapientia Docet</textPath></text>` : "") +
      `<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M100 140 C100 118 100 96 100 72"/><path d="M100 112 C86 108 78 96 78 84 C90 86 98 96 100 108"/><path d="M100 98 C114 94 122 82 122 70 C110 72 102 82 100 94"/><path d="M100 84 C94 78 92 70 94 62 C100 66 102 74 100 82"/></g>` +
      `</g></svg>`;
  };
})();

/* ==========================================================================
   HERBARIUM PLATES (collectibles). One line drawing per plant, in ink.
   In the app: components/collection/Plate.tsx, keyed by Collectible.artKey.
   ========================================================================== */
(function () {
  const INK = "#3d4a3a", PET = "#c98a3a";
  const leaf = (x, y, a, l = 16, w = 6) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0 C${w} -${l * 0.3} ${w} -${l * 0.7} 0 -${l} C-${w} -${l * 0.7} -${w} -${l * 0.3} 0 0Z" fill="none" stroke="${INK}" stroke-width="1.1"/><path transform="translate(${x} ${y}) rotate(${a})" d="M0 0 V-${l * 0.9}" stroke="${INK}" stroke-width=".6"/>`;
  const ART = {
    calendula: () => `<path d="M50 118 C50 96 48 80 50 58" stroke="${INK}" stroke-width="1.4" fill="none"/>${leaf(50, 100, -50, 20, 7)}${leaf(50, 88, 48, 18, 6)}${leaf(50, 76, -40, 14, 5)}` +
      Array.from({ length: 14 }, (_, i) => `<path transform="translate(50 46) rotate(${i * (360 / 14)})" d="M0 -5 C4 -10 4 -18 0 -22 C-4 -18 -4 -10 0 -5Z" fill="${PET}" fill-opacity=".35" stroke="${INK}" stroke-width=".9"/>`).join("") + `<circle cx="50" cy="46" r="6" fill="#8a5a2a" fill-opacity=".5" stroke="${INK}" stroke-width=".9"/>`,
    pulsatilla: () => `<path d="M50 120 C50 96 54 74 58 54" stroke="${INK}" stroke-width="1.4" fill="none"/>` +
      [[-60, 106], [60, 104], [-30, 112], [30, 113]].map(([a, y]) => `<g transform="translate(50 ${y}) rotate(${a})">${[0, 1, 2, 3, 4].map((i) => `<path d="M0 0 l${-3 + i * 1.5} -${8 + i * 3}" stroke="${INK}" stroke-width=".8"/>`).join("")}</g>`).join("") +
      `<path d="M58 54 C50 52 42 40 46 28 C52 34 56 40 58 50 C60 40 66 32 74 28 C76 40 66 52 58 54Z" fill="#7a5aa8" fill-opacity=".3" stroke="${INK}" stroke-width="1"/><path d="M58 54 C56 44 56 36 58 26" stroke="${INK}" stroke-width=".8" fill="none"/>` +
      `<path d="M58 66 l-6 -4 M58 66 l6 -4 M57 62 l-5 -3" stroke="${INK}" stroke-width=".7"/>`,
    chamomile: () => `<path d="M50 120 C48 100 40 80 34 62 M50 120 C52 98 60 82 68 70 M50 104 C50 90 50 74 50 52" stroke="${INK}" stroke-width="1.1" fill="none"/>` +
      [[34, 58], [68, 66], [50, 48]].map(([x, y]) => Array.from({ length: 11 }, (_, i) => `<path transform="translate(${x} ${y}) rotate(${i * 33})" d="M0 -3 C2 -6 2 -10 0 -12 C-2 -10 -2 -6 0 -3Z" fill="#fff" stroke="${INK}" stroke-width=".7"/>`).join("") + `<circle cx="${x}" cy="${y}" r="3.4" fill="#d9b565" stroke="${INK}" stroke-width=".7"/>`).join("") +
      `<path d="M44 96 l-8 -6 l3 -2 l-6 -6 M56 92 l8 -5 l-2 -3 l7 -4" stroke="${INK}" stroke-width=".7" fill="none"/>`,
  };
  window.ANW.botanical = (key) => `<svg viewBox="0 0 100 130" aria-hidden="true">${(ART[key] || ART.calendula)()}</svg>`;
})();
