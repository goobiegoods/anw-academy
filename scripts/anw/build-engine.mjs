/**
 * One-time conversion of the approved benchmark into the app's lesson engine.
 *
 *   node scripts/anw/build-engine.mjs
 *
 * Writes:
 *   components/anw-lesson/engine.js    mountAnwLesson(root, ctx): the benchmark's behaviour,
 *                                      with storage through /api/anw/* and the exam drawn and
 *                                      marked on the server
 *   components/anw-lesson/shell.js     the page frame (sections come from the lesson document)
 *   components/anw-lesson/anw-lesson.css   the benchmark's styles, scoped under .anw-lesson
 *
 * After this conversion the three files are maintained by hand; rerunning overwrites them.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..");
const src = fs.readFileSync(path.join(root, "design", "benchmark", "lesson-02-cinchona.html"), "utf8");
const outDir = path.join(root, "components", "anw-lesson");
fs.mkdirSync(outDir, { recursive: true });

const count = (s, a) => s.split(a).length - 1;
function rep(s, a, b, n = 1) { const c = count(s, a); if (c !== n) throw new Error(`expected ${n}, found ${c}: ${a.slice(0, 90)}`); return s.split(a).join(b); }
function cut(s, from, to, repl) { const i = s.indexOf(from), j = s.indexOf(to, i + from.length); if (i < 0 || j < 0) throw new Error("cut: " + from.slice(0, 60)); return s.slice(0, i) + repl + s.slice(j); }
/* Replace `const NAME = <literal>;` (bracket- and string-aware) */
function constDecl(s, name, repl) {
  const start = s.indexOf(`const ${name} = `);
  if (start < 0) throw new Error("const " + name);
  let i = start + `const ${name} = `.length, depth = 0, q = null;
  for (; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === "\\") { i++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === "`") { q = c; continue; }
    if ("([{".includes(c)) depth++; else if (")]}".includes(c)) depth--; else if (c === ";" && depth === 0) break;
  }
  return s.slice(0, start) + repl + s.slice(i + 1);
}

