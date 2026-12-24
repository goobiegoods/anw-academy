import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * /garden/lesson/<course-slug>/<n>: the garden names lessons by their place in
 * a course (lib/garden/lessons.ts reads the authored courses, which carry no
 * database ids). This finds the n-th lesson (0-based) and sends the visitor
 * to it; the lesson page itself signs them in and checks enrolment.
 */
export async function GET(request: Request, { params }: { params: Promise<{ course: string; n: string }> }) {
  const { course, n } = await params;
  const at = (path: string) => NextResponse.redirect(new URL(path, request.url));
  const index = Number(n);
  if (!/^[a-z0-9-]{1,120}$/.test(course) || !Number.isInteger(index) || index < 0 || index > 500) return at("/garden");
  if (!process.env.DATABASE_URL) return at("/schools");
  const found = await prisma.course.findUnique({
    where: { slug: course },
    select: { modules: { orderBy: { order: "asc" }, select: { lessons: { orderBy: { order: "asc" }, select: { id: true } } } } },
  });
  if (!found) return at("/garden");
  const id = found.modules.flatMap((m) => m.lessons.map((l) => l.id))[index];
  return at(id ? `/dashboard/courses/${course}/lessons/${id}` : `/dashboard/courses/${course}`);
}
