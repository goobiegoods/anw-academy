import { getCurrentUser } from "@/lib/auth";
import { isAdminEmail } from "@/lib/admin-emails";
import { prisma } from "@/lib/prisma";

export type MentorUser = { id: string; name: string; email: string; role: string; isAdmin: boolean };

/** A mentor, or an administrator acting as one. */
export async function getMentorUser(): Promise<MentorUser | null> {
  const u = await getCurrentUser();
  if (!u) return null;
  const isAdmin = u.role === "ADMIN" || isAdminEmail(u.email);
  if (u.role !== "MENTOR" && !isAdmin) return null;
  return { id: u.id, name: u.name, email: u.email, role: u.role, isAdmin };
}

/**
 * Who may read and return a letter: the student's mentor; any mentor when the
 * student has no mentor yet (the shared queue); administrators always.
 */
export async function canHandle(m: MentorUser, studentId: string): Promise<boolean> {
  if (m.isAdmin) return true;
  const assigned = await prisma.mentorAssignment.findMany({ where: { studentId, active: true }, select: { mentorId: true } });
  return assigned.length === 0 || assigned.some((a) => a.mentorId === m.id);
}

export const CLAIM_MINUTES = 30;
