import { redirect } from "next/navigation";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { ensureAcademyUser } from "@/lib/user-provisioning";
import { isAdminEmail } from "@/lib/admin-emails";
import { flagsFor } from "@/lib/flags";
import { prisma } from "@/lib/prisma";
import { daysAgo } from "@/lib/utils-time";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  let user = await getCurrentUser();
  if (!user) {
    /* Signed in, but the Academy record was never made (e.g. the sign-up page closed mid-way).
       Make it now from the verified identity instead of sending them round in a circle to /login. */
    const authUser = await createClient().then((sb) => sb.auth.getUser()).then((r) => r.data.user).catch(() => null);
    if (authUser?.email) {
      await ensureAcademyUser(authUser).catch(() => null);
      user = await getCurrentUser();
    }
  }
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
