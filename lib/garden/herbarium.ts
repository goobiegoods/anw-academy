/**
 * The herbarium: every plant of the garden as a plain list, for anyone who
 * would rather read than walk. Filters are radio buttons and CSS :has(), so
 * the page needs no JavaScript at all.
 */
import { ROOMS, herbsIn, HERBS } from "./herbs";
import { plantSvg } from "./forms";
import { esc } from "./walk";
import type { HerbLesson } from "./lessons";

export function renderHerbarium(lessons: Record<string, HerbLesson[]>, month: number): string {
  const taught = HERBS.filter((h) => (lessons[h.key] ?? []).length).length;
  const filters = [
    ["all", "Every plant", true],
    ["lessons", `In a lesson (${taught})`, false],
    ["season", "In season now", false],
    ["gentle", "Leave out the poisons", false],
  ] as const;
  const rooms = ROOMS.filter((r) => herbsIn(r.key).length).map((r) => `<section class="hb-room hb-room--${r.key}" aria-labelledby="hb-${r.key}">
<h2 id="hb-${r.key}"><span>${r.numeral}</span>${esc(r.name)}</h2><p>${esc(r.line)}</p>
<ul class="hb-grid">${herbsIn(r.key).map((h) => {
    const ls = lessons[h.key] ?? [];
    const season = h.season.months.length < 12 && h.season.months.includes(month);
    return `<li class="hb-item${season ? " is-season" : ""}"${ls.length ? " data-lessons" : ""}${h.poison ? " data-poison" : ""}><a href="/garden/herbs/${h.key}">${plantSvg(h.art)}<span><span class="hb-name">${esc(h.common)}</span><span class="hb-latin">${esc(h.latin)}</span><span class="hb-line">${esc(h.part)} · ${esc(h.nature)}</span><span class="hb-tags">${h.poison ? `<span class="hb-poison">Poisonous</span>` : ""}${ls.length ? `<span>${ls.length === 1 ? "1 lesson" : `${ls.length} lessons`}</span>` : ""}${season ? `<span>In season</span>` : ""}</span></span></a></li>`;
  }).join("")}</ul></section>`).join("");
  return `<div class="hb">
<header class="hb-head"><div><div class="typed eyebrow">The physic garden</div><h1>The Herbarium</h1><p>All ${HERBS.length} plants of the garden, room by room, for reading rather than walking. Open any of them for its card: how it is taken, what to watch for, and where it is taught.</p></div><a class="link-arrow" href="/garden">Walk the garden instead</a></header>
<fieldset class="hb-filters"><legend class="skip">Show</legend>${filters.map(([k, label, on]) => `<input type="radio" name="hb-f" id="hb-f-${k}"${on ? " checked" : ""}><label for="hb-f-${k}">${esc(label)}</label>`).join("")}</fieldset>
${rooms}
</div>`;
}
