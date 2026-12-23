import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { parseLessonContent } from "@/lib/lesson-types";
import LessonPageLayout from "@/components/lesson/LessonPageLayout";
import { authoredLessonContent, authoredLessonTitle, authoredModuleTitle } from "@/lib/authored-overlay";

export const dynamic = "force-dynamic";

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
}) {
  const { slug, lessonId } = await params;

  const [course, user] = await Promise.all([
    prisma.course.findUnique({
      where: { slug },
      include: {
        school: true,
        modules: {
          orderBy: { order: "asc" },
          include: { lessons: { orderBy: { order: "asc" } } },
        },
      },
    }),
    getCurrentUser(),
  ]);

  if (!course) notFound();

  const orderedLessons = course.modules.flatMap((m) => m.lessons);
  const rawLesson = orderedLessons.find((l) => l.id === lessonId);
  if (!rawLesson) notFound();

  const rawIdx = orderedLessons.findIndex((l) => l.id === lessonId);
  const parsedContent = parseLessonContent(authoredLessonContent(course.slug, rawIdx, rawLesson.content));
  if (!parsedContent) notFound();

  const completedIds = user
    ? new Set(
        (
          await prisma.lessonProgress.findMany({
            where: {
              userId: user.id,
              lessonId: { in: orderedLessons.map((l) => l.id) },
              completed: true,
            },
            select: { lessonId: true },
          })
        ).map((p) => p.lessonId)
      )
    : new Set<string>();

  // Compute lock state: accessible up through the current lesson + one ahead
  const currentIdx = orderedLessons.findIndex((l) => l.id === lessonId);
  const firstIncompleteIdx = orderedLessons.findIndex((l) => !completedIds.has(l.id));
  const accessibleUpTo = Math.max(currentIdx, firstIncompleteIdx);

  return (
    <LessonPageLayout
      lessonIndex={currentIdx}
      totalLessons={orderedLessons.length}
      course={{
        id: course.id,
        title: course.title,
        slug: course.slug,
        level: course.level,
        estimatedHours: course.estimatedHours,
        wuValue: course.wuValue,
        school: {
          name: course.school.name,
          slug: course.school.slug,
          color: course.school.color,
          icon: course.school.icon,
        },
        modules: course.modules.map((m, mi) => ({
          id: m.id,
          title: authoredModuleTitle(course.slug, mi, m.title),
          order: m.order,
          lessons: m.lessons.map((l, _) => {
            const idx = orderedLessons.findIndex((ol) => ol.id === l.id);
            return {
              id: l.id,
              title: authoredLessonTitle(course.slug, idx, l.title),
              order: l.order,
              isCompleted: completedIds.has(l.id),
              isCurrent: l.id === lessonId,
              isLocked: idx > accessibleUpTo + 1,
            };
          }),
        })),
      }}
      lesson={{
        id: rawLesson.id,
        title: authoredLessonTitle(course.slug, rawIdx, rawLesson.title),
        wuValue: rawLesson.wuValue,
        heroImageUrl: rawLesson.heroImageUrl ?? null,
        content: parsedContent,
      }}
      userId={user?.id ?? null}
    />
  );
}
