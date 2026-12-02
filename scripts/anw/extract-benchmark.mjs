/**
 * Turns the approved benchmark (design/benchmark/lesson-02-cinchona.html) into an
 * ANW lesson document (prisma/curriculum/anw/history-of-homeopathy-02.json), so the
 * app renders exactly the content that was approved.
 *
 *   node scripts/anw/extract-benchmark.mjs
 *
 * Prose keeps light inline tokens so it stays editable in the Office:
 *   [[D:2]]            evidence mark D, opening reference 2 (marks: D R T I C)
 *   {{key|label}}      a vocabulary term
 *   «key|text»         an annotated phrase in an original-language text
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..", "..");
const html = fs.readFileSync(path.join(root, "design", "benchmark", "lesson-02-cinchona.html"), "utf8");
const script = html.slice(html.lastIndexOf("<script>") + 8, html.lastIndexOf("</script>"));

/* Read a `const NAME = <literal>;` declaration with a small bracket/string-aware scanner. */
function literal(name) {
  const start = script.indexOf(`const ${name} = `);
  if (start < 0) throw new Error(`missing const ${name}`);
  let i = start + `const ${name} = `.length, depth = 0, q = null;
  const from = i;
  for (; i < script.length; i++) {
    const c = script[i];
    if (q) { if (c === "\\") { i++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === "`") { q = c; continue; }
    if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) depth--;
    else if (c === ";" && depth === 0) break;
  }
  return vm.runInNewContext("(" + script.slice(from, i) + ")");
}

/* Inner HTML of each lesson part. */
function section(id) {
  const m = html.match(new RegExp(`<section class="sec[^"]*" data-sec="${id}"[^>]*>([\\s\\S]*?)\\n</section>`));
  if (!m) throw new Error(`missing section ${id}`);
  return tokenise(m[1].trim());
}
function tokenise(s) {
  return s
    .replace(/<button class="ev" data-ev="([DRTIC])" data-ref="(\d*)">\1<\/button>/g, (_, ev, ref) => `[[${ev}:${ref}]]`)
    .replace(/<span class="term" role="button" tabindex="0" data-term="([a-z0-9]+)">([\s\S]*?)<\/span>/g, (_, k, label) => `{{${k}|${label}}}`)
    .replace(/<span class="ann" role="button" tabindex="0" data-ann="([a-z0-9]+)" aria-expanded="false">([\s\S]*?)<\/span>/g, (_, k, t) => `«${k}|${t}»`);
}

const data = {};
for (const n of ["SECTIONS", "REFS", "VOCAB", "PRINTED", "TIMELINE", "ANNOT", "PLATE_NOTES", "EXERCISES", "WRITTEN", "QUIZ_ME",
  "SCHOLAR_KB", "SCHOLAR_EXPLAIN", "SCHOLAR_DOCTRINE", "SCHOLAR_COMPARE", "EVID", "READERS", "CASE2"]) data[n] = literal(n);
delete data.SCHOLAR_EXPLAIN.l1;
data.MINW = literal("MINW");
data.PASS = 7;
data.NQ = 9;

const doc = {
  format: "anw-lesson/1",
  meta: {
    courseLabel: "Course 301.1",
    lessonNo: "II",
    school: "School of Homeopathic Studies",
    title: "Cinchona and the Principle of Similars",
    subtitle: "Hahnemann's footnote of 1790, and what it did and did not show",
    plateCaption: "Köhler's cinchona plate",
    plate: { title: "Cinchona", latinName: "Cinchona calisaya", artKey: "umbel:#e2a7b4" },
  },
  assets: {
    koehler: "/lessons/history-of-homeopathy/koehler-cinchona-calisaya-179.jpg",
    hahnemann: "/lessons/history-of-homeopathy/hahnemann-1835-svetozor.jpg",
  },
  sections: Object.fromEntries(["letter", "objectives", "lecture", "archives", "laboratory", "seminar", "notebook", "examination"].map((id) => [id, section(id)])),
  data,
  /* Server only: never sent to the browser. */
  exam: { pool: literal("POOL"), slots: literal("SLOTS"), objectives: literal("OBJ") },
};

const out = path.join(root, "prisma", "curriculum", "anw", "history-of-homeopathy-02.json");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(doc, null, 1));
const stats = Object.fromEntries(Object.entries(doc.sections).map(([k, v]) => [k, v.length]));
console.log("written", path.relative(root, out), JSON.stringify(stats), "pool", doc.exam.pool.length);
