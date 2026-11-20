import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AssignmentWorkspace from "@/components/dashboard/AssignmentWorkspace";
import StudyHeader from "@/components/study/StudyHeader";

export const dynamic = "force-dynamic";

export default async function AssignmentsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const enrollments = await prisma.enrollment.findMany({ where: { userId: user.id, status: "active" }, select: { courseId: true } });
  const courseIds = enrollments.map((item) => item.courseId);
  const assignments = courseIds.length ? await prisma.assignment.findMany({ where: { courseId: { in: courseIds } }, orderBy: [{ course: { order: "asc" } }, { title: "asc" }], include: { course: { include: { school: true } }, submissions: { where: { userId: user.id }, orderBy: { submittedAt: "desc" }, take: 1 } } }) : [];
  return <div className="flex flex-col gap-9"><StudyHeader eyebrow="Correspondence · Faculty-reviewed" title="Letters" accent="& coursework." lede="Write in your own words. Keep a draft as long as you need, post it when it is ready, and your mentor's notes come back here." /><AssignmentWorkspace items={assignments.map((assignment) => ({ id: assignment.id, title: assignment.title, prompt: assignment.prompt, course: assignment.course.title, school: assignment.course.school.name, wuValue: assignment.wuValue, submission: assignment.submissions[0] ? { content: assignment.submissions[0].content, status: assignment.submissions[0].status, feedback: assignment.submissions[0].feedback } : null }))} /></div>;
}
