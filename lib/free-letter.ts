import "server-only";
import { prisma } from "@/lib/prisma";
import { isOn } from "@/lib/flags";

/**
 * Letter 1, free: an accepted student may read and finish the first lesson of
 * their school's first course before enrolling. Switch: arrival.freeFirstLetter.
 * Nothing else opens: no other lesson, examination, discussion or mentor letter.
 */
export async function freeLetterOpen(userId: string, lessonId: string): Promise<boolean> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, email: true, role: true } });
  if (!user || user.role !== "STUDENT") return false;
  if (!(await isOn("arrival.freeFirstLetter", user))) return false;
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, select: { id: true, module: { select: { courseId: true, course: { select: { schoolId: true, status: true } } } } } });
  if (!lesson || lesson.module.course.status !== "published") return false;
  const firstCourse = await prisma.course.findFirst({ where: { schoolId: lesson.module.course.schoolId, status: "published" }, orderBy: { order: "asc" }, select: { id: true } });
  if (firstCourse?.id !== lesson.module.courseId) return false;
  const firstLesson = await prisma.lesson.findFirst({ where: { module: { courseId: firstCourse.id } }, orderBy: [{ module: { order: "asc" } }, { order: "asc" }], select: { id: true } });
  if (firstLesson?.id !== lessonId) return false;
  const accepted = await prisma.application.findFirst({ where: { email: { equals: user.email, mode: "insensitive" }, status: "ACCEPTED" }, select: { id: true } });
  return !!accepted;
}

/** Whether the arrival should offer the free letter to this student at all. */
export async function freeLetterOffered(user: { id: string; email: string; role: string }): Promise<boolean> {
  if (user.role !== "STUDENT" || !(await isOn("arrival.freeFirstLetter", user))) return false;
  return !!(await prisma.application.findFirst({ where: { email: { equals: user.email, mode: "insensitive" }, status: "ACCEPTED" }, select: { id: true } }));
}
