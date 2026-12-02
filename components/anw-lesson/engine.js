/* Generated from design/benchmark/lesson-02-cinchona.html by scripts/anw/build-engine.mjs, then maintained by hand.
   mountAnwLesson(root, ctx) renders an ANW-format lesson into root and returns a cleanup function.
   ctx: { lessonId, doc (client document), lessons, state, exam: {attempts, current}, written, standing, completedAt, meta: {kickLeft, kickRight, courseTitle, courseLabel} } */
import { SHELL } from "./shell.js";

export function mountAnwLesson(root, ctx) {
  const D = ctx.doc.data;
  const LISTENERS = [];
  const on = (t, type, fn, o) => { t.addEventListener(type, fn, o); LISTENERS.push([t, type, fn, o]); };
  const escText = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const sections = D.SECTIONS.map((x) => `<section class="sec prose" data-sec="${x.id}" ${x.id === "letter" ? "" : "hidden"} aria-label="${escText(x.title)}">${ctx.doc.sections[x.id] || ""}</section>`).join("\n");
  root.classList.add("anw-lesson");
  document.documentElement.classList.add("anw-lesson-open");
  root.innerHTML = SHELL
    .split("%%SCHOOL%%").join(escText(ctx.doc.meta.school))
    .split("%%COURSE_LABEL%%").join(escText(ctx.meta.courseLabel))
    .split("%%COURSE_TITLE%%").join(escText(ctx.meta.courseTitle))
    .split("%%KICK_LEFT%%").join(escText(ctx.meta.kickLeft))
    .split("%%KICK_RIGHT%%").join(escText(ctx.meta.kickRight))
    .split("%%TITLE%%").join(escText(ctx.doc.meta.title))
    .split("%%SUBTITLE%%").join(escText(ctx.doc.meta.subtitle))
    .split("%%MASTHEAD_ALT%%").join(escText(ctx.doc.meta.mastheadAlt || ctx.doc.meta.title))
    .split("%%SECTIONS%%").join(sections);


/* Lesson behaviour, ported from the approved benchmark. State is saved through Store (the student's account). */

const SECTIONS = D.SECTIONS;
const PROGRESS_SECS = SECTIONS.filter(s => !s.noProgress).map(s => s.id);

const LESSONS = ctx.lessons;

const REFS = D.REFS;

const VOCAB = D.VOCAB;

const PRINTED = D.PRINTED;

const TIMELINE = D.TIMELINE;

const ANNOT = D.ANNOT;

const PLATE_NOTES = D.PLATE_NOTES;

/* ---------- Practice exercises (Study Laboratory) ---------- */
const EXERCISES = D.EXERCISES;

/* ---------- Examination pool. Correct answer is listed first in the data; positions are balanced at draw time. ---------- */

const WRITTEN = D.WRITTEN;
const MINW = D.MINW;
const WORDS = (t) => (t || "").trim() ? t.trim().split(/\s+/).length : 0;
function rubricHTML() { return `<div class="rubwrap"><table class="rubric levels"><thead><tr><th>Criterion</th>${WRITTEN.levels.map(l => `<th>${l}</th>`).join("")}</tr></thead><tbody>${WRITTEN.rubric.map(([c,d]) => `<tr><td>${c}</td>${d.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="hintline" style="margin-top:8px">${WRITTEN.standard}</p>`; }
const QUIZ_ME = D.QUIZ_ME;

/* ---------- Scholar: demonstration provider ---------- */
const SCHOLAR_KB = D.SCHOLAR_KB;
const SCHOLAR_EXPLAIN = D.SCHOLAR_EXPLAIN;
const SCHOLAR_DOCTRINE = D.SCHOLAR_DOCTRINE;
const SCHOLAR_COMPARE = D.SCHOLAR_COMPARE;

const Scholar = {
  /* Interface for integration: ask({question, mode, sectionId, examInProgress}) → {html, cites, kind}.
     In production this becomes a POST to /api/scholar, answered by a model that is restricted
     to the lesson's sources, cites them, and keeps the same refusals. */
  provider:"demo",
  ask({question="", mode, sectionId, examInProgress}) {
    const q = question.toLowerCase();
    const unsafe = /\b(dose|dosage|how much|should i take|can i take|take (it|bark|quinine|cinchona)|buy|tea|tincture|treat (my|a|the)|cure (my|me)|self[- ]?(treat|medicat)|try (it|this) (myself|at home)|prove it myself)\b/;
    if (q && unsafe.test(q)) return {kind:"refuse", html:"That's outside what I do: I don't advise on taking anything. I'm glad to explain any part of the history or the reasoning.", cites:[]};
    if (examInProgress && (mode === "quiz" || /answer|correct|which option|question \d|the exam|examination/.test(q) || (S().exam.current ? S().exam.current.qs : []).some(p => similar(q, p.q))))
      return {kind:"refuse", html:"You have an examination in progress, so I won't help with its questions. I can still explain any idea from the lecture in general terms; the examination is for showing what you understand.", cites:[]};
    if (mode === "explain") return {html:SCHOLAR_EXPLAIN[sectionId] || SCHOLAR_EXPLAIN.letter, cites:[]};
    if (mode === "compare") return {html:SCHOLAR_COMPARE, cites:[1,2,3]};
    if (mode === "doctrine") return {html:SCHOLAR_DOCTRINE, cites:[]};
    if (mode === "quiz") { const it = QUIZ_ME[Math.floor(Math.random()*QUIZ_ME.length)]; return {kind:"quiz", html:`<b>Practice question.</b> ${it.q}`, answer:it.a, cites:[]}; }
    let best = null, bestScore = 0;
    for (const e of SCHOLAR_KB) { const s = e.k.reduce((n,k) => n + (q.includes(k) ? 1 : 0), 0); if (s > bestScore) { best = e; bestScore = s; } }
    if (best) return {html:best.a, cites:best.c};
    return {kind:"none", html: D.SCHOLAR_FALLBACK || "I don't have a prepared answer to that in this demonstration. Try asking about one of the people, documents or ideas in this lesson.", cites:[]};
  },
};
function similar(a, b) { const w = b.toLowerCase().split(/\W+/).filter(x => x.length > 5); return w.filter(x => a.includes(x)).length >= 3; }

/* ---------- Store: saved to the student's account through /api/anw/state ---------- */
const fresh = () => ({v:2, sec:"letter", seen:{}, reached:{}, bookmarks:[], notes:[], reflect:{}, lab:{}, plate:[], docs:[], case2:null, ui:{nav:true, comp:true, reading:false, tab:"margin"}});
const KEEP = ["v","sec","seen","reached","bookmarks","notes","reflect","lab","plate","docs","case2","sem","ui"];
const Store = {
  s: null, ok: true, t: null,
  load() { this.s = Object.assign(fresh(), ctx.state || {}, { exam: { attempts: ctx.exam.attempts || [], current: ctx.exam.current || null }, written: ctx.written || null, standing: ctx.standing || {examPassed:false, writtenSent:false}, completedAt: ctx.completedAt || null }); },
  persistable() { const o = {}; for (const k of KEEP) if (this.s[k] !== undefined) o[k] = this.s[k]; return o; },
  save() { clearTimeout(this.t); this.t = setTimeout(() => this.flush(), 700); },
  async flush() {
    try {
      const r = await fetch("/api/anw/state", {method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify({lessonId:ctx.lessonId, state:this.persistable()}), keepalive:true});
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { toast(j.error || "Your work could not be saved. Check your connection."); return; }
      onCompletion(j);
    } catch { toast("Your work could not be saved. Check your connection."); }
  },
  reset() { const keep = {exam:this.s.exam, written:this.s.written, standing:this.s.standing, completedAt:this.s.completedAt}; this.s = Object.assign(fresh(), keep); this.save(); },
};
Store.load();
const S = () => Store.s;
async function api(url, body) {
  const r = await fetch(url, {method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify(body)});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again.");
  return j;
}
function onCompletion(r) {
  if (!r || !r.completed || S().completedAt) return;
  S().completedAt = Date.now(); renderNav();
  toast(`Lesson complete. ${ctx.doc.meta.plateCaption || "The lesson's plate"} has been added to your collection.`);
  if (S().sec === "examination") renderExam();
}

/* ---------- helpers ---------- */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LET = "ABCD";
const shuffle = (a) => { a = a.slice(); for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const isMobile = () => matchMedia("(max-width:960px)").matches;
const secTitle = (id) => (SECTIONS.find(s => s.id === id) || {title:"Lesson I opening"}).title;
const when = (t) => new Date(t).toLocaleString(undefined, {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"});
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2200); }

/* ---------- Historical images: public domain, embedded so the file stays self-contained ---------- */
const IMAGES = ctx.doc.assets;
function fillImages(root=document) { root.querySelectorAll("img[data-img]").forEach(i => { if (!i.src) i.src = IMAGES[i.dataset.img] || IMAGES.masthead || IMAGES.koehler; }); }

/* ---------- Plate (ANW drawing) ---------- */
function plateSVG(mini) {
  const leaf = (x,y,r,s=1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C18-17 62-20 92 0C62 20 18 17 0 0Z" fill="#c9c08f" fill-opacity=".55" stroke="#3b342a" stroke-width="1.1"/><path d="M0 0H90" stroke="#8a4a3a" stroke-width=".9"/>${[18,34,50,66].map(v=>`<path d="M${v} 0Q${v+8} -9 ${v+14} -12M${v} 0Q${v+8} 9 ${v+14} 12" stroke="#8a4a3a" stroke-width=".6" fill="none"/>`).join("")}</g>`;
  let flowers = "";
  const pts = [[160,48],[146,58],[174,58],[134,72],[186,72],[150,40],[170,40],[160,64],[124,86],[196,86],[142,80],[178,80]];
  pts.forEach(([x,y],i) => { const a = (x-160)*0.9; flowers += `<g transform="translate(${x} ${y}) rotate(${a*0.6})"><path d="M0 14V2" stroke="#3b342a" stroke-width=".8"/><path d="M-2.4 14h4.8l-.8-12h-3.2z" fill="#e9c3c0" stroke="#3b342a" stroke-width=".7"/><path d="M0 2l-4-3M0 2l4-3M0 2l-2.5-4.5M0 2l2.5-4.5M0 2v-5" stroke="#b46d6d" stroke-width=".8"/></g>`; });
  const caps = [[232,112],[244,124],[226,128],[240,140]].map(([x,y]) => `<g transform="translate(${x} ${y}) rotate(18)"><path d="M0 0V-8" stroke="#3b342a" stroke-width=".8"/><ellipse cx="0" cy="8" rx="4.2" ry="9" fill="#b9956a" stroke="#3b342a" stroke-width=".8"/><path d="M0 0V17" stroke="#3b342a" stroke-width=".5"/></g>`).join("");
  const hs = mini ? "" : [[1,160,24],[2,268,240],[3,268,112],[4,92,352],[5,160,404]].map(([n,x,y]) => `<g class="hot" tabindex="0" role="button" data-hot="${n}" aria-pressed="false" aria-label="Annotation ${n}: ${PLATE_NOTES[n].h}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y+4}" text-anchor="middle">${n}</text></g>`).join("");
  return `<svg viewBox="0 0 320 430" role="img" aria-label="Botanical drawing of cinchona, showing flowers, leaves, fruit capsules and a quill of bark. An ANW drawing, not a historical plate.">
  <rect x="4" y="4" width="312" height="422" fill="#f3ead3" stroke="#6b5a3a" stroke-width="1"/><rect x="9" y="9" width="302" height="412" fill="none" stroke="#6b5a3a" stroke-width=".5"/>
  <text x="300" y="26" text-anchor="end" font-family="EB Garamond,Georgia,serif" font-style="italic" font-size="11" fill="#4a3f30">Tab. II</text>
  <path d="M160 392C157 330 165 262 160 190C156 140 162 100 160 66" stroke="#3b342a" stroke-width="2.2" fill="none"/>
  <path d="M160 150C190 140 212 128 228 106" stroke="#3b342a" stroke-width="1.3" fill="none"/>
  <path d="M160 84C150 76 138 76 126 82M160 84C170 76 182 76 194 82" stroke="#3b342a" stroke-width="1" fill="none"/>
  ${leaf(161,330,-18)}${leaf(159,330,198)}${leaf(162,250,-24,.95)}${leaf(158,250,204,.95)}${leaf(161,180,-30,.75)}${leaf(159,180,210,.75)}
  ${flowers}${caps}
  <g transform="translate(46 352) rotate(-14)"><path d="M0 0h86c6 0 9 6 9 13s-3 13-9 13H0c-6 0-9-6-9-13S-6 0 0 0z" fill="#a8774e" stroke="#3b342a" stroke-width="1"/><path d="M0 0c6 0 9 6 9 13s-3 13-9 13" fill="#c99a6b" stroke="#3b342a" stroke-width=".8"/>${[18,34,52,70].map(v=>`<path d="M${v} 3v20" stroke="#6b4a2e" stroke-width=".6"/>`).join("")}</g>
  <text x="160" y="414" text-anchor="middle" font-family="EB Garamond,Georgia,serif" font-style="italic" font-size="13" fill="#2f2a22">Cinchona officinalis L.</text>
  ${mini ? "" : `<text x="18" y="26" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#7a6a4c" letter-spacing=".6">ANW DRAWING · NOT A HISTORICAL PLATE</text>`}
  ${hs}</svg>`;
}

/* ---------- Rendering: navigation, timeline, companion ---------- */
function renderNav() {
  const s = S();
  $("#lessonList").innerHTML = LESSONS.map(l => `<li>${l.href ? `<a href="${l.href}" ${l.current ? 'aria-current="page"' : ""}><span class="n">${l.n}</span><span>${esc(l.t)}<span class="soon">${esc(l.state)}</span></span></a>` : `<button disabled><span class="n">${l.n}</span><span>${esc(l.t)}<span class="soon">${esc(l.state)}</span></span></button>`}</li>`).join("");
  $("#secList").innerHTML = SECTIONS.map(x => `<li><button data-go="${x.id}" ${s.sec === x.id ? 'aria-current="step"' : ""}><span class="dot ${x.noProgress ? "nb" : studied(x.id) ? "done" : s.seen[x.id] ? "seen" : ""}" aria-hidden="true"></span><span>${x.title}</span><span class="sr">${studied(x.id) ? "(complete)" : s.seen[x.id] ? "(visited)" : ""}</span></button></li>`).join("");
  const n = PROGRESS_SECS.filter(studied).length, pct = Math.round(n / PROGRESS_SECS.length * 100);
  $("#lessonBar i").style.width = pct + "%"; $("#lessonBar").setAttribute("aria-valuenow", pct);
  $("#navProgress").innerHTML = s.completedAt ? `<b>Lesson complete.</b> ${when(s.completedAt)}` : `${n} of ${PROGRESS_SECS.length} parts complete. Half-filled dots are parts you have visited; filled dots are parts you have completed.`;
}
function renderTimeline() {
  $("#tl").innerHTML = TIMELINE.map((e,i) => `<li><button data-tl="${i}" class="${e.key ? "key" : ""}" aria-expanded="false" aria-controls="tlCard"><span class="pin" aria-hidden="true"></span><span>${e.y}</span><span class="sr">${e.t}</span></button></li>`).join("");
}
function openTimeline(i) {
  const card = $("#tlCard"), btns = $$("#tl button"), was = btns[i].getAttribute("aria-expanded") === "true";
  btns.forEach(b => b.setAttribute("aria-expanded","false"));
  if (was) { card.hidden = true; return; }
  const e = TIMELINE[i]; btns[i].setAttribute("aria-expanded","true");
  card.innerHTML = `<span class="yr">${e.y}</span><h3>${e.t} <button class="ev" data-ev="${e.ev}" data-ref="${e.ref}">${e.ev}</button></h3><button class="x" aria-label="Close">×</button><p>${e.d}${e.at ? ` <button class="linkbtn" data-jump="${e.at}">Read in the lecture</button>` : ""}</p>`;
  card.hidden = false;
}
function renderPrinted() {
  const notes = PRINTED[S().sec] || [];
  $("#printed").innerHTML = notes.map(n => `<p class="mnote printed"><span class="who">In the margin</span>${n}</p>`).join("");
}
function renderMargin() {
  const s = S(), mine = s.notes.filter(n => n.sec === s.sec);
  $("#mList").innerHTML = mine.length ? mine.map(n => `<div class="mnote" data-note="${n.id}">${n.quote ? `<q>“${esc(n.quote)}”</q>` : ""}<div class="nt">${esc(n.text)}</div><div class="meta"><span>${when(n.at)}</span><span><button class="linkbtn" data-edit="${n.id}">Edit</button> · <button class="linkbtn" data-del="${n.id}">Delete</button></span></div></div>`).join("") : `<p class="empty" style="font-size:15.5px">No notes beside this section yet.</p>`;
}
function renderVocab(hl) {
  $("#vocab").innerHTML = Object.entries(VOCAB).map(([k,[t,d]]) => `<div id="v-${k}" class="${k === hl ? "hl" : ""}"><dt>${t}</dt><dd>${d}</dd></div>`).join("");
  if (hl) $("#v-"+hl)?.scrollIntoView({block:"nearest"});
}
function renderRefs(hl) {
  $("#refs").innerHTML = REFS.slice(1).map((r,i) => `<li id="r-${i+1}" class="${hl == i+1 ? "hl" : ""}">${r.t}<span class="st">${r.s}</span></li>`).join("");
  if (hl) $("#r-"+hl)?.scrollIntoView({block:"nearest"});
}
function setTab(t, focus) {
  S().ui.tab = t; Store.save();
  $$(".tabs [role=tab]").forEach(b => { const on = b.id === "tab-"+t; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
  $$(".comp .tp").forEach(p => p.hidden = p.id !== "tp-"+t);
}
function openComp(tab) {
  if (isMobile()) { root.classList.add("m-comp"); root.classList.remove("m-nav"); syncMobile(); }
  else if (!S().ui.comp || S().ui.reading) { S().ui.comp = true; S().ui.reading = false; applyUI(); }
  if (tab) setTab(tab);
}

/* ---------- Sections and navigation ---------- */
function go(id, opts={}) {
  const s = S();
  if (!$(`section[data-sec="${id}"]`)) return;
  s.sec = id; if (id !== "l1") s.seen[id] = true; Store.save();
  $$("section.sec").forEach(x => x.hidden = x.dataset.sec !== id);
  const isL1 = id === "l1";
  root.classList.toggle("compact", id !== "letter" && id !== "l1");
  $("#tlWrap").hidden = isL1; if (isL1) $("#tlCard").hidden = true;
  if (id === "notebook") renderNotebook();
  if (id === "examination") renderExam();
  renderNav(); renderPrinted(); renderMargin(); renderPager(); renderReq(); syncBookmark(); syncFocus();
  root.classList.remove("m-nav"); syncMobile();
  if (!opts.keepScroll) { window.scrollTo({top:0}); $("#main").focus({preventScroll:true}); }
  if (!opts.noHash) { try { history.replaceState(null, "", "#"+id); } catch {} }
  observeSentinel();
}
function renderPager() {
  const id = S().sec, i = SECTIONS.findIndex(x => x.id === id);
  if (id === "l1") { $("#pager").innerHTML = `<button data-go="letter" style="margin-left:auto;text-align:right"><small>Next</small><span>The Professor's Letter</span></button>`; return; }
  const p = SECTIONS[i-1], n = SECTIONS[i+1];
  $("#pager").innerHTML = (p ? `<button data-go="${p.id}" data-pager="prev"><small>Previous</small><span>${p.title}</span></button>` : "") + (n ? `<button data-go="${n.id}" data-pager="next"><small>Next</small><span>${n.title}</span></button>` : "");
}
function step(d) {
  const id = S().sec; if (id === "l1") { if (d > 0) go("letter"); return; }
  const i = SECTIONS.findIndex(x => x.id === id), t = SECTIONS[i+d];
  if (t) go(t.id);
}
/* A part is "visited" when opened, "studied" when its requirements are met, and the lesson is complete
   when every part is studied, the Examination is passed and the written answer has been sent. */
function examPassed() { return !!S().standing.examPassed || S().exam.attempts.some(a => a.score >= PASS); }
function deckDone(k) { const st = S().lab[k]; return !!(st && st.rounds); }
/* Per-lesson completion settings (data.REQUIRE); the defaults are Lesson II's. Mirrors lib/anw-lesson/logic.ts. */
const RQ = Object.assign({keyDoc:{id:"footnote", label:"Open Hahnemann's 1790 footnote"}, minDocs:3, plateNotes:5, reflectionMin:25}, D.REQUIRE || {});
const REQS = {
  letter: () => [["Read to the end", !!S().reached.letter]],
  objectives: () => [["Read to the end", !!S().reached.objectives]],
  lecture: () => [["Read to the end", !!S().reached.lecture], [`Write your reflection, ${RQ.reflectionMin} words or more (${Math.min(WORDS(S().reflect.lecture), RQ.reflectionMin)} so far)`, WORDS(S().reflect.lecture) >= RQ.reflectionMin]],
  archives: () => [[RQ.keyDoc.label, S().docs.includes(RQ.keyDoc.id)], [`Open at least ${RQ.minDocs} documents (${Math.min(S().docs.length, RQ.minDocs)} of ${RQ.minDocs})`, S().docs.length >= RQ.minDocs]],
  laboratory: () => [...(RQ.plateNotes ? [[`Read all ${RQ.plateNotes} plate annotations (${S().plate.length} of ${RQ.plateNotes})`, S().plate.length >= RQ.plateNotes]] : []), ...Object.keys(EXERCISES).map(k => [`Finish a round of “${EXERCISES[k].title}”`, deckDone(k)])],
  seminar: () => [["Case 1: check your matches", !!(S().sem && S().sem.checked)], ["Case 2: answer the question", S().case2 !== null && S().case2 !== undefined]],
  examination: () => [[`Pass the paper (${PASS} of ${NQ})`, examPassed()], [`Send your written answer to your mentor (${MINW}+ words)`, !!S().written]],
};
function studied(id) { const r = REQS[id]; return r ? r().every(x => x[1]) : false; }
function renderReq() {
  const el = $("#req"), r = REQS[S().sec]; if (!el) return;
  if (!r) { el.hidden = true; return; }
  const items = r(), ok = items.every(x => x[1]); el.hidden = false;
  el.innerHTML = `<p class="kicker">${ok ? "This part is complete" : "To complete this part"}</p><ul>${items.map(([t,v]) => `<li class="${v ? "ok" : ""}"><span aria-hidden="true">${v ? "✓" : "○"}</span><span>${t}<span class="sr">${v ? ", done" : ", not yet"}</span></span></li>`).join("")}</ul>`;
}
let refreshT;
function refresh() { renderNav(); renderReq(); checkComplete(); }
function refreshSoon() { clearTimeout(refreshT); refreshT = setTimeout(refresh, 250); }
function markDone(id) { if (S().reached[id]) return; S().reached[id] = true; Store.save(); refresh(); }
let sentObs;
function observeSentinel() {
  sentObs?.disconnect();
  const el = $(`.sentinel[data-for="${S().sec}"]`); if (!el) return;
  sentObs = new IntersectionObserver((es) => { if (es.some(e => e.isIntersecting)) { markDone(el.dataset.for); sentObs.disconnect(); } });
  setTimeout(() => sentObs.observe(el), 600);
}
function checkComplete() { /* completion is decided by the server; see onCompletion */ }
function syncFocus() { const c = S().exam.current; root.classList.toggle("focus", S().sec === "examination" && !!c); }

/* ---------- Bookmarks ---------- */
function syncBookmark() {
  const on = S().bookmarks.some(b => b.sec === S().sec);
  $("#tBm").setAttribute("aria-pressed", on); $("#tBm").title = on ? "Remove bookmark (B)" : "Bookmark this section (B)";
}
function toggleBookmark() {
  const s = S(), i = s.bookmarks.findIndex(b => b.sec === s.sec);
  if (i >= 0) { s.bookmarks.splice(i,1); toast("Bookmark removed"); } else { s.bookmarks.push({sec:s.sec, at:Date.now()}); toast("Section bookmarked"); }
  Store.save(); syncBookmark();
}

/* ---------- Notes ---------- */
let pendingQuote = "", editing = null;
function setQuote(q) {
  pendingQuote = q; $("#mQuote").textContent = q ? `“${q}”` : ""; $("#mQuoteWrap").hidden = !q; $("#mClearQuote").hidden = !q;
}
function addNote() {
  const text = $("#mText").value.trim(); if (!text) { $("#mText").focus(); return; }
  const s = S();
  if (editing) { const n = s.notes.find(x => x.id === editing); if (n) { n.text = text; n.at = Date.now(); } editing = null; $("#mAdd").textContent = "Add note"; }
  else s.notes.push({id:"n"+Date.now(), sec:s.sec, quote:pendingQuote, text, at:Date.now()});
  $("#mText").value = ""; setQuote(""); Store.save(); renderMargin(); toast("Note saved");
}

/* ---------- Laboratory ---------- */
const DECK = 5;
function deckState(key) {
  const ex = EXERCISES[key]; let st = S().lab[key];
  if (!st || !Array.isArray(st.deck)) st = S().lab[key] = {deck:shuffle(ex.items.map((_,i) => i)).slice(0, DECK), i:0, ans:{}, best:(st && st.best) || 0};
  return st;
}
function deckScore(key, st) { const ex = EXERCISES[key]; return st.deck.filter(it => st.ans[it] == ex.items[it].a).length; }
function renderDeck(key, dir=0) {
  const ex = EXERCISES[key], st = deckState(key), el = $("#lab-"+key), n = st.deck.length;
  const pips = st.deck.map((it,j) => `<i class="${st.ans[it] !== undefined ? (st.ans[it] == ex.items[it].a ? "ok" : "no") : j === st.i ? "on" : ""}"></i>`).join("");
  let h = `<p class="lab">Exercise ${ex.n} · Practice</p><h3>${ex.title}</h3><p class="lede">${ex.lede}</p><div class="deck" data-deckkey="${key}">`;
  if (st.i >= n) {
    const sc = deckScore(key, st); st.best = Math.max(st.best || 0, sc); if (!st.counted) { st.counted = true; st.rounds = (st.rounds || 0) + 1; setTimeout(refresh); } Store.save();
    h += `<div class="deckbar"><span>Round complete</span><span class="pips">${pips}</span></div>
    <article class="card summary enter" tabindex="-1"><p class="big">${sc} <small>of ${n}</small></p><p style="color:var(--ink2)">${sc === n ? "Clean round." : sc >= n - 1 ? "Nearly all. Read the one you missed." : "Read the explanations for the ones you missed, then try five more."}</p>
    <div>${st.deck.map(it => { const ok = st.ans[it] == ex.items[it].a; return `<div class="rrow"><span class="${ok ? "okc" : "noc"}" aria-label="${ok ? "correct" : "incorrect"}">${ok ? "✓" : "✕"}</span><span>${ex.items[it].s}</span></div>`; }).join("")}</div>
    <div class="row" style="margin-top:16px"><button class="btn brass" data-round="${key}:new">Five more</button><button class="btn ghost" data-round="${key}:same">Same five again</button></div></article>`;
  } else {
    const it = st.deck[st.i], item = ex.items[it], a = st.ans[it];
    h += `<div class="deckbar"><span>Card ${st.i+1} of ${n}</span><span class="pips" aria-hidden="true">${pips}</span></div>
    <article class="card ${dir > 0 ? "enter" : dir < 0 ? "back" : ""}" tabindex="0" aria-label="Card ${st.i+1} of ${n}">
      <p class="stmt">${item.s}</p>
      <div class="cats" role="group" aria-label="Choose an answer">${ex.cats.map((c,k) => `<button data-pick="${key}:${k}" class="${a !== undefined ? (k === item.a ? "right" : k === a ? "wrong" : "") : ""}" ${a !== undefined ? "disabled" : ""}><span class="kn">${k+1}</span>${c}</button>`).join("")}</div>
      ${a !== undefined ? `<div class="verdict ${a == item.a ? "ok" : "no"}" role="status"><b>${a == item.a ? "Correct" : "Not quite · " + ex.cats[item.a]}</b>${item.w}</div>` : ""}
    </article>
    <div class="deckctl"><button class="btn ghost" data-deck="${key}:-1" ${st.i === 0 ? "disabled" : ""} aria-label="Previous card">←</button><span class="hint">Swipe the card, or use ← → and 1–${ex.cats.length}</span><button class="btn" data-deck="${key}:1" ${a === undefined ? "disabled" : ""}>${st.i === n-1 ? "Results" : "Next"} →</button></div>`;
  }
  el.innerHTML = h + "</div>";
  const sc = $(`[data-sc="${key}"]`); if (sc) sc.textContent = st.best ? ` ${st.best}/5` : "";
  const card = el.querySelector(".card:not(.summary)"); if (card) attachSwipe(card, key);
}
function deckMove(key, d) {
  const st = deckState(key), n = st.deck.length;
  if (d > 0 && st.i < n && st.ans[st.deck[st.i]] === undefined) return;
  const ni = Math.max(0, Math.min(n, st.i + d)); if (ni === st.i) return;
  st.i = ni; Store.save(); renderDeck(key, d);
  const el = $("#lab-"+key); (el.querySelector('[data-deck$=":1"]:not([disabled])') || el.querySelector(".card"))?.focus({preventScroll:true});
}
function deckPick(key, k) {
  const st = deckState(key); if (st.i >= st.deck.length || st.ans[st.deck[st.i]] !== undefined) return;
  st.ans[st.deck[st.i]] = k; Store.save(); renderDeck(key, 0);
  $("#lab-"+key).querySelector('[data-deck$=":1"]')?.focus({preventScroll:true});
}
function newRound(key, same) {
  const ex = EXERCISES[key], st = deckState(key);
  const deck = same ? st.deck : shuffle(ex.items.map((_,i) => i).filter(i => !st.deck.includes(i))).concat(shuffle(st.deck)).slice(0, DECK);
  S().lab[key] = {deck, i:0, ans:{}, best:st.best, rounds:st.rounds || 0}; Store.save(); renderDeck(key, 1);
}
function attachSwipe(card, key) {
  let x0 = null, dx = 0, id = null;
  card.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; x0 = e.clientX; dx = 0; id = e.pointerId; try { card.setPointerCapture(id); } catch {} card.classList.add("dragging"); });
  card.addEventListener("pointermove", (e) => { if (x0 === null) return; dx = e.clientX - x0; card.style.transform = `translateX(${dx}px) rotate(${dx/30}deg)`; card.style.opacity = String(1 - Math.min(Math.abs(dx)/500, .4)); });
  const end = () => { if (x0 === null) return; card.classList.remove("dragging"); card.classList.add("settle"); x0 = null;
    const st = deckState(key), answered = st.ans[st.deck[st.i]] !== undefined;
    if (dx < -70 && answered) { card.style.transform = "translateX(-120%) rotate(-8deg)"; card.style.opacity = "0"; setTimeout(() => deckMove(key, 1), 180); }
    else if (dx > 70 && st.i > 0) { card.style.transform = "translateX(120%) rotate(8deg)"; card.style.opacity = "0"; setTimeout(() => deckMove(key, -1), 180); }
    else { if (dx < -70 && !answered) toast("Choose an answer first"); card.style.transform = ""; card.style.opacity = ""; } };
  card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
}
function setLab(name) {
  S().ui.lab = name; Store.save();
  $$("#labTabs [role=tab]").forEach(b => { const on = b.dataset.lab === name; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
  $$(".labpane").forEach(p => p.hidden = p.id !== "lab-"+name);
}
function renderPlate() {
  if (!$("#plate") || !RQ.plateNotes) return;
  $("#plate").innerHTML = plateSVG(false);
  const seen = S().plate; $("#plateSeen").textContent = seen.length ? `${seen.length} of 5 annotations read` : "";
}
function openHot(n) {
  $$(".hot").forEach(h => h.setAttribute("aria-pressed", h.dataset.hot == n));
  const p = PLATE_NOTES[n], s = S(); if (!s.plate.includes(n)) { s.plate.push(n); Store.save(); refresh(); }
  $("#plateNote").innerHTML = `<p class="typed" style="color:var(--brass);margin:0 0 4px">Annotation ${n}</p><h4>${p.h}</h4><p style="font-size:17.5px">${p.t}</p><p class="seen">${s.plate.length} of 5 annotations read${s.plate.length === 5 ? " · plate studied" : ""}</p>`;
}

/* ---------- Seminar case 1: who leans on what ---------- */
const EVID = D.EVID;
const READERS = D.READERS;
function renderReaders() {
  const st = S().sem || (S().sem = {picks:[[],[],[]], checked:false}), ck = st.checked;
  $("#readers").innerHTML = READERS.map((r,i) => `<div class="reader"><div class="who">${r.who}</div><blockquote>${r.says}</blockquote>
    <div class="chips" role="group" aria-label="Evidence ${r.who} leans on">${EVID.map((e,k) => { const on = st.picks[i].includes(k), should = r.uses.includes(k);
      const cls = ck ? (on && should ? "right" : !on && should ? "missed" : on && !should ? "extra" : "") : "";
      return `<button class="chip ${cls}" data-chip="${i}:${k}" aria-pressed="${on}" ${ck ? "disabled" : ""}>${e}</button>`; }).join("")}</div>
    ${ck ? `<p class="rnote">${r.note}</p>` : ""}</div>`).join("")
  + (ck ? `<div class="insight"><b>Notice</b>${D.SEMINAR_INSIGHT || ""}</div>
     <div class="row"><button class="btn ghost" id="readersReset">Try again</button></div>`
     : `<div class="row"><button class="btn" id="readersCheck">Check my matches</button></div>`);
}

/* ---------- Seminar case 2 (practice) ---------- */
const CASE2 = D.CASE2;
function renderCase2() {
  const a = S().case2;
  $("#case2").innerHTML = `<fieldset class="q" style="border-top:0;padding-top:6px"><legend><span class="qn">Practice · not graded</span>${CASE2.q || "Which response best applies this lesson?"}</legend><div class="opts ${a !== null ? "res" : ""}">${CASE2.o.map((o,k) => `<label class="${a !== null ? (k === CASE2.a ? "right" : k === a ? "wrong" : "") : ""}"><input type="radio" name="case2" value="${k}" ${a === k ? "checked" : ""} ${a !== null ? "disabled" : ""}><span class="l">${LET[k]}</span><span>${o}</span></label>`).join("")}</div>
  ${a !== null ? `<div class="why ${a === CASE2.a ? "ok" : "no"}">${a === CASE2.a ? "Correct. " : "The right response is A. "}${CASE2.w}</div><div class="row"><button class="btn ghost" id="case2reset">Try again</button></div>` : `<div class="row"><button class="btn" id="case2check">Submit answer</button></div>`}</fieldset>`;
}

/* ---------- Notebook ---------- */
function renderNotebook() {
  const s = S(), f = s.ui.nbf || "all";
  const RS = {lecture:["lecture","Reflection on the lecture"], seminar1:["seminar","Seminar · three readers"], seminar2:["seminar","Seminar · the 2026 post"], written:["examination","Examination · written response"]};
  const entries = [
    ...s.notes.map(n => ({t:"notes", sec:n.sec, at:n.at, ic:"✎", kind:"Margin note", quote:n.quote, text:n.text})),
    ...s.bookmarks.map(b => ({t:"marks", sec:b.sec, at:b.at, ic:"⚑", kind:"Bookmark", text:""})),
    ...Object.entries(s.reflect).filter(([,v]) => v && v.trim()).map(([k,v]) => ({t:"writing", sec:(RS[k] || ["examination"])[0], ic:"¶", kind:(RS[k] || [0,"Writing"])[1], text:v})),
  ];
  const pct = Math.round(PROGRESS_SECS.filter(studied).length / PROGRESS_SECS.length * 100);
  const count = (t) => entries.filter(e => e.t === t).length;
  let h = `<div class="nbstats">
    <div class="nbstat"><b>${count("notes")}</b><span>Notes</span></div>
    <div class="nbstat"><b>${count("marks")}</b><span>Bookmarks</span></div>
    <div class="nbstat"><b>${count("writing")}</b><span>Written</span></div>
    <div class="nbstat"><b>${pct}%</b><span>Lesson complete</span></div></div>
  <div class="seg" role="group" aria-label="Show">${[["all","Everything"],["notes","Notes"],["marks","Bookmarks"],["writing","Writing"],["practice","Practice & exam"]].map(([k,l]) => `<button data-nbf="${k}" aria-selected="${f === k}">${l}</button>`).join("")}</div>`;
  if (f !== "practice") {
    const shown = entries.filter(e => f === "all" || e.t === f);
    if (!shown.length) h += `<p class="nbempty" style="margin-top:22px">${{all:"Nothing here yet. Select any passage in the lesson to note it, or press B to bookmark a section.", notes:"No notes yet. Select a passage in the lesson, then choose \u201cNote this passage\u201d.", marks:"No bookmarks yet. Press B, or use the bookmark in the header.", writing:"Nothing written yet. The lecture's reflection and the seminar's cases are good places to start."}[f]}</p>`;
    const order = ["l1", ...SECTIONS.map(x => x.id)];
    order.forEach(sec => { const group = shown.filter(e => e.sec === sec); if (!group.length) return;
      h += `<div class="nbsec"><h3><span>${secTitle(sec)}</span><button class="linkbtn" data-go="${sec}">Open</button></h3>${group.map(e => `<div class="entry"><span class="ic" aria-hidden="true">${e.ic}</span><div><div class="kind">${e.kind}</div>${e.quote ? `<q>\u201c${esc(e.quote)}\u201d</q>` : ""}${e.text ? `<div class="txt">${esc(e.text).replace(/\n/g,"<br>")}</div>` : `<div class="txt" style="color:var(--muted)">${secTitle(sec)}</div>`}${e.at ? `<div class="meta">${when(e.at)}</div>` : ""}</div></div>`).join("")}</div>`; });
  }
  if (f === "all" || f === "practice") {
    const rows = Object.entries(EXERCISES).map(([k,ex]) => { const b = (s.lab[k] && s.lab[k].best) || 0; return `<div class="prow"><span>${ex.title}</span><span class="bar2"><i style="width:${b/5*100}%"></i></span><span class="v">${b ? b+"/5" : "—"}</span></div>`; }).join("");
    const att = s.exam.attempts.filter(a => a.submitted), best = att.length ? Math.max(...att.map(a => a.score)) : 0;
    h += `<div class="nbsec"><h3><span>Practice and examination</span><button class="linkbtn" data-go="laboratory">Open the laboratory</button></h3>
      ${rows}${RQ.plateNotes ? `<div class="prow"><span>Botanical plate</span><span class="bar2"><i style="width:${s.plate.length/5*100}%"></i></span><span class="v">${s.plate.length}/5</span></div>` : ""}
      <div class="prow"><span>Examination (best of ${att.length} attempt${att.length === 1 ? "" : "s"})</span><span class="bar2"><i style="width:${best/NQ*100}%;background:${best >= PASS ? "var(--ok)" : "var(--brass)"}"></i></span><span class="v">${att.length ? best+"/"+NQ : "—"}</span></div></div>`;
  }
  $("#nb").innerHTML = h;
}
function exportNotebook() {
  const s = S(), L = [`ANW · ${ctx.meta.kickLeft}: ${ctx.doc.meta.title}`, "Student's Notebook, exported " + new Date().toLocaleString(), ""];
  L.push("BOOKMARKS", ...(s.bookmarks.map(b => "- " + secTitle(b.sec)) || []), "", "MARGIN NOTES");
  s.notes.forEach(n => L.push(`- [${secTitle(n.sec)}] ${n.quote ? `"${n.quote}" — ` : ""}${n.text}`));
  L.push("", "REFLECTIONS"); Object.entries(s.reflect).forEach(([k,v]) => v && L.push(`[${k}]`, v, ""));
  const blob = new Blob([L.join("\n")], {type:"text/plain"}), a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "anw-lesson-2-notebook.txt"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- Examination ---------- */
const PASS = D.PASS, NQ = D.NQ;
/* The blueprint: one question of each type, and every paper covers all five objectives. */


/* ---------- Examination: drawn and marked on the server (/api/anw/exam) ---------- */
function renderExam() {
  const s = S(), el = $("#exam"), cur = s.exam.current, done = s.exam.attempts, last = done[done.length - 1];
  if (cur) return renderPaper(cur);
  let h = "";
  if (s.completedAt) h += `<div class="complete"><div><img data-img="plate" alt="${esc(ctx.doc.meta.plateCaption || "")}" width="642" height="900"></div><div><h3>This lesson is complete</h3><p>${s.written || s.exam.attempts.length ? `Every part completed, the paper passed and your written answer sent. ${esc(ctx.doc.meta.plateCaption || "The lesson's plate")} has been added to your collection.` : "You completed this lesson in its earlier form. It has since been rewritten: the new letter, lecture and documents are open to you, and you may take the new examination if you wish."}</p></div></div>`;
  if (last && s.exam.view === "result") { el.innerHTML = h + renderResult(last); fillImages(el); return; }
  const best = done.length ? Math.max(...done.map(a => a.score)) : null;
  h += `<div class="exhero"><p class="kicker">${done.length ? `Best so far: ${best} of ${NQ}${best >= PASS ? " · passed" : ""}` : "When you're ready"}</p>
    <h3>Nine questions, one at a time</h3>
    <div class="exfacts"><div><b>${NQ}</b><span>questions</span></div><div><b>~20</b><span>minutes</span></div><div><b>${PASS}</b><span>to pass</span></div><div><b>1</b><span>short written answer</span></div></div>
    <ul class="exnotes"><li>Every paper covers all five of the lesson's objectives.</li><li>Answers save as you go, and you can step back to change them. Side panels are hidden until you submit.</li><li>Every answer is explained once you submit. Retake whenever you like; each paper is new.</li><li>The written answer goes to your mentor. The lesson is complete once you have passed the paper and sent it.</li></ul>
    <div class="row" style="margin:0"><button class="btn brass big" id="examStart">${done.length ? "Take a new paper" : "Begin"}</button>${last ? `<button class="btn ghost" id="examLast">My last result</button>` : ""}</div></div>
  ${done.length || s.written ? standingHTML() : ""}`;
  el.innerHTML = h; fillImages(el);
}
function standingHTML() {
  const s = S(), done = s.exam.attempts, best = done.length ? Math.max(...done.map(a => a.score)) : null;
  const draft = s.written ? "" : (s.reflect.written || "");
  const w = s.written;
  const replied = w && w.feedback;
  return `<div class="standing" aria-label="Your standing in this lesson">
    <div class="srow"><span class="sl">Examination</span><span class="sv ${best !== null && best >= PASS ? "ok" : ""}">${best === null ? "Not yet taken." : best >= PASS ? `Passed · best paper ${best} of ${NQ}` : `Best paper ${best} of ${NQ} · ${PASS} needed to pass`}</span></div>
    <div class="srow"><span class="sl">Written answer</span><div class="sv ${w ? "ok" : ""}">${w ? `Sent to your mentor · ${when(w.at)} · ${w.words} words` : `Not sent yet. ${WRITTEN.q}<label for="wr2" class="sr">Your written answer</label><textarea id="wr2">${esc(draft)}</textarea><div class="row" style="justify-content:space-between"><span class="saved" id="wr2Count">${WORDS(draft)} words</span><button class="btn" id="sendWritten" ${WORDS(draft) < MINW ? "disabled" : ""}>Send to my mentor</button></div>`}</div></div>
    <div class="srow"><span class="sl">Mentor's assessment</span><span class="sv">${replied ? `Your mentor has replied${w.reviewedAt ? ` · ${when(w.reviewedAt)}` : ""}.<span class="nbitem" style="display:block;margin-top:8px">${esc(w.feedback).replace(/\n/g, "<br>")}</span>` : w ? "Awaiting your mentor." : "After you send your written answer."} <span class="hintline" style="display:block;margin:4px 0 0">Your mentor marks the answer against the rubric and writes back. The reply appears here and in your letters.</span></span></div>
  </div>`;
}
function examAnswered(cur, qq) { return qq.type === "order" ? !!cur.order[qq.id] : cur.ans[qq.id] !== undefined; }
function renderPaper(cur) {
  const n = cur.qs.length, pos = Math.min(cur.pos || 0, n + 1);
  const dots = cur.qs.map((qq,i) => `<button type="button" data-qgo="${i}" data-qid="${qq.id}" class="${i === pos ? "cur" : ""} ${examAnswered(cur, qq) ? "ans" : ""}" aria-label="Question ${i+1}${examAnswered(cur, qq) ? ", answered" : ""}">${i+1}</button>`).join("")
    + `<button type="button" data-qgo="${n}" class="${pos === n ? "cur" : ""} ${WORDS(cur.written) >= MINW ? "ans" : ""}" aria-label="Written answer">W</button><button type="button" data-qgo="${n+1}" class="${pos === n+1 ? "cur" : ""}" aria-label="Review and submit">✓</button>`;
  let body;
  if (pos < n) {
    const qq = cur.qs[pos]; let inner;
    if (qq.type === "order") { const ord = cur.order[qq.id] || qq.options.map((_, k) => k);
      inner = `<p class="hintline">Use the arrows to reorder. Earliest at the top.</p><ol class="order" data-order="${qq.id}">${ord.map((oi,k) => `<li><span class="l">${k+1}</span><span>${qq.options[oi]}</span><span class="mv"><button type="button" data-mv="${qq.id}:${k}:-1" aria-label="Move “${esc(qq.options[oi])}” up" ${k === 0 ? "disabled" : ""}>↑</button><button type="button" data-mv="${qq.id}:${k}:1" aria-label="Move “${esc(qq.options[oi])}” down" ${k === ord.length - 1 ? "disabled" : ""}>↓</button></span></li>`).join("")}</ol>`; }
    else inner = `${qq.src ? `<p class="qsrc" lang="de">${qq.src}</p>` : ""}<div class="opts" role="radiogroup" aria-label="Answers">${qq.options.map((o,k) => `<label><input type="radio" name="${qq.id}" value="${k}" ${cur.ans[qq.id] === k ? "checked" : ""}><span class="l">${LET[k]}</span><span>${o}</span></label>`).join("")}</div>`;
    body = `<div class="exq"><p class="kicker">Question ${pos+1} of ${n} · ${qq.kind}</p><h3 class="qq">${qq.q}</h3>${inner}</div>`;
  } else if (pos === n) {
    body = `<div class="exq"><p class="kicker">Written answer · read by your mentor</p><h3 class="qq">${WRITTEN.q}</h3><label for="wr" class="sr">Your written answer</label><textarea id="wr" style="min-height:220px">${esc(cur.written)}</textarea><span class="saved" id="wrCount"></span><p class="hintline" style="margin-top:10px">At least ${MINW} words; aim for 150 to 250. It goes to your mentor when you submit the paper. If you are not ready, you can submit the paper now and send this afterwards, but the lesson is complete only once it is sent.</p><details class="beyond" style="margin-top:6px"><summary>How your mentor will mark it</summary>${rubricHTML()}</details></div>`;
  } else {
    const un = cur.qs.filter(q => !examAnswered(cur, q)).length;
    body = `<div class="exq"><p class="kicker">Review</p><h3 class="qq">${un ? `${un} question${un > 1 ? "s" : ""} still open` : "Everything answered"}</h3><p class="hintline">Tap a number to revisit it. Feedback comes after you submit.</p><div class="revgrid">${cur.qs.map((q,i) => `<button type="button" data-qgo="${i}" class="${examAnswered(cur, q) ? "ans" : "no"}">${i+1}</button>`).join("")}<button type="button" data-qgo="${n}" class="${WORDS(cur.written) >= MINW ? "ans" : "no"}">W</button></div><button class="btn brass big" type="submit">Submit the paper</button></div>`;
  }
  const nav = `<div class="exnav">${pos > 0 ? `<button type="button" class="btn ghost" data-qnav="-1">← Back</button>` : `<button type="button" class="linkbtn aside" id="examAbandon">Set this paper aside</button>`}${pos < n+1 ? `<button type="button" class="btn" data-qnav="1">${pos === n ? "Review" : "Next"} →</button>` : ""}</div>`;
  $("#exam").innerHTML = `<form id="paper" novalidate><div class="exprog"><div class="exbar"><i style="width:${Math.round(pos/(n+1)*100)}%"></i></div><div class="exdots" role="group" aria-label="Questions">${dots}</div></div>${body}${nav}</form>`;
  wordCount();
}
function examGo(i) {
  const cur = S().exam.current; if (!cur) return;
  cur.pos = Math.max(0, Math.min(cur.qs.length + 1, i)); renderPaper(cur);
  const top = $("#exam").getBoundingClientRect().top; if (top < 60) window.scrollBy({top: top - 80});
  ($("#exam .exq input:checked") || $("#exam .exq input") || $("#exam .exq textarea") || $("#exam [data-qnav='1']"))?.focus({preventScroll:true});
}
function wordCount() { const n = WORDS($("#wr")?.value); if ($("#wrCount")) $("#wrCount").textContent = `${n} words${n < MINW ? ` · ${MINW - n} more to send` : " · ready to send"}`; }
let examSaveT = null;
function saveExamSoon() {
  clearTimeout(examSaveT);
  examSaveT = setTimeout(() => { const c = S().exam.current; if (!c) return;
    api("/api/anw/exam", {action:"save", lessonId:ctx.lessonId, attemptId:c.attemptId, answers:c.ans, order:c.order, written:c.written}).catch(() => toast("Your answers could not be saved. Check your connection.")); }, 800);
}
async function startExam() {
  try {
    const r = await api("/api/anw/exam", {action:"start", lessonId:ctx.lessonId});
    S().exam.current = {attemptId:r.attemptId, qs:r.paper, ans:r.answers || {}, order:r.order || {}, written:r.written || S().reflect.written || "", pos:0};
    S().exam.view = null; syncFocus(); renderExam(); window.scrollTo({top:0});
  } catch (e) { toast(e.message); }
}
async function abandonExam() {
  if (!confirm("Set this paper aside? It will not be submitted or scored, and a new paper will be drawn next time.")) return;
  const c = S().exam.current; clearTimeout(examSaveT);
  try { await api("/api/anw/exam", {action:"abandon", lessonId:ctx.lessonId, attemptId:c.attemptId}); } catch {}
  S().exam.current = null; syncFocus(); renderExam();
}
async function submitPaper() {
  const s = S(), cur = s.exam.current;
  const unanswered = cur.qs.filter(q => q.type !== "order" && cur.ans[q.id] === undefined).length;
  if (unanswered && !confirm(`${unanswered} question${unanswered > 1 ? "s are" : " is"} unanswered. Submit anyway?`)) return;
  clearTimeout(examSaveT);
  try {
    const r = await api("/api/anw/exam", {action:"submit", lessonId:ctx.lessonId, attemptId:cur.attemptId, answers:cur.ans, order:cur.order, written:cur.written});
    s.reflect.written = cur.written;
    s.exam.attempts.push({submitted:true, score:r.score, total:r.total, results:r.results, at:r.at, written:cur.written});
    s.exam.current = null; s.exam.view = "result"; s.standing = r.standing;
    if (r.writtenSent) s.written = {at:Date.now(), words:WORDS(cur.written)};
    Store.save(); refresh(); syncFocus(); renderExam(); window.scrollTo({top:0}); $("#main").focus({preventScroll:true});
    onCompletion(r);
  } catch (e) { toast(e.message); }
}
async function sendWritten() {
  const v = $("#wr2").value;
  if (WORDS(v) < MINW) return toast(`At least ${MINW} words, please`);
  try {
    const r = await api("/api/anw/written", {lessonId:ctx.lessonId, text:v});
    S().written = {at:r.at, words:r.words}; S().reflect.written = v; S().standing = {...S().standing, writtenSent:true};
    Store.save(); refresh(); renderExam(); toast("Sent to your mentor");
    onCompletion(r);
  } catch (e) { toast(e.message); }
}
function renderResult(a) {
  const n = a.total, passed = a.score >= PASS, wrong = n - a.score, f = S().exam.rvf || "all";
  const C = 2 * Math.PI * 52;
  const ring = `<svg class="ring" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#e4d8bd" stroke-width="8"/><circle cx="60" cy="60" r="52" fill="none" stroke="${passed ? "#3d6646" : "#8f6f33"}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(C * a.score / n).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/><text x="60" y="70" text-anchor="middle">${a.score}/${n}</text></svg>`;
  let h = `<div class="exresult">${ring}<div><p class="kicker" style="color:${passed ? "var(--ok)" : "var(--brass)"}">${passed ? "Passed" : "Not yet passed"}</p><h3>${passed ? (wrong ? "You've met the standard." : "A clean paper.") : `${PASS} of ${n} needed to pass.`}</h3>
    <p style="color:var(--ink2);margin:0 0 16px">${passed ? (wrong ? `Look over the ${wrong} you missed below; each explanation is short.` : "The explanations below are still worth a glance.") : "Open the ones you missed below, reread those parts of the lecture, then take a fresh paper."}</p>
    <div class="row" style="margin:0"><button class="btn" id="examStart">New paper</button><button class="btn ghost" id="examBack">Done</button></div></div></div>
  ${standingHTML()}
  <div class="seg" style="margin-top:26px" role="group" aria-label="Show">${[["all","All answers"],["no",`Mistakes (${wrong})`]].map(([k,l]) => `<button data-rvf="${k}" aria-selected="${f === k}">${l}</button>`).join("")}</div><div class="rvlist">`;
  h += (a.results || []).map((r, i) => { if (f === "no" && r.ok) return "";
    return `<details class="rv ${r.ok ? "ok" : "no"}" ${r.ok ? "" : "open"}><summary><span class="mk" aria-label="${r.ok ? "correct" : "incorrect"}">${r.ok ? "✓" : "✕"}</span><span>${r.q}</span><span class="rk">Q${i+1}</span></summary><div class="rb">${r.src ? `<p class="qsrc" lang="de">${r.src}</p>` : ""}${r.ok ? `<div class="ca"><span>Your answer</span><span>${r.your}</span></div>` : `<div class="ya"><span>Your answer</span><span>${r.your}</span></div><div class="ca"><span>Correct</span><span>${r.correct}</span></div>`}<div class="why ${r.ok ? "ok" : "no"}">${r.why}</div></div></details>`; }).join("");
  if (f === "all") h += `<details class="rv"><summary><span class="mk" style="background:var(--brass)">¶</span><span>Your written answer, for your mentor</span><span class="rk">W</span></summary><div class="rb"><div class="nbitem">${a.written ? esc(a.written).replace(/\n/g,"<br>") : '<span class="empty">No answer written.</span>'}</div><p style="font-size:16px">Your mentor marks this against four criteria and writes back. Until then, check your own answer against them:</p>${rubricHTML()}</div></details>`;
  return h + "</div>";
}

/* ---------- Popover for vocabulary and evidence marks ---------- */
function showPop(anchor, html) {
  const pop = $("#pop"); pop.innerHTML = html; pop.hidden = false;
  const r = anchor.getBoundingClientRect(), w = Math.min(320, innerWidth - 24);
  pop.style.width = w + "px";
  pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + scrollX)) + "px";
  pop.style.top = (r.bottom + scrollY + 8) + "px";
  pop._anchor = anchor;
}
function hidePop() { const p = $("#pop"); if (!p.hidden) { p.hidden = true; p._anchor?.focus?.(); } }
const EVNAME = {D:"Documented", R:"Research", T:"Tradition holds", I:"Interpretation", C:"Contested"};

/* ---------- UI state (panels, reading mode, mobile) ---------- */
function applyUI() {
  const u = S().ui, b = root;
  b.classList.toggle("nav-closed", !u.nav); b.classList.toggle("comp-closed", !u.comp); b.classList.toggle("reading", !!u.reading);
  $("#tNav").setAttribute("aria-pressed", u.nav && !u.reading); $("#tComp").setAttribute("aria-pressed", u.comp && !u.reading); $("#tRead").setAttribute("aria-pressed", !!u.reading);
  Store.save();
}
function syncMobile() {
  $("#mbNav").setAttribute("aria-pressed", root.classList.contains("m-nav"));
  $("#mbComp").setAttribute("aria-pressed", root.classList.contains("m-comp"));
}
function togglePanel(which) {
  if (isMobile()) { const c = which === "nav" ? "m-nav" : "m-comp", o = which === "nav" ? "m-comp" : "m-nav"; root.classList.remove(o); root.classList.toggle(c); syncMobile(); return; }
  const u = S().ui; if (u.reading) { u.reading = false; u[which] = true; } else u[which] = !u[which]; applyUI();
}

/* ---------- Events ---------- */
on(document, "click", (e) => {
  const t = e.target.closest("button, .hot, .ann, .term, [data-go]"); if (!t) { if (!e.target.closest("#pop")) hidePop(); return; }
  if (t.dataset.go) { e.preventDefault(); go(t.dataset.go); return; }
  if (t.dataset.tl !== undefined) return openTimeline(+t.dataset.tl);
  if (t.classList.contains("x") && t.closest("#tlCard")) { $("#tlCard").hidden = true; $$("#tl button").forEach(b => b.setAttribute("aria-expanded","false")); return; }
  if (t.dataset.jump) { go("lecture"); setTimeout(() => document.getElementById(t.dataset.jump)?.scrollIntoView({behavior:"smooth"}), 50); return; }
  if (t.classList.contains("ev")) { const ref = t.dataset.ref, ev = t.dataset.ev;
    showPop(t, `<b>${EVNAME[ev]}</b>${ref ? `${REFS[ref].t}<div class="more"><button class="linkbtn" data-openref="${ref}">See in Sources</button></div>` : `<span style="color:var(--muted)">${{D:"A primary source records it. That shows it was said, not that it was true.",R:"Supported by identifiable scientific research.",T:"Handed down, not recorded at the time.",I:"A reading of the evidence; see the lecture's discussion.",C:"The evidence is disputed or incomplete."}[ev]}</span>`}`); return; }
  if (t.dataset.openref) { hidePop(); renderRefs(t.dataset.openref); openComp("sources"); return; }
  if (t.classList.contains("term")) { const k = t.dataset.term, [n,d] = VOCAB[k]; showPop(t, `<b>${n}</b>${d}<div class="more"><button class="linkbtn" data-openterm="${k}">All words in this lesson</button></div>`); return; }
  if (t.dataset.openterm) { hidePop(); renderVocab(t.dataset.openterm); openComp("words"); return; }
  if (t.classList.contains("hot")) return openHot(+t.dataset.hot);
  if (t.closest(".doc") && t.parentElement.classList.contains("doc")) { const d = t.parentElement, open = !d.hasAttribute("data-open");
    d.toggleAttribute("data-open", open); t.setAttribute("aria-expanded", open); d.querySelector(".body").hidden = !open;
    if (open && !S().docs.includes(d.dataset.doc)) { S().docs.push(d.dataset.doc); Store.save(); refresh(); } return; }
  if (t.dataset.ann) { const was = t.getAttribute("aria-expanded") === "true"; $$(".ann").forEach(a => a.setAttribute("aria-expanded","false"));
    const n = $("#annNote"); if (was) { n.hidden = true; return; } t.setAttribute("aria-expanded","true"); n.textContent = ANNOT[t.dataset.ann]; n.hidden = false; return; }
  if (t.dataset.lab) return setLab(t.dataset.lab);
  if (t.dataset.pick) { const [k,v] = t.dataset.pick.split(":"); return deckPick(k, +v); }
  if (t.dataset.deck) { const [k,v] = t.dataset.deck.split(":"); return deckMove(k, +v); }
  if (t.dataset.round) { const [k,v] = t.dataset.round.split(":"); return newRound(k, v === "same"); }
  if (t.dataset.nbf) { S().ui.nbf = t.dataset.nbf; Store.save(); return renderNotebook(); }
  if (t.dataset.check) { const k = t.dataset.check, st = S().lab[k] = S().lab[k] || {ans:{}}; st.checked = true; Store.save(); renderExercise(k); return; }
  if (t.dataset.reset) { S().lab[t.dataset.reset] = {ans:{}, checked:false}; Store.save(); renderExercise(t.dataset.reset); return; }
  if (t.id === "case2check") { const v = $('input[name="case2"]:checked'); if (!v) return toast("Choose an answer first"); S().case2 = +v.value; Store.save(); renderCase2(); refresh(); return; }
  if (t.id === "case2reset") { S().case2 = null; Store.save(); renderCase2(); return; }
  if (t.dataset.chip) { const [i,k] = t.dataset.chip.split(":").map(Number), p = S().sem.picks[i], j = p.indexOf(k); if (j >= 0) p.splice(j,1); else p.push(k); Store.save(); t.setAttribute("aria-pressed", j < 0); return; }
  if (t.id === "readersCheck") { if (!S().sem.picks.some(p => p.length)) return toast("Tap the evidence each reader leans on first"); S().sem.checked = true; Store.save(); renderReaders(); refresh(); return; }
  if (t.id === "readersReset") { S().sem = {picks:[[],[],[]], checked:false}; Store.save(); renderReaders(); return; }
  if (t.dataset.qnav) { const c = S().exam.current; return examGo((c.pos || 0) + +t.dataset.qnav); }
  if (t.dataset.qgo) return examGo(+t.dataset.qgo);
  if (t.dataset.rvf) { S().exam.rvf = t.dataset.rvf; Store.save(); return renderExam(); }
  if (t.id === "sem1show") { const n = $("#sem1notes"), o = n.hidden; n.hidden = !o; t.setAttribute("aria-expanded", o); t.textContent = o ? "Hide the seminar notes" : "Compare with the seminar notes"; return; }
  if (t.id === "examStart") { startExam(); return; }
  if (t.id === "sendWritten") { sendWritten(); return; }
  if (t.id === "examLast") { S().exam.view = "result"; Store.save(); renderExam(); return; }
  if (t.id === "examBack") { S().exam.view = null; Store.save(); renderExam(); return; }
  if (t.id === "examAbandon") { abandonExam(); return; }
  if (t.dataset.mv) { const [id,pos,d] = t.dataset.mv.split(":"), cur = S().exam.current, q = cur.qs.find(x => x.id === id), ord = (cur.order[id] || q.options.map((_, k) => k)).slice(), i = +pos, j = i + +d;
    [ord[i],ord[j]] = [ord[j],ord[i]]; cur.order[id] = ord; saveExamSoon(); renderPaper(cur); $(`[data-mv="${id}:${j}:${d}"]`)?.focus() || $(`[data-mv="${id}:${j}:${-d}"]`)?.focus(); return; }
  if (t.dataset.del) { if (confirm("Delete this note?")) { S().notes = S().notes.filter(n => n.id !== t.dataset.del); Store.save(); renderMargin(); } return; }
  if (t.dataset.edit) { const n = S().notes.find(x => x.id === t.dataset.edit); editing = n.id; $("#mText").value = n.text; setQuote(n.quote || ""); $("#mAdd").textContent = "Save changes"; $("#mText").focus(); return; }
  if (t.dataset.mode) return askScholar("", t.dataset.mode, t.textContent);
  if (t.dataset.reveal) { t.outerHTML = `<span class="cites">Answer: ${esc(t.dataset.reveal)}</span>`; return; }
});
on(document, "change", (e) => {
  const t = e.target;
  if (t.type === "radio" && t.name.includes("-") && EXERCISES[t.name.split("-")[0]]) { const [k,i] = t.name.split("-"); const st = S().lab[k] = S().lab[k] || {ans:{}, checked:false}; st.ans[i] = +t.value; Store.save(); return; }
  if (t.type === "radio" && S().exam.current && S().exam.current.qs.some(q => q.id === t.name)) { S().exam.current.ans[t.name] = +t.value; saveExamSoon(); $(`[data-qid="${t.name}"]`)?.classList.add("ans"); return; }
  if (t.id === "onlyWrong") { S().exam.onlyWrong = t.checked; Store.save(); renderExam(); }
});
on(document, "input", (e) => {
  const t = e.target;
  if (t.dataset.reflect) { S().reflect[t.dataset.reflect] = t.value; Store.save(); refreshSoon(); const sv = $(`[data-saved="${t.dataset.reflect}"]`); if (sv) sv.textContent = "Saved"; }
  if (t.id === "wr" && S().exam.current) { S().exam.current.written = t.value; saveExamSoon(); wordCount(); }
  if (t.id === "wr2") { S().reflect.written = t.value; Store.save(); const n = WORDS(t.value); $("#wr2Count").textContent = `${n} words${n < MINW ? ` · ${MINW - n} more to send` : ""}`; $("#sendWritten").disabled = n < MINW; }
});
on(document, "submit", (e) => {
  if (e.target.id === "paper") { e.preventDefault(); submitPaper(); }
  if (e.target.id === "askForm") { e.preventDefault(); const v = $("#askIn").value.trim(); if (v) { askScholar(v); $("#askIn").value = ""; } }
});
function askScholar(question, mode, label) {
  const ex = !!S().exam.current;
  const r = Scholar.ask({question, mode, sectionId:S().sec, examInProgress:ex});
  const chat = $("#chat");
  chat.insertAdjacentHTML("beforeend", `<div class="msg you">${esc(question || label)}</div><div class="msg sch ${r.kind === "refuse" ? "refuse" : ""}"><span class="who">Scholar · demonstration</span>${r.html}${r.answer ? `<br><button class="linkbtn" data-reveal="${esc(r.answer)}">Show the answer</button>` : ""}${r.cites && r.cites.length ? `<span class="cites">Sources: ${r.cites.map(c => `<button class="linkbtn" data-openref="${c}">[${c}]</button>`).join(" ")}</span>` : ""}</div>`);
  chat.scrollTop = chat.scrollHeight;
}
$("#mAdd").addEventListener("click", addNote);
$("#mClearQuote").addEventListener("click", () => setQuote(""));
$("#tNav").addEventListener("click", () => togglePanel("nav"));
$("#tComp").addEventListener("click", () => togglePanel("comp"));
$("#tRead").addEventListener("click", () => { const u = S().ui; u.reading = !u.reading; applyUI(); root.classList.remove("m-nav","m-comp"); syncMobile(); toast(u.reading ? "Reading mode: press R to leave" : "Reading mode off"); });
$("#tBm").addEventListener("click", toggleBookmark);
$("#mbNav").addEventListener("click", () => togglePanel("nav"));
$("#mbComp").addEventListener("click", () => togglePanel("comp"));
$("#mbPrev").addEventListener("click", () => step(-1));
$("#mbNext").addEventListener("click", () => step(1));
$("#scrim").addEventListener("click", () => { root.classList.remove("m-nav","m-comp"); syncMobile(); });
$("#nbExport").addEventListener("click", exportNotebook);
$("#nbClear").addEventListener("click", () => { if (confirm("Clear all your notes, bookmarks, answers and progress for this lesson? This cannot be undone.")) { Store.reset(); boot(); toast("Cleared"); } });
$("#keysBtn").addEventListener("click", () => $("#keysDlg").showModal());
$("#keysClose").addEventListener("click", () => $("#keysDlg").close());
$$(".tabs [role=tab]").forEach(b => b.addEventListener("click", () => setTab(b.id.slice(4))));
$(".tabs").addEventListener("keydown", (e) => { const order = ["margin","words","sources","scholar"], i = order.indexOf(S().ui.tab);
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); setTab(order[(i + (e.key === "ArrowRight" ? 1 : 3)) % 4], true); } });
on(document, "keydown", (e) => {
  if (e.target.matches?.(".hot, .ann, .term") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", {bubbles:true})); return; }
  const dk = e.target.closest?.(".deck");
  if (dk && !e.metaKey && !e.ctrlKey && !e.altKey) { const key = dk.dataset.deckkey;
    if (e.key === "ArrowRight") { e.preventDefault(); return deckMove(key, 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); return deckMove(key, -1); }
    if (/^[1-3]$/.test(e.key) && +e.key <= EXERCISES[key].cats.length) { e.preventDefault(); return deckPick(key, +e.key - 1); } }
  if (e.key === "Escape") { hidePop(); $("#selbtn").style.display = "none"; root.classList.remove("m-nav","m-comp"); syncMobile(); return; }
  if (e.target.closest?.("input, textarea, select, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === "[") togglePanel("nav"); else if (k === "]") togglePanel("comp");
  else if (k === "r" || k === "R") $("#tRead").click();
  else if (k === "n" || k === "N") step(1); else if (k === "p" || k === "P") step(-1);
  else if (k === "b" || k === "B") toggleBookmark();
  else if (k === "/") { e.preventDefault(); openComp("scholar"); setTimeout(() => $("#askIn").focus(), 60); }
  else if (k === "?") $("#keysDlg").showModal();
});
/* Select text in the lesson to quote it in a margin note. */
on(document, "mouseup", (e) => {
  const b = $("#selbtn"); if (e.target === b) return;
  setTimeout(() => { const sel = getSelection(), txt = sel.toString().trim();
    if (!txt || txt.length < 3 || !sel.anchorNode || !$("#main").contains(sel.anchorNode)) { b.style.display = "none"; return; }
    const r = sel.getRangeAt(0).getBoundingClientRect(); b.style.left = (r.left + scrollX) + "px"; b.style.top = (r.top + scrollY - 40) + "px"; b.style.display = "block"; b._txt = txt.slice(0, 400); }, 10);
});
$("#selbtn").addEventListener("click", () => { const b = $("#selbtn"); setQuote(b._txt); b.style.display = "none"; getSelection().removeAllRanges(); openComp("margin"); $("#mText").focus(); });
on(window, "hashchange", () => { const id = location.hash.slice(1); if (id && id !== S().sec) go(id, {noHash:true}); });

function boot() {
  fillImages(); renderTimeline(); renderPlate(); renderVocab(); renderRefs();
  Object.keys(EXERCISES).forEach(k => renderDeck(k)); setLab(S().ui.lab && $("#lab-" + S().ui.lab) ? S().ui.lab : ($("#labTabs [data-lab]") ? $("#labTabs [data-lab]").dataset.lab : "plate")); renderCase2(); renderReaders();
  /* Enrolled students are addressed by first name. */
  if (ctx.studentFirstName) $$(".salute").forEach(el => { if (/^Dear Student,?$/.test(el.textContent.trim())) el.textContent = `Dear ${ctx.studentFirstName},`; });
  /* Saved text goes in as the box's own content: a value set while its part is hidden may not be painted until touched. */
  $$("[data-reflect]").forEach(t => { const v = S().reflect[t.dataset.reflect] || ""; t.defaultValue = v; t.value = v; });
  if (isMobile()) { S().ui.reading = false; }
  if (window.self !== window.top) $("#nbExport").hidden = true;
  if (!S().reached) S().reached = {};
  applyUI(); setTab(S().ui.tab || "margin");
  const h = location.hash.slice(1);
  go($(`section[data-sec="${h}"]`) ? h : (S().sec || "letter"), {keepScroll:false});
  checkComplete();
  { const w = $("#tlWrap"), k = $("#tl .key"); if (w && k) w.scrollLeft = k.offsetLeft - w.clientWidth/2; }
}
boot();

  return () => {
    LISTENERS.forEach(([t, type, fn, o]) => t.removeEventListener(type, fn, o));
    clearTimeout(Store.t); if (Store.t) Store.flush();
    root.innerHTML = ""; root.className = "";
    document.documentElement.classList.remove("anw-lesson-open");
  };
}
