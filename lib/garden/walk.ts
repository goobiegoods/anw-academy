/**
 * The garden walk, as markup. Pure string builders like the scene engine
 * (lib/world/engine.js): the page renders this on the server, and one small
 * client island (lib/garden/walk-client.ts) makes it walkable. Without
 * JavaScript every plant is a plain link to its herb page.
 */
import { HERBS, ROOMS, herbsIn, ROOM_BY_KEY, monthName, type Herb } from "./herbs";
import { plantSvg, plantSymbol, plantUse } from "./forms";
import { landmarkSvg, railingSvg } from "./landmarks";
import type { HerbLesson } from "./lessons";
import type { CafeLink } from "./cafe";
import type { PlotData } from "./plot-data";
import { WALKS } from "./walks";

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export const herbNo = (key: string) => String(HERBS.findIndex((h) => h.key === key) + 1).padStart(2, "0");

/** "May to August", "June and September", "All year". */
export function seasonSpan(months: number[]): string {
  if (months.length >= 12) return "All year";
  const set = new Set(months);
  const runs: number[][] = [];
  for (let m = 1; m <= 12; m++) {
    if (!set.has(m) || set.has(m === 1 ? 12 : m - 1)) continue;
    const run = [m];
    let k = m;
    while (set.has(k === 12 ? 1 : k + 1) && run.length < 12) { k = k === 12 ? 1 : k + 1; run.push(k); }
    runs.push(run);
  }
  const words = runs.map((r) => (r.length === 1 ? monthName(r[0]) : `${monthName(r[0])} to ${monthName(r[r.length - 1])}`));
  return words.length > 1 ? `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}` : words[0] ?? "";
}

export type WalkData = {
  lessons: Record<string, HerbLesson[]>;
  cafe?: Record<string, CafeLink[]>;
  cafeHref?: string | null;
  /** Click-through preview: lesson and Café links explain themselves instead of leaving. */
  preview?: boolean;
  /** The visitor's own plot (lib/garden/plot.ts). */
  plot?: PlotData;
};

const sprout = `<svg viewBox="0 0 20 26" aria-hidden="true" focusable="false"><path d="M10 26 V12" style="stroke:var(--pi,#3d4a3a)" stroke-width="1.3" fill="none"/><path d="M10 15 C4 13 2 8 3 5 C8 6 10 10 10 15Z" fill="#6a9a5a" fill-opacity=".55" style="stroke:var(--pi,#3d4a3a)" stroke-width=".9"/><path d="M10 12 C15 10 18 6 17 2 C12 3 10 7 10 12Z" fill="#6a9a5a" fill-opacity=".55" style="stroke:var(--pi,#3d4a3a)" stroke-width=".9"/></svg>`;

/** Your Plot: the plaque's words and the bed's contents. */
function plotParts(plot: PlotData | undefined): { words: string; bed: string; n: number } {
  const p = plot ?? { state: "guest" as const };
  if (p.state === "guest") {
    return {
      n: 3,
      words: `<p class="gw-plot-words">Every student has a bed here. Sign in, and it fills as you finish lessons: a seedling for every lesson, and the herb itself once you finish the lesson that teaches it.</p><p class="gw-plot-act"><a class="btn btn--gold btn--small" href="/login">Sign in</a> <a class="link-arrow" href="/schools">See the schools</a></p>`,
      bed: `<div class="gw-plotbed gw-plotbed--empty"><div class="gw-plot-sign"><span>Your plot</span></div><div class="gw-plot-soil" aria-label="An empty bed, dug and waiting"></div></div>`,
    };
  }
  const herbs = p.herbs.map((k) => HERBS.find((h) => h.key === k)).filter((h): h is Herb => !!h);
  const sprouts = Math.min(Math.max(p.finished - herbs.length, 0), 30);
  const next = p.next ? HERBS.find((h) => h.key === p.next!.herb) : null;
  const status = p.finished
    ? `${p.finished} ${p.finished === 1 ? "lesson" : "lessons"} finished, ${herbs.length} ${herbs.length === 1 ? "herb" : "herbs"} planted.`
    : "Dug and waiting. Your first finished lesson brings up the first seedling.";
  const nextLine = p.next && next ? `<p class="gw-plot-next">Next to plant: <b>${esc(next.common)}</b>. Finish <a href="${esc(p.next.href)}" data-lesson>${esc(p.next.title)}</a> and it comes up here.</p>` : "";
  return {
    n: Math.max(herbs.length + 2, 4),
    words: `${p.sample ? `<p class="gw-plot-sample">A sample plot, as a student with ${p.finished} finished lessons would see it.</p>` : ""}<p class="gw-plot-words">${esc(status)}</p>${nextLine}`,
    bed: `<div class="gw-plotbed"><div class="gw-plot-sign"><span>${p.name ? `${esc(p.name)}'s plot` : "Your plot"}</span></div><div class="gw-plot-soil">${herbs.map((h) => `<button type="button" class="gw-plot-herb" data-gw-open="${h.key}" aria-label="${esc(h.common)}, planted when you finished its lesson"><span class="gw-plant" style="--s:.62" aria-hidden="true">${plantUse(h.key)}</span><span class="gw-plot-tag">${esc(h.common)}</span></button>`).join("")}${Array.from({ length: sprouts }, (_, i) => `<i class="gw-sprout" style="--k:${i}">${sprout}</i>`).join("")}</div></div>`,
  };
}

