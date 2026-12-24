import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * /cafe/lesson/<course>/<n>: the n-th lesson (0-based, across the course's
 * modules) of a course, resolved to its lesson page. The Café refers to
 * lessons by position because lesson ids differ between databases.
 */
export async function GET(req: Request, { params }: { params: Promise<{ course: string; n: string }> }) {
  const { course: slug, n } = await params;
  const index = Number.parseInt(n, 10);
  const base = new URL(req.url);
  if (!/^[a-z0-9-]{1,120}$/.test(slug) || !Number.isFinite(index) || index < 0 || index > 200) return NextResponse.redirect(new URL("/cafe", base));
  try {
    const course = await prisma.course.findUnique({
      where: { slug },
      select: { slug: true, modules: { orderBy: { order: "asc" }, select: { lessons: { orderBy: { order: "asc" }, select: { id: true } } } } },
    });
    if (!course) return NextResponse.redirect(new URL("/schools", base));
    const lessons = course.modules.flatMap((m) => m.lessons);
    const lesson = lessons[index];
    return NextResponse.redirect(new URL(lesson ? `/dashboard/courses/${course.slug}/lessons/${lesson.id}` : `/dashboard/courses/${course.slug}`, base));
  } catch {
    return NextResponse.redirect(new URL("/schools", base));
  }
}
