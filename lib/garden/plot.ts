/**
 * Your Plot: each student's bed in the garden, planted from their own
 * finished lessons. A herb comes up when they finish a lesson that teaches
 * or keeps returning to it (lib/garden/lessons.ts); every finished lesson
 * also brings up a seedling. Read-only: nothing is stored for the garden.
 */
import { prisma } from "@/lib/prisma";
import { HERBS } from "./herbs";
import { allHerbLessons } from "./lessons";
import type { PlotData } from "./plot-data";

export type { PlotData };


export async function plotFor(user: { id: string; name?: string | null } | null): Promise<PlotData> {
  if (!user || !process.env.DATABASE_URL) return { state: "guest" };
  const name = user.name?.trim().split(/\s+/)[0] || null;
  const done = await prisma.lessonProgress.findMany({ where: { userId: user.id, completed: true }, select: { lessonId: true } });
  const all = allHerbLessons();
  let doneKeys = new Set<string>();
  if (done.length) {
    const lessons = await prisma.lesson.findMany({ where: { id: { in: done.map((d: { lessonId: string }) => d.lessonId) } }, select: { module: { select: { courseId: true } } } });
    const courseIds = [...new Set(lessons.map((l: { module: { courseId: string } }) => l.module.courseId))];
    const courses = await prisma.course.findMany({
      where: { id: { in: courseIds } },
      select: { slug: true, modules: { orderBy: { order: "asc" }, select: { lessons: { orderBy: { order: "asc" }, select: { id: true } } } } },
    });
    const at = new Map<string, string>();
    for (const c of courses as { slug: string; modules: { lessons: { id: string }[] }[] }[]) c.modules.flatMap((m) => m.lessons).forEach((l, i) => at.set(l.id, `${c.slug}#${i}`));
    doneKeys = new Set(done.map((d: { lessonId: string }) => at.get(d.lessonId)).filter((k: string | undefined): k is string => !!k));
  }
  const herbs = HERBS.filter((h) => (all[h.key] ?? []).some((l) => doneKeys.has(`${l.courseSlug}#${l.index}`))).map((h) => h.key);
  const nextHerb = HERBS.find((h) => !herbs.includes(h.key) && (all[h.key] ?? []).some((l) => l.kind === "studied"));
  const nextLesson = nextHerb ? (all[nextHerb.key] ?? []).find((l) => l.kind === "studied")! : null;
  return {
    state: "student", name, finished: done.length, herbs,
    next: nextHerb && nextLesson ? { herb: nextHerb.key, title: nextLesson.title, href: nextLesson.href } : null,
  };
}