/* ---------------------------------------------------------------- cards */

/** The herb card: shown in the walk's sheet and on the herb's own page. */
export function renderHerbCard(h: Herb, lessons: HerbLesson[], cafe: CafeLink[] = [], opts: { headingLevel?: 1 | 2; id?: string; sprite?: boolean } = {}): string {
  const room = ROOM_BY_KEY.get(h.room)!;
  const H = `h${opts.headingLevel ?? 2}`;
  const studied = lessons.filter((l) => l.kind === "studied");
  const lessonList = lessons.length
    ? `<ul class="hc-lessons">${lessons.map((l) => `<li><a href="${esc(l.href)}" data-lesson><span class="hc-l-kind">${l.kind === "studied" ? "Studied in" : "Comes up in"}</span><span class="hc-l-title">${esc(l.title)}</span><span class="hc-l-course">${esc(l.courseTitle)} · ${esc(l.schoolName.replace(/^School of /, ""))}</span>${l.quote ? `<q>${esc(l.quote)}</q>` : ""}</a></li>`).join("")}</ul>`
    : `<p class="hc-quiet">No lesson is written around ${esc(h.common.toLowerCase())} yet. It lives here, in the herbarium${cafe.length ? " and at the Café" : ""}.</p>`;
  return `<article class="hc${h.poison ? " hc--poison" : ""}" data-card="${h.key}">
<div class="hc-top">
<figure class="hc-plate"><span class="hc-plate-art">${opts.sprite ? plantUse(h.key) : plantSvg(h.art)}</span><figcaption><span class="typed">No. ${herbNo(h.key)}</span></figcaption></figure>
<div class="hc-head"><p class="typed hc-where">${room.numeral} · ${esc(room.name)}</p><${H} class="hc-name"${opts.id ? ` id="${opts.id}"` : ""}>${esc(h.common)}</${H}><p class="hc-latin">${esc(h.latin)}</p>${h.poison ? `<p class="hc-stamp">Poisonous · look, never pick</p>` : ""}</div>
</div>
<dl class="hc-facts"><div><dt>Part used</dt><dd>${esc(h.part)}</dd></div><div><dt>Taste</dt><dd>${esc(h.taste)}</dd></div><div><dt>Nature</dt><dd>${esc(h.nature)}</dd></div><div><dt>${esc(h.season.what)}</dt><dd>${esc(seasonSpan(h.season.months))}</dd></div></dl>
<section class="hc-sec"><h3>Meet it</h3><p>${esc(h.meet)}</p></section>
<section class="hc-sec"><h3>${h.poison ? "In the dispensary" : "In the cup"}</h3><p>${esc(h.cup)}</p></section>
<section class="hc-sec hc-care"><h3>Take care</h3><p>${esc(h.care)}</p></section>
<section class="hc-sec"><h3>${studied.length ? "Where it is taught" : "In your lessons"}</h3>${lessonList}</section>
${cafe.length ? `<section class="hc-sec hc-cafe"><h3>At the Café</h3><ul>${cafe.map((c) => `<li><a href="${esc(c.href)}" data-cafe><span class="hc-l-title">${esc(c.name)}</span>${c.note ? `<span class="hc-l-course">${esc(c.note)}</span>` : ""}</a></li>`).join("")}</ul></section>` : ""}
<p class="hc-note">For learning, not medical advice. Before taking any herb as medicine, talk with a qualified practitioner or your doctor, above all in pregnancy, for children, or alongside other medicines.</p>
</article>`;
}

