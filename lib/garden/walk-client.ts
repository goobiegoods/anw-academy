/**
 * Makes the server-rendered garden walk (lib/garden/walk.ts) walkable.
 * Plain DOM, no framework, so the same file runs in the app (through
 * components/garden/GardenWalk.tsx) and in a static click-through preview.
 *
 * Walking is the browser's own horizontal scroll (smooth on phones, snaps
 * gently to each plant); everything else only reads the scroll position:
 * the far hills and landmarks drift slower than the path, the walker steps
 * while you move, and the room name follows you. Paused offscreen; still for
 * anyone who prefers reduced motion. What you meet and gather is kept on
 * this device only (localStorage), never sent anywhere.
 */

import { createSound } from "./sound";

const MET_KEY = "anw-garden-met";
const BASKET_KEY = "anw-garden-basket";
const HINT_KEY = "anw-garden-hint";
const SEASON_KEY = "anw-garden-season";
const WALKED_KEY = "anw-garden-walked";

type Off = () => void;

function readSet(key: string): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(key) || "[]") as string[]); } catch { return new Set(); }
}
function writeSet(key: string, s: Set<string>) {
  try { localStorage.setItem(key, JSON.stringify([...s])); } catch { /* private mode: keep in memory */ }
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function attachWalk(root: HTMLElement): Off {
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector(sel) as T | null;
  const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll(sel)) as T[];
  const track = $("[data-gw-track]")!;
  const stage = $(".gw-stage")!;
  if (!track || !stage) return () => {};
  const rooms = $$<HTMLElement>(".gw-room");
  const herbs = $$<HTMLAnchorElement>(".gw-herb");
  const walker = $("[data-gw-walker]")!;
  const sheet = $("[data-gw-sheet]")!;
  const panel = $("[data-gw-panel]")!;
  const body = $("[data-gw-panel-body]")!;
  const foot = $("[data-gw-panel-foot]")!;
  const gatherBtn = $<HTMLButtonElement>("[data-gw-gather]")!;
  const pageLink = $<HTMLAnchorElement>("[data-gw-page]")!;
  const where = $("[data-gw-panel-where]")!;
  const planbox = $("[data-gw-planbox]")!;
  const toast = $("[data-gw-toast]")!;
  const walksbox = $("[data-gw-walksbox]")!;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const offs: Off[] = [];
  const on = <K extends keyof HTMLElementEventMap>(el: EventTarget, type: K | string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
    el.addEventListener(type, fn as EventListener, opts);
    offs.push(() => el.removeEventListener(type, fn as EventListener, opts));
  };
  const behavior = (): ScrollBehavior => (reduce.matches ? "auto" : "smooth");
  const sound = createSound();
  const met = readSet(MET_KEY);
  const basket = readSet(BASKET_KEY);
  const herbName = (key: string) => root.querySelector(`.gw-herb[data-herb="${key}"] .gw-stake-name`)?.textContent ?? key;
  const roomOf = (el: Element) => (el.closest(".gw-room") as HTMLElement | null)?.dataset.room ?? "";

  /* ---------------- where am I ---------------- */
  let current = -1;
  let lastX = track.scrollLeft;
  let walkTimer = 0;
  let frame = 0;

  const centreX = () => track.scrollLeft + track.clientWidth / 2;
  function roomIndexAt(x: number): number {
    for (let i = rooms.length - 1; i >= 0; i--) if (rooms[i].offsetLeft <= x) return i;
    return 0;
  }

  function setRoom(i: number) {
    if (i === current) return;
    current = i;
    const r = rooms[i];
    const num = $("[data-gw-room-num]"), name = $("[data-gw-room-name]");
    if (num) num.textContent = r.dataset.numeral ?? "";
    if (name) name.textContent = r.dataset.name ?? "";
    const prev = $("[data-gw-prev-name]"), next = $("[data-gw-next-name]");
    const pb = $<HTMLButtonElement>('[data-gw-step="-1"]'), nb = $<HTMLButtonElement>('[data-gw-step="1"]');
    if (prev) prev.textContent = i > 0 ? rooms[i - 1].dataset.name ?? "" : "The gate";
    if (next) next.textContent = i < rooms.length - 1 ? rooms[i + 1].dataset.name ?? "" : "End of the path";
    if (pb) pb.disabled = i === 0 && track.scrollLeft < 8;
    if (nb) nb.disabled = i === rooms.length - 1;
    const here = $("[data-gw-here]"), plot = $(`[data-plot="${r.dataset.room}"]`);
    if (here && plot) here.setAttribute("transform", plot.getAttribute("transform") ?? "");
    root.dataset.room = r.dataset.room ?? "";
    sound.setPlace(r.dataset.room ?? "", root.dataset.season ?? "summer");
  }

  function paint() {
    frame = 0;
    const x = track.scrollLeft, w = track.clientWidth;
    root.style.setProperty("--sx", String(Math.round(x)));
    const cx = x + w / 2;
    if (!reduce.matches) {
      for (const r of rooms) {
        const mid = r.offsetLeft + r.offsetWidth / 2, d = mid - cx;
        if (Math.abs(d) > w * 1.6 + r.offsetWidth / 2) continue;
        const lm = r.querySelector<HTMLElement>("[data-gw-par]");
        if (lm) lm.style.transform = `translate3d(calc(-50% + ${(d * -0.16).toFixed(1)}px),0,0)`;
      }
    }
    setRoom(roomIndexAt(cx));
    const dx = x - lastX;
    if (Math.abs(dx) > 0.5) {
      walker.dataset.dir = dx > 0 ? "right" : "left";
      root.classList.add("is-walking");
      sound.step();
      window.clearTimeout(walkTimer);
      walkTimer = window.setTimeout(() => root.classList.remove("is-walking"), 160);
      hideHint();
    }
    lastX = x;
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  on(track, "scroll", schedule, { passive: true });
  on(window, "resize", schedule);

  /* Animate only the rooms near the view, and nothing when the stage is offscreen. */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) (e.target as HTMLElement).classList.toggle("is-near", e.isIntersecting);
  }, { root: track, rootMargin: "0px 60% 0px 60%" });
  rooms.forEach((r) => io.observe(r));
  const stageIo = new IntersectionObserver(([e]) => { root.classList.toggle("is-away", !e.isIntersecting); sound.setAway(!e.isIntersecting || document.hidden); });
  stageIo.observe(stage);
  offs.push(() => { io.disconnect(); stageIo.disconnect(); });

  /* ---------------- walking ---------------- */
  function goRoom(i: number) {
    const r = rooms[Math.max(0, Math.min(rooms.length - 1, i))];
    track.scrollTo({ left: r.offsetLeft, behavior: behavior() });
  }
  function stepRoom(dir: number) {
    const i = roomIndexAt(centreX());
    if (dir < 0 && track.scrollLeft - rooms[i].offsetLeft > 40) return goRoom(i);
    goRoom(i + dir);
  }
  function herbCentre(a: HTMLElement) {
    return a.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft + a.offsetWidth / 2;
  }
  function stepHerb(dir: number) {
    const cx = centreX();
    const xs = herbs.map(herbCentre);
    const target = dir > 0 ? xs.find((x) => x > cx + 12) : [...xs].reverse().find((x) => x < cx - 12);
    if (target === undefined) return stepRoom(dir);
    track.scrollTo({ left: target - track.clientWidth / 2, behavior: behavior() });
  }
  function showHerb(key: string, smooth = true) {
    const a = herbs.find((h) => h.dataset.herb === key);
    if (!a) return;
    track.scrollTo({ left: herbCentre(a) - track.clientWidth / 2, behavior: smooth ? behavior() : "auto" });
  }

  $$("[data-gw-step]").forEach((b) => on(b, "click", () => stepRoom(Number(b.dataset.gwStep))));
  $$("[data-gw-go]").forEach((b) => on(b, "click", () => {
    const i = rooms.findIndex((r) => r.dataset.room === b.dataset.gwGo);
    closePlan();
    if (i >= 0) goRoom(i);
  }));

  on(track, "keydown", (e: KeyboardEvent) => {
    if (e.target !== track) return;
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowLeft") { e.preventDefault(); const d = k === "ArrowRight" ? 1 : -1; if (e.shiftKey) stepRoom(d); else stepHerb(d); }
    else if (k === "PageDown" || k === "PageUp") { e.preventDefault(); stepRoom(k === "PageDown" ? 1 : -1); }
    else if (k === "Home") { e.preventDefault(); goRoom(0); }
    else if (k === "End") { e.preventDefault(); goRoom(rooms.length - 1); }
  });
  /* Arrow keys work anywhere on the page while nothing else wants them. */
  on(document, "keydown", (e: KeyboardEvent) => {
    if (!sheet.hidden || !planbox.hidden || !walksbox.hidden) return;
    const t = e.target as HTMLElement;
    if (t === track || t.closest("input, textarea, select, [contenteditable], dialog")) return;
    if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.altKey && !e.metaKey && !e.ctrlKey) {
      const r = stage.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      e.preventDefault(); stepHerb(e.key === "ArrowRight" ? 1 : -1);
    }
  });
  /* A mouse wheel walks the path; at either end it gives the page back. */
  on(track, "wheel", (e: WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.ctrlKey) return;
    const max = track.scrollWidth - track.clientWidth;
    if ((e.deltaY > 0 && track.scrollLeft >= max - 1) || (e.deltaY < 0 && track.scrollLeft <= 0)) return;
    e.preventDefault();
    track.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 32 : 1);
  }, { passive: false });
  /* Drag to walk with a mouse; a drag never opens a plant. */
  let drag: { x: number; left: number; moved: boolean } | null = null;
  on(track, "pointerdown", (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
  });
  on(window, "pointermove", (e: PointerEvent) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; root.classList.add("is-dragging"); }
    if (drag.moved) track.scrollLeft = drag.left - dx;
  });
  on(window, "pointerup", () => {
    if (!drag) return;
    const moved = drag.moved;
    drag = null;
    root.classList.remove("is-dragging");
    if (moved) { const stop = (ev: Event) => { ev.preventDefault(); ev.stopPropagation(); }; track.addEventListener("click", stop, { capture: true, once: true }); window.setTimeout(() => track.removeEventListener("click", stop, { capture: true }), 0); }
  });

  /* ---------------- meeting a plant ---------------- */
  let openKey: string | null = null;
  let returnFocus: HTMLElement | null = null;

  function refreshMet() {
    herbs.forEach((h) => h.classList.toggle("is-met", met.has(h.dataset.herb ?? "")));
    const total = herbs.length;
    const c = $("[data-gw-met-count]");
    if (c) c.textContent = met.size ? `${Math.min(met.size, total)} of ${total} met` : `${total} plants`;
    $$("[data-gw-room-met]").forEach((el) => {
      const key = el.dataset.gwRoomMet;
      const inRoom = herbs.filter((h) => roomOf(h) === key);
      if (!inRoom.length) return;
      const n = inRoom.filter((h) => met.has(h.dataset.herb ?? "")).length;
      el.textContent = n ? `${n} of ${inRoom.length} met` : `${inRoom.length} plants`;
    });
    if (met.size >= total && !root.classList.contains("is-complete")) {
      root.classList.add("is-complete");
    }
  }

  function refreshBasket() {
    const n = basket.size;
    const c = $("[data-gw-basket-count]");
    if (c) c.textContent = String(n);
    herbs.forEach((h) => h.classList.toggle("is-gathered", basket.has(h.dataset.herb ?? "")));
    const line = $("[data-gw-basket-line]"), mini = $("[data-gw-basket-mini]");
    if (line) line.textContent = n ? `You gathered ${n} ${n === 1 ? "plant" : "plants"} on the way.` : "Nothing gathered yet. Tap any plant, then press Gather.";
    if (mini) mini.innerHTML = [...basket].filter((k) => herbs.some((h) => h.dataset.herb === k)).map((k) => `<li><button type="button" data-gw-open="${k}">${herbName(k)}</button></li>`).join("");
    if (openKey) syncGather();
  }

  function syncGather() {
    const has = !!openKey && basket.has(openKey);
    gatherBtn.setAttribute("aria-pressed", String(has));
    gatherBtn.textContent = has ? "In your basket ✓" : "Gather into my basket";
  }

  function openSheet() {
    sheet.hidden = false;
    document.documentElement.classList.add("gw-lock");
    requestAnimationFrame(() => sheet.classList.add("is-open"));
  }

  function openHerb(key: string, from?: HTMLElement | null, scroll = true) {
    const tpl = root.querySelector<HTMLTemplateElement>(`template[data-gw-card="${key}"]`);
    if (!tpl) return;
    if (!openKey && !returnFocus) returnFocus = from ?? (document.activeElement as HTMLElement | null);
    openKey = key;
    sheet.dataset.mode = "herb";
    body.replaceChildren(tpl.content.cloneNode(true));
    const herbEl = herbs.find((h) => h.dataset.herb === key);
    if (herbEl && root.dataset.season === "winter" && herbEl.dataset.habit === "herb" && !herbEl.classList.contains("is-season")) {
      const rest = document.createElement("p");
      rest.className = "hc-rest";
      rest.textContent = "Resting below ground for the winter. It comes back in spring.";
      body.querySelector(".hc-head")?.append(rest);
    }
    body.scrollTop = 0;
    foot.hidden = false;
    const a = herbs.find((h) => h.dataset.herb === key);
    const r = a ? rooms.find((x) => x.contains(a)) : null;
    where.textContent = r ? `${r.dataset.numeral} · ${r.dataset.name}` : "";
    pageLink.href = `/garden/herbs/${key}`;
    herbs.forEach((h) => h.classList.toggle("is-open", h.dataset.herb === key));
    syncGather();
    if (!met.has(key)) { met.add(key); writeSet(MET_KEY, met); refreshMet(); }
    sound.chime();
    openSheet();
    if (a && scroll) showHerb(key);
    try { history.replaceState(null, "", `#${key}`); } catch { /* sandboxed preview */ }
    panel.focus({ preventScroll: true });
  }

  function openBasket() {
    returnFocus = document.activeElement as HTMLElement | null;
    openKey = null;
    sheet.dataset.mode = "basket";
    herbs.forEach((h) => h.classList.remove("is-open"));
    where.textContent = "Your basket";
    foot.hidden = true;
    const keys = [...basket].filter((k) => herbs.some((h) => h.dataset.herb === k));
    const list = keys.map((k) => {
      const art = root.querySelector(`.gw-herb[data-herb="${k}"] .gw-p0`)?.innerHTML ?? "";
      const latin = root.querySelector(`.gw-herb[data-herb="${k}"] .gw-stake-latin`)?.textContent ?? "";
      return `<li><button type="button" data-gw-open="${k}"><span class="gw-bk-art" aria-hidden="true">${art}</span><span><span class="gw-bk-name">${herbName(k)}</span><span class="gw-bk-latin">${latin}</span></span></button><button type="button" class="gw-icon" data-gw-unpick="${k}" aria-label="Put ${herbName(k)} back">×</button></li>`;
    }).join("");
    body.innerHTML = `<div class="gw-bk"><h2 id="gw-sheet-title">Your basket</h2><p class="gw-bk-lead">${keys.length ? `${keys.length} ${keys.length === 1 ? "plant" : "plants"} gathered, kept on this device. You have met ${met.size} of ${herbs.length}.` : "Empty for now. Open any plant on the path and press Gather to keep it here."}</p>${keys.length ? `<ul class="gw-bk-list">${list}</ul>` : ""}</div>`;
    openSheet();
    panel.focus({ preventScroll: true });
  }

  function closeSheet() {
    if (sheet.hidden) return;
    sheet.classList.remove("is-open");
    document.documentElement.classList.remove("gw-lock");
    herbs.forEach((h) => h.classList.remove("is-open"));
    const done = () => { sheet.hidden = true; panel.style.transform = ""; };
    if (reduce.matches) done(); else window.setTimeout(done, 260);
    openKey = null;
    try { history.replaceState(null, "", location.pathname + location.search); } catch { /* sandboxed preview */ }
    returnFocus?.focus?.({ preventScroll: true });
    returnFocus = null;
  }

  function stepOpenHerb(dir: number) {
    if (!openKey) return;
    const i = herbs.findIndex((h) => h.dataset.herb === openKey);
    const next = herbs[(i + dir + herbs.length) % herbs.length];
    openHerb(next.dataset.herb!);
  }

  herbs.forEach((a) => on(a, "click", (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
    e.preventDefault();
    openHerb(a.dataset.herb!, a);
  }));
  on(root, "click", (e: MouseEvent) => {
    const t = e.target as HTMLElement;
    const opener = t.closest<HTMLElement>("[data-gw-open]");
    if (opener) { e.preventDefault(); openHerb(opener.dataset.gwOpen!, opener, !opener.closest(".gw-plotbed")); return; }
    const unpick = t.closest<HTMLElement>("[data-gw-unpick]");
    if (unpick) { basket.delete(unpick.dataset.gwUnpick!); writeSet(BASKET_KEY, basket); refreshBasket(); openBasket(); return; }
    if (root.hasAttribute("data-preview")) {
      const out = t.closest<HTMLAnchorElement>("a[data-lesson], a[data-cafe], a.gw-tool--plain, a[data-gw-page], .gw-terrace a, .gw-skip");
      if (out) { e.preventDefault(); say(out.matches("[data-lesson]") ? "In the Academy this opens the lesson itself (students sign in first)." : "In the Academy this opens that page."); }
    }
  });
  $$("[data-gw-close]").forEach((b) => on(b, "click", closeSheet));
  $$("[data-gw-herb-step]").forEach((b) => on(b, "click", () => stepOpenHerb(Number(b.dataset.gwHerbStep))));
  on(gatherBtn, "click", () => {
    if (!openKey) return;
    if (basket.has(openKey)) basket.delete(openKey); else { basket.add(openKey); say(`${herbName(openKey)} is in your basket.`); }
    writeSet(BASKET_KEY, basket);
    refreshBasket();
  });
  $$("[data-gw-basket-open]").forEach((b) => on(b, "click", openBasket));
  on(document, "keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape") { if (!walksbox.hidden) closeWalks(); else if (!planbox.hidden) closePlan(); else closeSheet(); return; }
    if (!sheet.hidden && sheet.dataset.mode === "herb" && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !(e.target as HTMLElement).closest("input, textarea")) {
      e.preventDefault(); stepOpenHerb(e.key === "ArrowRight" ? 1 : -1);
    }
    if (e.key === "Tab" && !sheet.hidden) trap(e, panel);
    else if (e.key === "Tab" && !planbox.hidden) trap(e, planbox.querySelector(".gw-plan") as HTMLElement);
    else if (e.key === "Tab" && !walksbox.hidden) trap(e, walksbox.querySelector(".gw-plan") as HTMLElement);
  });

  function trap(e: KeyboardEvent, box: HTMLElement) {
    const f = Array.from(box.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])")).filter((el) => !el.closest("[hidden]"));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === box)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* Pull the sheet down to close it (phones). */
  const grip = $("[data-gw-grip]");
  let pull: { y: number; dy: number } | null = null;
  const startPull = (e: PointerEvent) => { if (e.pointerType === "mouse") return; pull = { y: e.clientY, dy: 0 }; panel.style.transition = "none"; };
  if (grip) on(grip, "pointerdown", startPull);
  on(panel, "pointerdown", (e: PointerEvent) => { if (body.scrollTop <= 0 && (e.target as HTMLElement).closest(".gw-panel-bar")) startPull(e); });
  on(window, "pointermove", (e: PointerEvent) => {
    if (!pull) return;
    pull.dy = Math.max(0, e.clientY - pull.y);
    panel.style.transform = `translateY(${pull.dy}px)`;
  });
  const endPull = () => {
    if (!pull) return;
    const dy = pull.dy;
    pull = null;
    panel.style.transition = "";
    if (dy > 90) closeSheet(); else panel.style.transform = "";
  };
  on(window, "pointerup", endPull);
  on(window, "pointercancel", endPull);

  /* ---------------- the plan ---------------- */
  function openPlan() {
    returnFocus = document.activeElement as HTMLElement | null;
    planbox.hidden = false;
    requestAnimationFrame(() => planbox.classList.add("is-open"));
    (planbox.querySelector(`[data-gw-go="${rooms[current]?.dataset.room}"]`) as HTMLElement | null)?.focus();
  }
  function closePlan() {
    if (planbox.hidden) return;
    planbox.classList.remove("is-open");
    planbox.hidden = true;
    returnFocus?.focus?.({ preventScroll: true });
    returnFocus = null;
  }
  $$("[data-gw-plan-open]").forEach((b) => on(b, "click", openPlan));
  $$("[data-gw-plan-close]").forEach((b) => on(b, "click", closePlan));

  /* ---------------- guided walks ---------------- */
  type Tour = { key: string; name: string; line: string; stops: { herb: string; note: string }[]; end?: { name: string; href: string; cafe?: boolean } };
  let tours: Tour[] = [];
  try { tours = JSON.parse($("[data-gw-tours]")?.textContent || "[]") as Tour[]; } catch { tours = []; }
  const walked = readSet(WALKED_KEY);
  const guide = $("[data-gw-guide]"), gHead = $("[data-gw-guide-head]"), gBody = $("[data-gw-guide-body]"), gRow = $("[data-gw-guide-row]");
  let tour: { t: Tour; i: number } | null = null;
  const escText = (x: string) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  function refreshWalked() { $$("[data-gw-walked]").forEach((el) => { el.hidden = !walked.has(el.dataset.gwWalked ?? ""); }); }
  function openWalks() {
    returnFocus = document.activeElement as HTMLElement | null;
    walksbox.hidden = false;
    (walksbox.querySelector("[data-gw-tour]") as HTMLElement | null)?.focus();
  }
  function closeWalks() {
    if (walksbox.hidden) return;
    walksbox.hidden = true;
    returnFocus?.focus?.({ preventScroll: true });
    returnFocus = null;
  }
  function markTour() {
    herbs.forEach((h) => { h.classList.remove("is-tour", "is-tour-stop"); h.removeAttribute("data-stop"); });
    if (!tour) return;
    tour.t.stops.forEach((st, n) => { const h = herbs.find((x) => x.dataset.herb === st.herb); if (h) { h.classList.add("is-tour-stop"); h.dataset.stop = String(n + 1); } });
    const cur = tour.t.stops[tour.i];
    if (cur) herbs.find((x) => x.dataset.herb === cur.herb)?.classList.add("is-tour");
  }
  function drawGuide() {
    if (!tour || !guide || !gHead || !gBody || !gRow) return;
    const { t, i } = tour;
    guide.hidden = false;
    root.dataset.tour = t.key;
    if (i >= t.stops.length) {
      gHead.textContent = `${t.name} · the end`;
      gBody.innerHTML = `<p class="gw-guide-name">You walked all ${t.stops.length} stops.</p>${t.end ? `<p class="gw-guide-note">${t.end.cafe ? "Finish where the garden meets the cup:" : "Read on:"} <a href="${escText(t.end.href)}" ${t.end.cafe ? "data-cafe" : "data-lesson"}>${escText(t.end.name)}</a>.</p>` : ""}`;
      gRow.innerHTML = `<button type="button" class="gw-gbtn" data-gw-tour-step="-1">‹ Back</button><button type="button" class="btn btn--gold btn--small" data-gw-walks-open>Another walk</button><button type="button" class="gw-gbtn" data-gw-tour-end>Done</button>`;
      if (!walked.has(t.key)) { walked.add(t.key); writeSet(WALKED_KEY, walked); refreshWalked(); }
      markTour();
      return;
    }
    const st = t.stops[i];
    gHead.textContent = `${t.name} · stop ${i + 1} of ${t.stops.length}`;
    gBody.innerHTML = `<p class="gw-guide-name">${escText(herbName(st.herb))}</p><p class="gw-guide-note">${escText(st.note)}</p>`;
    gRow.innerHTML = `<button type="button" class="gw-gbtn" data-gw-tour-step="-1"${i === 0 ? " disabled" : ""}>‹ Back</button><button type="button" class="btn btn--gold btn--small" data-gw-tour-meet>Meet it</button><button type="button" class="gw-gbtn" data-gw-tour-step="1">${i === t.stops.length - 1 ? "Finish ›" : "Next stop ›"}</button>`;
    markTour();
    showHerb(st.herb);
  }
  function startTour(key: string) {
    const t = tours.find((x) => x.key === key);
    if (!t) return;
    closeWalks();
    closeSheet();
    tour = { t, i: 0 };
    drawGuide();
  }
  function endTour() {
    tour = null;
    if (guide) guide.hidden = true;
    root.removeAttribute("data-tour");
    markTour();
  }
  on(root, "click", (e: MouseEvent) => {
    const t = e.target as HTMLElement;
    const pick = t.closest<HTMLElement>("[data-gw-tour]");
    if (pick) { startTour(pick.dataset.gwTour!); return; }
    if (t.closest("[data-gw-walks-open]")) { openWalks(); return; }
    if (t.closest("[data-gw-walks-close]")) { closeWalks(); return; }
    if (t.closest("[data-gw-tour-end]")) { endTour(); return; }
    const step = t.closest<HTMLElement>("[data-gw-tour-step]");
    if (step && tour) { tour.i = Math.max(0, Math.min(tour.t.stops.length, tour.i + Number(step.dataset.gwTourStep))); drawGuide(); return; }
    if (t.closest("[data-gw-tour-meet]") && tour) { const st = tour.t.stops[tour.i]; if (st) openHerb(st.herb); }
  });
  refreshWalked();

  /* ---------------- sound (off until switched on) ---------------- */
  const soundBtn = $<HTMLButtonElement>("[data-gw-sound]");
  if (soundBtn) on(soundBtn, "click", async () => {
    if (sound.isOn()) { sound.stop(); soundBtn.setAttribute("aria-pressed", "false"); soundBtn.querySelector("b")!.textContent = "off"; return; }
    const ok = await sound.start();
    soundBtn.setAttribute("aria-pressed", String(ok));
    soundBtn.querySelector("b")!.textContent = ok ? "on" : "off";
    if (!ok) say("This browser can't play the garden's sound.");
  });
  on(document, "visibilitychange", () => sound.setAway(document.hidden || root.classList.contains("is-away")));

  /* ---------------- small things ---------------- */
  let toastTimer = 0;
  function say(text: string) {
    toast.textContent = text;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2600);
  }

  const hint = $("[data-gw-hint]");
  function hideHint() {
    if (!hint || hint.hidden) return;
    hint.hidden = true;
    try { localStorage.setItem(HINT_KEY, "1"); } catch { /* ignore */ }
  }
  let seen = false;
  try { seen = localStorage.getItem(HINT_KEY) === "1"; } catch { /* ignore */ }
  if (hint && !seen) {
    hint.dataset.input = fine.matches ? "fine" : "touch";
    hint.hidden = false;
    const t = window.setTimeout(hideHint, 7000);
    offs.push(() => window.clearTimeout(t));
  }

  /* Seasons: the visitor's own month by default, or a season they pick. */
  const month = new Date().getMonth() + 1;
  const SEASON_MONTHS: Record<string, number[]> = { spring: [3, 4, 5], summer: [6, 7, 8], autumn: [9, 10, 11], winter: [12, 1, 2] };
  const SEASON_NAMES = ["spring", "summer", "autumn", "winter"];
  const seasonOf = (m: number) => SEASON_NAMES.find((k) => SEASON_MONTHS[k].includes(m)) ?? "winter";
  let seasonPick = "auto";
  try { seasonPick = localStorage.getItem(SEASON_KEY) || "auto"; } catch { /* ignore */ }
  if (seasonPick !== "auto" && !SEASON_MONTHS[seasonPick]) seasonPick = "auto";
  const seasonBtn = $<HTMLButtonElement>("[data-gw-season-btn]");
  function applySeason() {
    const season = seasonPick === "auto" ? seasonOf(month) : seasonPick;
    const months = seasonPick === "auto" ? [month] : SEASON_MONTHS[season];
    root.dataset.season = season;
    sound.setPlace(root.dataset.room ?? "gate", season);
    const seasonal = herbs.filter((h) => (h.dataset.season ?? "").split(",").map(Number).some((m) => months.includes(m)));
    herbs.forEach((h) => h.classList.toggle("is-season", seasonal.includes(h)));
    const label = season[0].toUpperCase() + season.slice(1);
    if (seasonBtn) { seasonBtn.querySelector("b")!.textContent = label; seasonBtn.setAttribute("aria-label", `Season: ${label}${seasonPick === "auto" ? ", this month" : ""}. Press to change.`); seasonBtn.dataset.auto = String(seasonPick === "auto"); }
    const note = $("[data-gw-season]");
    if (note) {
      const names = seasonal.slice(0, 6).map((h) => h.querySelector(".gw-stake-name")?.textContent ?? "");
      const more = seasonal.length - names.length;
      const list = more > 0 ? `${names.join(", ")} and ${more} more` : names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
      const when = seasonPick === "auto" ? `This ${MONTHS[month - 1]}` : `In ${season}`;
      note.innerHTML = seasonal.length ? `<b>${when}:</b> ${list} ${seasonal.length === 1 ? "is" : "are"} in season. Their labels carry a small gold light.` : "";
      note.hidden = !seasonal.length;
    }
  }
  if (seasonBtn) on(seasonBtn, "click", () => {
    const order = ["auto", ...SEASON_NAMES];
    seasonPick = order[(order.indexOf(seasonPick) + 1) % order.length];
    try { localStorage.setItem(SEASON_KEY, seasonPick); } catch { /* ignore */ }
    applySeason();
    say(seasonPick === "auto" ? `Back to this month: ${root.dataset.season}.` : `The garden in ${seasonPick}.`);
  });
  applySeason();

  refreshMet();
  refreshBasket();
  paint();

  /* Arriving at /garden#chamomile walks you to it and opens its card. */
  const want = decodeURIComponent(location.hash.replace(/^#(herb-)?/, ""));
  if (want && herbs.some((h) => h.dataset.herb === want)) {
    requestAnimationFrame(() => { showHerb(want, false); openHerb(want); });
  } else if (want && rooms.some((r) => r.dataset.room === want || r.id === want)) {
    requestAnimationFrame(() => goRoom(rooms.findIndex((r) => r.dataset.room === want || r.id === want)));
  }

  return () => {
    offs.forEach((f) => f());
    if (frame) cancelAnimationFrame(frame);
    window.clearTimeout(walkTimer);
    window.clearTimeout(toastTimer);
    document.documentElement.classList.remove("gw-lock");
    sound.dispose();
  };
}
