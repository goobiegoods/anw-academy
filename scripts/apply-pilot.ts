/**
 * Puts the rewritten pilot letters (prisma/curriculum/pilot/*) into a
 * database, matching lessons by course, module order and lesson order.
 * Also writes design/pilot/<course>.md, a readable copy for comments.
 *
 * Dry run by default. Local:
 *   DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:54329/postgres npx ts-node --transpile-only --project tsconfig.verify.json scripts/apply-pilot.ts --apply
 * It only touches the lessons listed; titles, ids, progress and plates are kept.
 */
import * as fs from "fs";
import * as path from "path";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { HISTORY_OF_HOMEOPATHY, type PilotLesson } from "../prisma/curriculum/pilot/history-of-homeopathy";

const COURSES: Record<string, PilotLesson[]> = { "history-of-homeopathy": HISTORY_OF_HOMEOPATHY };
const apply = process.argv.includes("--apply");

function markdown(course: string, title: string, lessons: { title: string; l: PilotLesson }[]) {
  const out: string[] = [`# ${title} · pilot letters for review`, "", "Write your comments anywhere in this file, or tell Claude. Edits can also be made in the Office (Courses → this course → a lesson).", ""];
  lessons.forEach(({ title: t, l }, i) => {
    out.push(`---`, "", `## Letter ${i + 1}: ${t}`, "", `*Opening:* ${l.letterIntro}`, "");
    for (const c of l.cards) {
      if (c.type === "hook") out.push(c.body, "");
      if (c.type === "teaching" || c.type === "deeper") out.push(`### ${c.title}`, "", c.body, "");
      if (c.type === "principle") out.push(`> **The principle:** ${c.text}`, "");
      if (c.type === "quote") out.push(`**${c.title}**`, "", `> ${/paraphrase/i.test(c.source) ? c.quote : `“${c.quote}”`}`, `> — ${c.source}`, "", c.context, "");
      if (c.type === "clinical") out.push(`### A case to think about`, "", `*${c.scenario}*`, "", c.body, "");
      if (c.type === "objectives") out.push(`### What to carry away`, "", ...c.items.map((x) => `- ${x}`), "");
      if (c.type === "vocabulary") out.push(`### Words to know`, "", ...c.terms.map((x) => `- **${x.name}**: ${x.definition}`), "");
      if (c.type === "reflection") out.push(`### Write back`, "", c.prompt, "", `### The examination (three are asked at a time, in turn)`, "", ...c.quizQuestions.map((q, j) => `${j + 1}. ${q.q}  \n   ✓ ${q.opts[q.correct.charCodeAt(0) - 97]}  \n   *${q.explanation}*`), "");
    }
    out.push(`*Printed margin notes:* ${l.printedNotes.join(" / ")}`, "");
  });
  const dir = path.join(process.cwd(), "design", "pilot");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${course}.md`), out.join("\n"));
}

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Set DATABASE_URL.");
  const prisma = new PrismaClient({ adapter: new PrismaPg(new Pool({ connectionString: url, max: 1 })) });
  for (const [slug, lessons] of Object.entries(COURSES)) {
    const course = await prisma.course.findUnique({ where: { slug }, include: { modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" } } } } } });
    if (!course) { console.log(`Course ${slug} not found; skipped.`); continue; }
    const matched: { title: string; l: PilotLesson; id: string }[] = [];
    for (const l of lessons) {
      const target = course.modules[l.module - 1]?.lessons[l.order - 1];
      if (!target) { console.log(`No lesson at module ${l.module}, position ${l.order}; skipped.`); continue; }
      matched.push({ title: target.title, l, id: target.id });
    }
    markdown(slug, course.title, matched);
    for (const m of matched) {
      console.log(`${apply ? "Writing" : "Would write"}: ${m.title}`);
      if (apply) await prisma.lesson.update({ where: { id: m.id }, data: { letterIntro: m.l.letterIntro, printedNotes: m.l.printedNotes, content: JSON.stringify({ cards: m.l.cards }) } });
    }
  }
  if (!apply) console.log("Dry run. Add --apply to write.");
  await prisma.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