/* ---------------------------------------------------------------- the walk */

const EVERGREEN = new Set(["rosemary", "lavender", "thyme", "sage", "thuja", "ruta"]);

/** How a plant meets the seasons: glasshouse plants and evergreens never rest. */
export function habitOf(h: Herb): "glass" | "evergreen" | "tree" | "herb" | "fungus" {
  if (h.room === "glasshouse") return "glass";
  if (h.key === "reishi") return "fungus";
  if (EVERGREEN.has(h.key)) return "evergreen";
  return (h.size ?? 1) >= 1.6 ? "tree" : "herb";
}

function herbLink(h: Herb, i: number): string {
  const s = h.size ?? 1;
  const tall = s >= 1.6;
  const plant = plantUse(h.key);
  const clump = tall
    ? `<span class="gw-p gw-p0">${plant}</span>`
    : `<span class="gw-p gw-p1">${plant}</span><span class="gw-p gw-p2">${plant}</span><span class="gw-p gw-p0">${plant}</span>`;
  return `<a class="gw-herb${tall ? " gw-herb--tall" : ""}${h.poison ? " gw-herb--poison" : ""}" href="/garden/herbs/${h.key}" data-herb="${h.key}" data-habit="${habitOf(h)}" data-season="${h.season.months.length < 12 ? h.season.months.join(",") : ""}" style="--s:${s};--d:${(-((i * 0.73) % 3)).toFixed(2)}s" aria-label="${esc(`${h.common}, ${h.latin}`)}"><span class="gw-plant" aria-hidden="true">${clump}</span><span class="gw-stake"><span class="gw-stake-name">${esc(h.common)}</span><span class="gw-stake-latin">${esc(h.latin)}</span><i class="gw-met-dot" aria-hidden="true"></i></span></a>`;
}

const walker = `<svg viewBox="0 0 60 100" aria-hidden="true" focusable="false"><g class="gw-walker-body"><circle cx="46" cy="16" r="16" class="s-glow" fill="url(#gwWalkGlow)"/><path d="M30 36 C22 38 18 60 18 72 L42 72 C42 60 38 38 30 36Z" fill="#1d2a22" stroke="#a8873f" stroke-width="1"/><circle cx="30" cy="28" r="7" fill="#1d2a22" stroke="#a8873f" stroke-width="1"/><path d="M23 27 C24 18 36 18 37 27 C37 23 34 20 30 20 C26 20 23 23 23 27Z" fill="#5e7a5a"/><path d="M36 46 L46 22" stroke="#a8873f" stroke-width="1.6"/><path d="M42 18 h8 v10 h-8Z" fill="#d9b565"/><rect x="43.5" y="20" width="5" height="6" class="s-lit"/></g><g class="gw-legs" stroke="#1d2a22" stroke-width="4" stroke-linecap="round"><path class="gw-leg gw-leg-a" d="M26 72 L24 92"/><path class="gw-leg gw-leg-b" d="M34 72 L36 92"/></g><defs><radialGradient id="gwWalkGlow"><stop offset="0" class="s-lit-stop" stop-opacity=".7"/><stop offset="1" class="s-lit-stop" stop-opacity="0"/></radialGradient></defs></svg>`;

/** Plot positions on the garden plan (top-down), in room order. */
const PLAN: [number, number][] = [[52, 262], [112, 214], [190, 196], [270, 236], [340, 160], [262, 94], [160, 74], [72, 120], [390, 64], [432, 206]];

