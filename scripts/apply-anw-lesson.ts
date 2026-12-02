/**
 * Puts an ANW-format lesson document into a database, by course slug and
 * module/lesson position, and makes sure the lesson has its examination
 * (a Quiz) and its written answer (an Assignment for the mentor queue).
 * The title is set from the document (meta.title); id, progress and the plate are kept.
 *
 * Dry run by default. Local:
 *   DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:54329/postgres npx ts-node --transpile-only --project tsconfig.verify.json scripts/apply-anw-lesson.ts --apply
 * Never run against production without the Founder's approval of the lesson.
 */
import * as fs from "fs";
import * as path from "path";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const LESSONS = [
  { file: "prisma/curriculum/anw/core-homeopathic-philosophy-06.json", course: "core-homeopathic-philosophy", module: 2, order: 3 },
  { file: "prisma/curriculum/anw/core-homeopathic-philosophy-05.json", course: "core-homeopathic-philosophy", module: 2, order: 2 },
  { file: "prisma/curriculum/anw/core-homeopathic-philosophy-04.json", course: "core-homeopathic-philosophy", module: 2, order: 1 },
  { file: "prisma/curriculum/anw/core-homeopathic-philosophy-03.json", course: "core-homeopathic-philosophy", module: 1, order: 3 },
  { file: "prisma/curriculum/anw/core-homeopathic-philosophy-02.json", course: "core-homeopathic-philosophy", module: 1, order: 2 },
  { file: "prisma/curriculum/anw/core-homeopathic-philosophy-01.json", course: "core-homeopathic-philosophy", module: 1, order: 1 },
  { file: "prisma/curriculum/anw/history-of-homeopathy-06.json", course: "history-of-homeopathy", module: 2, order: 3 },
  { file: "prisma/curriculum/anw/history-of-homeopathy-05.json", course: "history-of-homeopathy", module: 2, order: 2 },
  { file: "prisma/curriculum/anw/history-of-homeopathy-04.json", course: "history-of-homeopathy", module: 2, order: 1 },
  { file: "prisma/curriculum/anw/history-of-homeopathy-03.json", course: "history-of-homeopathy", module: 1, order: 3 },
  { file: "prisma/curriculum/anw/history-of-homeopathy-01.json", course: "history-of-homeopathy", module: 1, order: 1 },
  { file: "prisma/curriculum/anw/history-of-homeopathy-02.json", course: "history-of-homeopathy", module: 1, order: 2 },
];
const apply = process.argv.includes("--apply");

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Set DATABASE_URL.");
  if (!/127\.0\.0\.1|localhost/.test(url) && !process.argv.includes("--i-have-founder-approval")) {
    throw new Error("Refusing to write to a non-local database without --i-have-founder-approval.");
  }
  const prisma = new PrismaClient({ adapter: new PrismaPg(new Pool({ connectionString: url, max: 1 })) });
  const skipped: string[] = [];
  for (const spec of LESSONS) {
    const raw = fs.readFileSync(path.join(process.cwd(), spec.file), "utf8");
    const doc = JSON.parse(raw);
    if (doc.format !== "anw-lesson/1") throw new Error(`${spec.file}: not an anw-lesson/1 document`);
    const course = await prisma.course.findUnique({ where: { slug: spec.course }, include: { modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" } } } } } });
    if (!course) { console.log(`SKIPPED: course ${spec.course} not found (${spec.file}).`); skipped.push(spec.file); continue; }
    const lesson = course.modules[spec.module - 1]?.lessons[spec.order - 1];
    if (!lesson) { console.log(`SKIPPED: no lesson at module ${spec.module}, position ${spec.order} (${spec.file}).`); skipped.push(spec.file); continue; }
    const quiz = await prisma.quiz.findUnique({ where: { lessonId: lesson.id } });
    const assignment = await prisma.assignment.findFirst({ where: { lessonId: lesson.id } });
    console.log(`${apply ? "Writing" : "Would write"}: ${course.title} › ${lesson.title}${lesson.title !== doc.meta.title ? ` → ${doc.meta.title}` : ""} (${lesson.id})`);
    console.log(`  examination quiz: ${quiz ? "exists" : apply ? "creating" : "would create"}; written-answer assignment: ${assignment ? "exists" : apply ? "creating" : "would create"}`);
    if (!apply) continue;
    await prisma.lesson.update({ where: { id: lesson.id }, data: { content: raw, title: doc.meta.title } });
    if (!quiz) {
      await prisma.quiz.create({ data: { lessonId: lesson.id, courseId: course.id, title: `${doc.meta.title}: examination`, type: "lesson", passingScore: Math.round((doc.data.PASS / doc.data.NQ) * 100), questionCount: doc.data.NQ, cooldownHours: 0, wuValue: 0 } });
    } else if (quiz.title !== `${doc.meta.title}: examination`) {
      await prisma.quiz.update({ where: { id: quiz.id }, data: { title: `${doc.meta.title}: examination` } });
    }
    if (assignment && assignment.lessonId === lesson.id && assignment.title !== `${doc.meta.title}: written answer`) {
      await prisma.assignment.update({ where: { id: assignment.id }, data: { title: `${doc.meta.title}: written answer` } });
    }
    const plate = doc.meta.plate;
    if (plate) {
      const n = await prisma.collectible.updateMany({ where: { sourceType: "lesson", sourceId: lesson.id }, data: { title: plate.title, latinName: plate.latinName, artKey: plate.artKey } });
      console.log(`  plate: ${n.count ? "set to " + plate.latinName : "no plate record for this lesson"}`);
    }
    if (!assignment) {
      await prisma.assignment.create({ data: { courseId: course.id, lessonId: lesson.id, moduleId: lesson.moduleId, title: `${doc.meta.title}: written answer`, prompt: doc.data.WRITTEN.q, wuValue: 0 } });
    }
  }
  if (!apply) console.log("Dry run. Add --apply to write.");
  await prisma.$disconnect();
  if (skipped.length) { console.error(`${skipped.length} lesson(s) could not be placed: ${skipped.join(", ")}`); process.exit(1); }
}
main().catch((e) => { console.error(e); process.exit(1); });
