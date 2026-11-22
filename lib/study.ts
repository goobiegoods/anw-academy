import { prisma } from "@/lib/prisma";

/** Where a student is: their current course, the next letter, and progress. */
export async function studyPosition(userId: string) {
  const enrollments = await prisma.enrollment.findMany({
    where: { userId, status: { in: ["active", "completed"] } },
    orderBy: { startedAt: "desc" },
    include: {
      course: {
        include: {
          school: true,
          modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true, letterIntro: true } } } },
        },
      },
    },
  });
  if (!enrollments.length) return null;
  const allLessonIds = enrollments.flatMap((e) => e.course.modules.flatMap((m) => m.lessons.map((l) => l.id)));
  const done = new Set((await prisma.lessonProgress.findMany({ where: { userId, completed: true, lessonId: { in: allLessonIds } }, select: { lessonId: true } })).map((p) => p.lessonId));
  const active = enrollments.find((e) => e.status === "active" && e.course.modules.some((m) => m.lessons.some((l) => !done.has(l.id)))) ?? enrollments[0];
  const course = active.course;
  const lessons = course.modules.flatMap((m, mi) => m.lessons.map((l) => ({ ...l, moduleIndex: mi, moduleId: m.id, moduleTitle: m.title })));
  const nextIdx = lessons.findIndex((l) => !done.has(l.id));
  const next = nextIdx === -1 ? null : { ...lessons[nextIdx], index: nextIdx };
  const schoolCourses = await prisma.course.count({ where: { schoolId: course.schoolId, status: "published" } });
  const schoolDone = enrollments.filter((e) => e.course.schoolId === course.schoolId && e.status === "completed").length;
  return {
    course: { id: course.id, slug: course.slug, title: course.title, order: course.order },
    school: course.school,
    lessons,
    next,
    doneInCourse: lessons.filter((l) => done.has(l.id)).length,
    schoolCourses,
    schoolDone,
    enrolledCount: enrollments.length,
  };
}

export async function latestReturnedLetter(userId: string) {
  return prisma.assignmentSubmission.findFirst({
    where: { userId, status: { in: ["approved", "rejected"] }, feedback: { not: null } },
    orderBy: { reviewedAt: "desc" },
    include: { assignment: { include: { course: { include: { school: true } } } }, notes: { orderBy: { start: "asc" } } },
  });
}

/** The student's mentor (first active assignment). */
export async function mentorOf(userId: string) {
  const m = await prisma.mentorAssignment.findFirst({ where: { studentId: userId, active: true }, include: { mentor: { select: { id: true, name: true } } } });
  return m?.mentor ?? null;
}