function planSvg(): string {
  const path = "M20 284 C40 270 46 266 52 262 S90 230 112 214 S170 196 190 196 S250 250 270 236 S330 180 340 160 S290 100 262 94 S180 64 160 74 S60 140 72 120 S310 30 390 64 S440 160 432 206";
  return `<svg viewBox="0 0 470 300" class="gw-plan-map" aria-hidden="true" focusable="false">
<rect x="6" y="6" width="458" height="288" fill="none" stroke="#a8873f" stroke-width="1.2" stroke-dasharray="1 4"/>
<path d="${path}" fill="none" stroke="#cdbfa2" stroke-width="12" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#a99c80" stroke-width="1" stroke-dasharray="2 5"/>
${ROOMS.map((r, i) => { const [x, y] = PLAN[i]; return `<g class="gw-plot" data-plot="${r.key}" transform="translate(${x} ${y})"><circle r="24" fill="#efe6cf" stroke="#5b4a36" stroke-width="1.2"/><circle r="19" fill="none" stroke="#5e7a5a" stroke-width="5" stroke-dasharray="3 3" opacity=".55"/><text y="6" text-anchor="middle" font-family="var(--f-print)" font-style="italic" font-size="17" fill="#5b4a36">${r.numeral}</text></g>`; }).join("")}
<g class="gw-here" data-gw-here transform="translate(${PLAN[0][0]} ${PLAN[0][1]})"><circle r="30" fill="none" stroke="#a8582e" stroke-width="2"/><circle r="30" fill="none" stroke="#a8582e" stroke-width="1" class="gw-here-ring"/></g>
<g transform="translate(430 266)"><path d="M0 -16 L4 -4 L0 -6 L-4 -4Z" fill="#5b4a36"/><text y="10" text-anchor="middle" font-family="var(--f-typed)" font-size="9" fill="#5b4a36">N</text></g>
</svg>`;
}

