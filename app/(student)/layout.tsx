import { redirect } from "next/navigation";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getCurrentUser } from "@/lib/auth";
import { isAdminEmail } from "@/lib/admin-emails";
import { flagsFor } from "@/lib/flags";
import { prisma } from "@/lib/prisma";
import { daysAgo } from "@/lib/utils-time";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (isAdminEmail(user.email) || user.role === "ADMIN") redirect("/admin");
  if (!["STUDENT", "PRACTITIONER", "MENTOR"].includes(user.role)) redirect("/");
  const [flags, newLetters] = await Promise.all([
    flagsFor(user),
    prisma.assignmentSubmission.count({ where: { userId: user.id, status: { in: ["approved", "rejected"] }, reviewedAt: { gte: daysAgo(14) } } }),
  ]);
  return (
    <DashboardLayout state={{ flags, newLetters, name: user.name, studentId: user.studentId, isMentor: user.role === "MENTOR" }}>
      {children}
    </DashboardLayout>
  );
}