/* ================= CSS, scoped ================= */
const css = src.slice(src.indexOf("<style>") + 7, src.indexOf("</style>"));
function scopeSel(sel) {
  sel = sel.trim();
  if (!sel) return sel;
  if (sel === ":root" || sel === "html" || sel === "html,body") return ".anw-lesson";
  if (sel === "*") return ".anw-lesson,.anw-lesson *";
  if (/^body\b/.test(sel)) return sel.replace(/^body/, ".anw-lesson");
  return ".anw-lesson " + sel;
}
function scopeRules(block) {
  let out = "", i = 0;
  while (i < block.length) {
    const open = block.indexOf("{", i);
    if (open < 0) { out += block.slice(i); break; }
    const head = block.slice(i, open).trim();
    if (head.startsWith("@media")) {
      let depth = 1, j = open + 1;
      while (depth && j < block.length) { if (block[j] === "{") depth++; else if (block[j] === "}") depth--; j++; }
      out += `${head}{${scopeRules(block.slice(open + 1, j - 1))}}\n`; i = j; continue;
    }
    if (head.startsWith("@keyframes")) {
      let depth = 1, j = open + 1;
      while (depth && j < block.length) { if (block[j] === "{") depth++; else if (block[j] === "}") depth--; j++; }
      out += block.slice(i, j).trim() + "\n"; i = j; continue;
    }
    const close = block.indexOf("}", open);
    const sels = head.replace(/\/\*[\s\S]*?\*\//g, "").split(",").map(scopeSel).filter(Boolean).join(",");
    out += `${sels}{${block.slice(open + 1, close)}}\n`;
    i = close + 1;
  }
  return out;
}
let scoped = scopeRules(css.replace(/\/\*[\s\S]*?\*\//g, ""));
scoped = scoped.replace(/"EB Garamond",/g, 'var(--font-garamond),"EB Garamond",').replace(/"IBM Plex Mono",/g, 'var(--font-plex-mono),"IBM Plex Mono",');
scoped += `
/* app additions */
.anw-lesson .lessons a{width:100%;text-align:left;padding:9px 2px;display:grid;grid-template-columns:30px 1fr;gap:6px;font-size:16.5px;line-height:1.25;min-height:44px;align-items:center;color:inherit;text-decoration:none}
.anw-lesson .lessons a[aria-current="page"]{font-weight:500}
.anw-lesson .lessons a .n{font:500 11px var(--mono);color:var(--brass)}
.anw-lesson .top .back{color:#e6dcc6;text-decoration:none;font:500 11px var(--mono);letter-spacing:.1em;text-transform:uppercase;margin-right:6px}
`;
fs.writeFileSync(path.join(outDir, "anw-lesson.css"), "/* Generated from design/benchmark/lesson-02-cinchona.html by scripts/anw/build-engine.mjs, then maintained by hand. */\n" + scoped);

/* ================= Shell markup ================= */
let shell = src.slice(src.indexOf('<a class="skip"'), src.indexOf("<script>"));
shell = cut(shell, '<div class="protobar"', '<div class="shell">', "");
shell = rep(shell, '<a class="mark" href="#letter" aria-label="Academy of Natural Wellness, School of Homeopathic Studies: go to the start of the lesson">',
  '<a class="back" href="/dashboard" aria-label="Back to your Study">← Study</a>\n  <a class="mark" href="#letter" aria-label="Go to the start of the lesson">');
shell = rep(shell, "<i>School of Homeopathic Studies</i>", "<i>%%SCHOOL%%</i>");
shell = rep(shell, "<h2>Course 301.1</h2>", "<h2>%%COURSE_LABEL%%</h2>");
shell = rep(shell, '<p class="course">History of Homeopathy<small>School of Homeopathic Studies</small></p>', '<p class="course">%%COURSE_TITLE%%<small>%%SCHOOL%%</small></p>');
shell = rep(shell, '<span id="kickLeft">Course 301.1 · Lesson II</span><span id="kickRight">2 of 6</span>', '<span id="kickLeft">%%KICK_LEFT%%</span><span id="kickRight">%%KICK_RIGHT%%</span>');
shell = rep(shell, '<h1 id="lessonTitle">Cinchona and the Principle of Similars</h1>', '<h1 id="lessonTitle">%%TITLE%%</h1>');
shell = rep(shell, `<p class="sub" id="lessonSub">Hahnemann's footnote of 1790, and what it did and did not show</p>`, '<p class="sub" id="lessonSub">%%SUBTITLE%%</p>');
shell = cut(shell, '    <div class="wrap">', '      <div class="req"', '    <div class="wrap">\n%%SECTIONS%%\n');
shell = rep(shell, '<p class="keys">', '<p><button id="keysBtn" class="linkbtn" type="button">Keyboard shortcuts</button></p><p class="keys">');
shell = cut(shell, '<p class="demo"><b>Demonstration.</b>', "</p>", '<p class="demo"><b>Preview.</b> Scholar answers from notes the Academy has prepared for this lesson, matched to your question by keywords. It is not a live AI tutor, and it will not help with the examination');
fs.writeFileSync(path.join(outDir, "shell.js"), "/* Generated by scripts/anw/build-engine.mjs; maintained by hand. */\nexport const SHELL = " + JSON.stringify(shell) + ";\n");

/* ================= Engine ================= */
let js = src.slice(src.lastIndexOf("<script>") + 8, src.lastIndexOf("</script>"));
js = rep(js, '"use strict";', "");
for (const n of ["SECTIONS", "REFS", "VOCAB", "PRINTED", "TIMELINE", "ANNOT", "PLATE_NOTES", "EXERCISES", "WRITTEN", "QUIZ_ME", "SCHOLAR_KB", "SCHOLAR_EXPLAIN",
  "SCHOLAR_DOCTRINE", "SCHOLAR_COMPARE", "EVID", "READERS", "CASE2", "MINW"]) js = constDecl(js, n, `const ${n} = D.${n};`);
js = constDecl(js, "LESSONS", "const LESSONS = ctx.lessons;");
js = constDecl(js, "POOL", "");
js = constDecl(js, "SLOTS", "");
js = constDecl(js, "OBJ", "");
js = constDecl(js, "IMAGES", "const IMAGES = ctx.doc.assets;");
js = rep(js, "const PASS = 7, NQ = 9;", "const PASS = D.PASS, NQ = D.NQ;");

js = cut(js, "/* ---------- Store (local persistence", "/* ---------- helpers ---------- */", `/* ---------- Store: saved to the student's account through /api/anw/state ---------- */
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
  toast(\`Lesson complete. \${ctx.doc.meta.plateCaption || "The lesson's plate"} has been added to your collection.\`);
  if (S().sec === "examination") renderExam();
}

`);

/* go(): titles from the document; no Lesson I opening inside this page */
js = rep(js, `  $("#kickLeft").textContent = isL1 ? "Course 301.1 · Lesson I" : "Course 301.1 · Lesson II";
  $("#kickRight").textContent = isL1 ? "1 of 6" : "2 of 6";
  $("#lessonTitle").textContent = isL1 ? "Hahnemann's Dissatisfaction" : "Cinchona and the Principle of Similars";
  $("#lessonSub").textContent = isL1 ? "Lesson I: the opening, refined" : "Hahnemann's footnote of 1790, and what it did and did not show";
`, "");
js = rep(js, `function examPassed() { return S().exam.attempts.some(a => a.submitted && a.score >= PASS); }`, `function examPassed() { return !!S().standing.examPassed || S().exam.attempts.some(a => a.score >= PASS); }`);
js = cut(js, "function checkComplete() {", "function syncFocus()", "function checkComplete() { /* completion is decided by the server; see onCompletion */ }\n");
js = rep(js, `function syncFocus() { const c = S().exam.current; document.body.classList.toggle("focus", S().sec === "examination" && !!c && !c.submitted); }`,
  `function syncFocus() { const c = S().exam.current; root.classList.toggle("focus", S().sec === "examination" && !!c); }`);

/* course navigation: real links to the course's lessons */
js = cut(js, '  $("#lessonList").innerHTML = LESSONS.map(', "\n  $(\"#secList\")",
  '  $("#lessonList").innerHTML = LESSONS.map(l => `<li>${l.href ? `<a href="${l.href}" ${l.current ? \'aria-current="page"\' : ""}><span class="n">${l.n}</span><span>${esc(l.t)}<span class="soon">${esc(l.state)}</span></span></a>` : `<button disabled><span class="n">${l.n}</span><span>${esc(l.t)}<span class="soon">${esc(l.state)}</span></span></button>`}</li>`).join("");');

/* examination: drawn and marked on the server */
js = cut(js, "function drawPaper() {", "function renderExam() {", "");
js = cut(js, "function renderExam() {", "/* ---------- Popover for vocabulary", fs.readFileSync(path.join(import.meta.dirname, "engine-exam.js"), "utf8") + "\n");

/* events */
js = rep(js, `  if (t.id === "examStart") { S().exam.current = drawPaper(); S().exam.view = null; Store.save(); syncFocus(); renderExam(); window.scrollTo({top:0}); return; }`, `  if (t.id === "examStart") { startExam(); return; }`);
js = cut(js, `  if (t.id === "sendWritten") {`, `\n  if (t.id === "examLast")`, `  if (t.id === "sendWritten") { sendWritten(); return; }`);
js = cut(js, `  if (t.id === "examAbandon") {`, `\n  if (t.dataset.mv)`, `  if (t.id === "examAbandon") { abandonExam(); return; }`);
js = rep(js, "ord = (cur.order[id] || q.perm).slice()", "ord = (cur.order[id] || q.options.map((_, k) => k)).slice()");
js = rep(js, "[ord[i],ord[j]] = [ord[j],ord[i]]; cur.order[id] = ord; Store.save(); renderPaper(cur);", "[ord[i],ord[j]] = [ord[j],ord[i]]; cur.order[id] = ord; saveExamSoon(); renderPaper(cur);");
js = rep(js, `  if (t.type === "radio" && S().exam.current && POOL.some(p => p.id === t.name)) { S().exam.current.ans[t.name] = +t.value; Store.save();`,
  `  if (t.type === "radio" && S().exam.current && S().exam.current.qs.some(q => q.id === t.name)) { S().exam.current.ans[t.name] = +t.value; saveExamSoon();`);
js = rep(js, `  if (t.id === "wr" && S().exam.current) { S().exam.current.written = t.value; Store.save(); wordCount(); }`, `  if (t.id === "wr" && S().exam.current) { S().exam.current.written = t.value; saveExamSoon(); wordCount(); }`);
js = rep(js, `sv.textContent = "Saved in this browser";`, `sv.textContent = "Saved";`);
js = rep(js, `const ex = S().exam.current && !S().exam.current.submitted;`, `const ex = !!S().exam.current;`);
js = rep(js, `POOL.some(p => similar(q, p.q))`, `(S().exam.current ? S().exam.current.qs : []).some(p => similar(q, p.q))`);
js = rep(js, `  if (!Store.ok) toast("This browser is not allowing local storage; your work will not be kept.");\n`, "");

/* page-level listeners are removed when the page unmounts */
js = js.split("document.addEventListener(").join("on(document, ").split("window.addEventListener(").join("on(window, ");
js = js.split("document.body.classList").join("root.classList");
js = rep(js, "const u = S().ui, b = document.body;", "const u = S().ui, b = root;");

const engine = `/* Generated from design/benchmark/lesson-02-cinchona.html by scripts/anw/build-engine.mjs, then maintained by hand.
   mountAnwLesson(root, ctx) renders an ANW-format lesson into root and returns a cleanup function.
   ctx: { lessonId, doc (client document), lessons, state, exam: {attempts, current}, written, standing, completedAt, meta: {kickLeft, kickRight, courseTitle, courseLabel} } */
import { SHELL } from "./shell.js";

export function mountAnwLesson(root, ctx) {
  const D = ctx.doc.data;
  const LISTENERS = [];
  const on = (t, type, fn, o) => { t.addEventListener(type, fn, o); LISTENERS.push([t, type, fn, o]); };
  const escText = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const sections = D.SECTIONS.map((x) => \`<section class="sec prose" data-sec="\${x.id}" \${x.id === "letter" ? "" : "hidden"} aria-label="\${escText(x.title)}">\${ctx.doc.sections[x.id] || ""}</section>\`).join("\\n");
  root.classList.add("anw-lesson");
  root.innerHTML = SHELL
    .split("%%SCHOOL%%").join(escText(ctx.doc.meta.school))
    .split("%%COURSE_LABEL%%").join(escText(ctx.meta.courseLabel))
    .split("%%COURSE_TITLE%%").join(escText(ctx.meta.courseTitle))
    .split("%%KICK_LEFT%%").join(escText(ctx.meta.kickLeft))
    .split("%%KICK_RIGHT%%").join(escText(ctx.meta.kickRight))
    .split("%%TITLE%%").join(escText(ctx.doc.meta.title))
    .split("%%SUBTITLE%%").join(escText(ctx.doc.meta.subtitle))
    .split("%%SECTIONS%%").join(sections);
${js}
  return () => {
    LISTENERS.forEach(([t, type, fn, o]) => t.removeEventListener(type, fn, o));
    clearTimeout(Store.t); if (Store.t) Store.flush();
    root.innerHTML = ""; root.className = "";
  };
}
`;
fs.writeFileSync(path.join(outDir, "engine.js"), engine);
console.log("written engine.js", engine.length, "shell.js", shell.length, "anw-lesson.css", scoped.length);