/** The whole walk: bar, stage, sheet, plan and the card templates. */
export function renderWalk(data: WalkData): string {
  const cafeHref = data.cafeHref ?? null;
  const rooms = ROOMS.map((r, ri) => {
    const herbs = herbsIn(r.key);
    const bed = herbs.map((h) => herbLink(h, HERBS.indexOf(h))).join("");
    const plotted = r.key === "plot" ? plotParts(data.plot) : null;
    const extra = plotted ? plotted.words : r.key === "gate"
        ? `<p class="gw-plaque-more">${HERBS.length} plants grow along this path. Tap any of them to learn its name, how it is taken, what to watch for, and where it is taught.</p><p class="gw-season" data-gw-season hidden></p>`
        : r.key === "locked"
          ? `<p class="gw-plaque-more">Every plant here is poisonous. They are grown to be recognised, and so that homeopathy students can meet the sources of their remedies.</p>`
          : "";
    const terrace =
      r.key === "cafe"
        ? `<div class="gw-terrace"><div class="gw-terrace-card"><p class="typed">The end of the path</p><h3>Your basket</h3><p data-gw-basket-line>Nothing gathered yet. Tap any plant, then press Gather.</p><ul class="gw-basket-mini" data-gw-basket-mini></ul><div class="gw-terrace-row">${cafeHref ? `<a class="btn btn--gold" href="${esc(cafeHref)}" data-cafe>Go into the Café</a>` : `<a class="btn btn--gold" href="/garden/herbarium">Read the whole herbarium</a>`}<button type="button" class="btn btn--ghost" data-gw-go="gate">Walk back to the gate</button></div></div></div>`
        : "";
    return `<section class="gw-room gw-room--${r.key}" id="gw-${r.key}" data-room="${r.key}" data-name="${esc(r.name)}" data-numeral="${r.numeral}" style="--n:${plotted ? plotted.n : Math.max(herbs.length, 2)}" aria-labelledby="gw-h-${r.key}">
<div class="gw-landmark scene" data-gw-par>${landmarkSvg(r.landmark, `${r.name}: ${r.line}`)}</div>
<div class="gw-soil" aria-hidden="true"></div>
<header class="gw-plaque"><span class="gw-plaque-num">${r.numeral}</span><h2 id="gw-h-${r.key}">${esc(r.name)}</h2><p>${esc(r.line)}</p>${extra}</header>
${plotted ? plotted.bed : `<div class="gw-bed">${bed}</div>`}${r.key === "locked" ? `<div class="gw-railing">${railingSvg()}</div>` : ""}${terrace}
${ri > 0 ? `<div class="gw-yew" aria-hidden="true"></div>` : ""}${ri < ROOMS.length - 1 ? `<div class="gw-yew gw-yew--r" aria-hidden="true"></div>` : ""}<div class="gw-lamp gw-lamp--a" aria-hidden="true"></div>${ri % 2 ? "" : `<div class="gw-lamp gw-lamp--b" aria-hidden="true"></div>`}
</section>`;
  }).join("");

  const cards = HERBS.map((h) => `<template data-gw-card="${h.key}">${renderHerbCard(h, data.lessons[h.key] ?? [], data.cafe?.[h.key] ?? [], { id: "gw-sheet-title", sprite: true })}</template>`).join("");
  const sprite = `<svg class="gw-sprite" width="0" height="0" aria-hidden="true" focusable="false">${HERBS.map((h) => plantSymbol(h.key, h.art)).join("")}</svg>`;

  return `<div class="gw" data-gw${data.preview ? " data-preview" : ""}>
${sprite}
<div class="gw-bar">
<div class="gw-title"><div class="typed eyebrow">The physic garden</div><h1>Walk the garden</h1></div>
<div class="gw-tools"><span class="typed gw-count" data-gw-met-count>${HERBS.length} plants</span><button type="button" class="gw-tool" data-gw-basket-open aria-label="Your basket">Basket <b data-gw-basket-count>0</b></button><button type="button" class="gw-tool gw-tool--season" data-gw-season-btn aria-label="Season. Press to change.">Season <b>This month</b></button><button type="button" class="gw-tool" data-gw-walks-open>Guided walks</button><button type="button" class="gw-tool gw-tool--sound" data-gw-sound aria-pressed="false" aria-label="Garden sound">Sound <b>off</b></button><button type="button" class="gw-tool" data-gw-plan-open>Garden plan</button><a class="gw-tool gw-tool--plain" href="/garden/herbarium">Herb list</a><a class="gw-tool gw-tool--plain" href="/garden/grounds">Grounds map</a></div>
</div>
<a class="skip gw-skip" href="/garden/herbarium">Skip the walk: read every herb as a list</a>
<div class="gw-stage">
<div class="gw-sky" aria-hidden="true"><div class="gw-stars"></div><div class="gw-sun"></div><div class="gw-moon"></div><div class="gw-clouds"></div><div class="gw-hills gw-hills--3"></div><div class="gw-hills gw-hills--2"></div><div class="gw-mist"></div></div>
<div class="gw-track" data-gw-track tabindex="0" aria-label="The garden path. Swipe, scroll or use the arrow keys to walk; open any plant to meet it.">${rooms}</div>
<div class="gw-weather" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<i style="--i:${i};--x:${(i * 37 + 11) % 100}%;--dl:${(-((i * 1.37) % 9)).toFixed(2)}s;--dr:${7 + ((i * 3) % 6)}s"></i>`).join("")}</div>
<div class="gw-flies" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--i:${i};--t:${(i * 37) % 80}%"></i>`).join("")}</div>
<div class="gw-walker" data-gw-walker aria-hidden="true">${walker}</div>
<div class="gw-roomtag" aria-live="polite"><span data-gw-room-num>I</span><span data-gw-room-name>${esc(ROOMS[0].name)}</span></div>
<div class="gw-hud"><button type="button" class="gw-step gw-step--prev" data-gw-step="-1"><span aria-hidden="true">←</span><span class="gw-step-name" data-gw-prev-name>Back</span></button><button type="button" class="gw-step gw-step--next" data-gw-step="1"><span class="gw-step-name" data-gw-next-name>${esc(ROOMS[1].name)}</span><span aria-hidden="true">→</span></button></div>
<div class="gw-guide" data-gw-guide hidden role="region" aria-live="polite" aria-label="Guided walk"><div class="gw-guide-top"><span class="typed" data-gw-guide-head></span><button type="button" class="gw-icon gw-x" data-gw-tour-end aria-label="End the walk">×</button></div><div class="gw-guide-body" data-gw-guide-body></div><div class="gw-guide-row" data-gw-guide-row><button type="button" class="gw-gbtn" data-gw-tour-step="-1">‹ Back</button><button type="button" class="btn btn--gold btn--small" data-gw-tour-meet>Meet it</button><button type="button" class="gw-gbtn" data-gw-tour-step="1">Next stop ›</button></div></div>
<p class="gw-hint" data-gw-hint hidden><span data-touch>Swipe to walk · tap a plant to meet it</span><span data-fine>Scroll, drag or use ← → to walk · click a plant to meet it</span></p>
</div>
<div class="gw-sheet" data-gw-sheet hidden>
<div class="gw-scrim" data-gw-close></div>
<div class="gw-panel" role="dialog" aria-modal="true" aria-labelledby="gw-sheet-title" tabindex="-1" data-gw-panel>
<div class="gw-grip" data-gw-grip aria-hidden="true"><span></span></div>
<div class="gw-panel-bar"><button type="button" class="gw-icon" data-gw-herb-step="-1" aria-label="Previous plant">‹</button><span class="typed" data-gw-panel-where></span><button type="button" class="gw-icon" data-gw-herb-step="1" aria-label="Next plant">›</button><button type="button" class="gw-icon gw-x" data-gw-close aria-label="Close">×</button></div>
<div class="gw-panel-body" data-gw-panel-body></div>
<div class="gw-panel-foot" data-gw-panel-foot><button type="button" class="btn btn--gold" data-gw-gather aria-pressed="false">Gather into my basket</button><a class="btn btn--ghost" data-gw-page href="/garden/herbarium">Its own page</a></div>
</div>
</div>
<div class="gw-planbox" data-gw-planbox hidden role="dialog" aria-modal="true" aria-labelledby="gw-plan-h">
<div class="gw-scrim" data-gw-plan-close></div>
<div class="gw-plan">
<div class="gw-plan-head"><div><p class="typed">Drawn for visitors</p><h2 id="gw-plan-h">The garden plan</h2></div><button type="button" class="gw-icon gw-x" data-gw-plan-close aria-label="Close the plan">×</button></div>
${planSvg()}
<ol class="gw-plan-list">${ROOMS.map((r) => `<li><button type="button" data-gw-go="${r.key}"><span class="n">${r.numeral}</span><span class="nm">${esc(r.name)}</span><span class="ct" data-gw-room-met="${r.key}">${herbsIn(r.key).length ? `${herbsIn(r.key).length} plants` : "the Café"}</span></button></li>`).join("")}</ol>
</div>
</div>
<div class="gw-planbox gw-walksbox" data-gw-walksbox hidden role="dialog" aria-modal="true" aria-labelledby="gw-walks-h">
<div class="gw-scrim" data-gw-walks-close></div>
<div class="gw-plan">
<div class="gw-plan-head"><div><p class="typed">Led by the garden</p><h2 id="gw-walks-h">Guided walks</h2></div><button type="button" class="gw-icon gw-x" data-gw-walks-close aria-label="Close">×</button></div>
<p class="gw-walks-lead">Pick a theme and the path takes you from plant to plant, with a line at each stop on why it is there.</p>
<ul class="gw-walks">${WALKS.map((w) => `<li><button type="button" data-gw-tour="${w.key}"><span class="nm">${esc(w.name)}</span><span class="ln">${esc(w.line)}</span><span class="ct">${w.stops.length} stops${w.end ? ` · ends at ${esc(w.end.name)}` : ""}<span class="gw-walked" data-gw-walked="${w.key}" hidden> · walked</span></span></button></li>`).join("")}</ul>
</div>
</div>
<script type="application/json" data-gw-tours>${JSON.stringify(WALKS).replace(/</g, "\\u003c")}</script>
<div class="gw-toast" data-gw-toast role="status" hidden></div>
${cards}
</div>`;
}

/** Plan coordinates, exported for the client's "you are here" marker. */
export const PLAN_POINTS = Object.fromEntries(ROOMS.map((r, i) => [r.key, PLAN[i]]));
