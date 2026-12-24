import { Prisma } from "@prisma/client";
import { awardWUInTransaction } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { awardForLessonInTransaction, type EarnedItem } from "@/lib/collection";

export type CompletionResult = { wuAwarded: number; alreadyCompleted: boolean; earned?: EarnedItem[] };

/** A lesson with its course's ordered lessons, as completion needs it. */
export async function loadLessonForCompletion(lessonId: string) {
  return prisma.lesson.findUnique({
    where: { id: lessonId },
    include: {
      module: {
        include: {
          course: {
            include: {
              modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, select: { id: true } } } },
            },
          },
        },
      },
    },
  });
}
export type LessonForCompletion = NonNullable<Awaited<ReturnType<typeof loadLessonForCompletion>>>;

export function orderedLessonIds(lesson: LessonForCompletion) {
  return lesson.module.course.modules.flatMap((m) => m.lessons.map((l) => l.id));
}

/** Every lesson before this one in the course must be finished first. */
export async function prerequisitesMet(userId: string, lesson: LessonForCompletion) {
  const ids = orderedLessonIds(lesson);
  const before = ids.slice(0, Math.max(0, ids.indexOf(lesson.id)));
  if (!before.length) return true;
  const done = await prisma.lessonProgress.count({ where: { userId, lessonId: { in: before }, completed: true } });
  return done === before.length;
}

/**
 * Inside a transaction: mark the lesson finished, update the course's progress,
 * award Wellness Units and the lesson's plate. Idempotent.
 */
export async function completeLessonInTransaction(tx: Prisma.TransactionClient, userId: string, lesson: LessonForCompletion): Promise<CompletionResult> {
  const existing = await tx.lessonProgress.findUnique({ where: { userId_lessonId: { userId, lessonId: lesson.id } } });
  if (existing?.completed) return { wuAwarded: 0, alreadyCompleted: true };

  await tx.lessonProgress.upsert({
    where: { userId_lessonId: { userId, lessonId: lesson.id } },
    update: { completed: true, completedAt: new Date() },
    create: { userId, lessonId: lesson.id, completed: true, completedAt: new Date() },
  });

  const ids = orderedLessonIds(lesson);
  const done = await tx.lessonProgress.count({ where: { userId, lessonId: { in: ids }, completed: true } });
  /* updateMany: a free Letter 1 is finished before any enrolment exists. */
  await tx.enrollment.updateMany({
    where: { userId, courseId: lesson.module.course.id },
    data: { progressPercent: Math.round((done / ids.length) * 100), completedAt: done === ids.length ? new Date() : null },
  });

  const awarded = await awardWUInTransaction(tx, userId, lesson.wuValue, "lesson", `Lesson completed: ${lesson.title}`, lesson.id);
  const moduleOf = lesson.module.course.modules.find((m) => m.lessons.some((l) => l.id === lesson.id))!;
  const earned = await awardForLessonInTransaction(tx, userId, lesson.id, moduleOf.id, moduleOf.lessons.map((l) => l.id));
  return { wuAwarded: awarded ? lesson.wuValue : 0, alreadyCompleted: false, earned };
}

/** Run a serializable transaction, retrying on write conflicts. */
export async function serializable<T>(fn: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await prisma.$transaction(fn, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
    } catch (error) {
      const retryable = error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2034";
      if (!retryable || attempt === 2) throw error;
    }
  }
}
