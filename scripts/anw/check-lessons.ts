/**
 * Checks every ANW lesson document in prisma/curriculum/anw:
 * structure (validator), blueprint coverage over many papers, answer balance,
 * unexpanded tokens, references used but not listed, and banned phrases.
 *   npx ts-node --transpile-only --project tsconfig.verify.json scripts/anw/check-lessons.ts
 */
import * as fs from "fs";
import * as path from "path";
import { validateAnwLesson } from "../../lib/anw-lesson/validate";
import { drawPaper } from "../../lib/anw-lesson/logic";
import { renderLessonHtml } from "../../lib/anw-lesson/html";

const BANNED = [/hold both/i, /that is not nothing/i, /here is the part this school will not hide/i, /journey/i, /unlock/i, /empower/i, /game[- ]changer/i];
const dir = path.join(process.cwd(), "prisma", "curriculum", "anw");
let failed = false;
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
  const doc = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  const problems = validateAnwLesson(doc);
  let uncovered = 0, unbalanced = 0;
  const objectives = [...new Set(Object.values(doc.exam.objectives as Record<string, number[]>).flat())];
  for (let i = 0; i < 300; i++) {
    const d = drawPaper(doc.exam);
    const cov = new Set(d.flatMap((q) => doc.exam.objectives[q.id] ?? []));
    if (!objectives.every((o) => cov.has(o))) uncovered++;
    const c = [0, 0, 0, 0];
    d.filter((q) => doc.exam.pool.find((p: { id: string; type?: string }) => p.id === q.id)?.type !== "order").forEach((q) => c[q.perm.indexOf(0)]++);
    if (Math.max(...c) - Math.min(...c) > 1) unbalanced++;
  }
  const html = Object.values(doc.sections as Record<string, string>).map(renderLessonHtml).join("");
  const text = JSON.stringify(doc);
  const leftover = /\[\[[A-Z]:\d*\]\]|\{\{[a-z0-9]+\||«[a-z0-9]+\|/.test(html);
  const refsUsed = [...html.matchAll(/data-ref="(\d+)"/g)].map((m) => +m[1]);
  const missingRefs = [...new Set(refsUsed.filter((r) => !doc.data.REFS[r]))];
  const termsUsed = [...html.matchAll(/data-term="([a-z0-9]+)"/g)].map((m) => m[1]);
  const missingTerms = [...new Set(termsUsed.filter((t) => !doc.data.VOCAB[t]))];
  const annsUsed = [...html.matchAll(/data-ann="([a-z0-9]+)"/g)].map((m) => m[1]);
  const missingAnns = [...new Set(annsUsed.filter((a) => !doc.data.ANNOT?.[a]))];
  const banned = BANNED.filter((b) => b.test(text)).map(String);
  const keyDoc = doc.data.REQUIRE?.keyDoc?.id;
  const keyDocMissing = keyDoc && !html.includes(`data-doc="${keyDoc}"`);
  const bad = problems.length || uncovered || unbalanced || leftover || missingRefs.length || missingTerms.length || missingAnns.length || banned.length || keyDocMissing;
  if (bad) failed = true;
  console.log(`${bad ? "FAIL" : "ok  "} ${file}: problems=${problems.length ? JSON.stringify(problems) : 0} uncovered=${uncovered} unbalanced=${unbalanced} leftoverTokens=${leftover} missingRefs=${JSON.stringify(missingRefs)} missingTerms=${JSON.stringify(missingTerms)} missingAnns=${JSON.stringify(missingAnns)} banned=${JSON.stringify(banned)} keyDocMissing=${!!keyDocMissing} marks=${(html.match(/class="ev"/g) || []).length}`);
}
process.exit(failed ? 1 : 0);
