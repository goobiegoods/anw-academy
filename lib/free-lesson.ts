import { prisma } from "@/lib/prisma";

/**
 * The free first lesson. A reader leaves a name and an email and receives the
 * whole first letter of a school. No new table: each request is kept as a
 * message with its own subject and status, so it stays out of the open
 * Messages & requests queue and has its own list in the Office.
 */
export const FREE_LESSON_SUBJECT = "Free first lesson";
export const FREE_LESSON_STATUS = "lead";
export const FREE_LESSON_COOKIE = "anw_free_lesson";

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

export function cleanEmail(raw: string): string | null {
  const e = raw.trim().toLowerCase();
  return e.length <= 254 && EMAIL.test(e) ? e : null;
}

/** Source tags from an ad link, kept short and plain. */
export function cleanSource(raw: string): string {
  return raw.replace(/[^\w.\-: /|]/g, "").slice(0, 160);
}

/** Record a request once per email and school. Returns true when new. */
export async function recordFreeLesson(input: { name: string; email: string; school: string; source: string }) {
  const message = `School: ${input.school}${input.source ? ` | Source: ${input.source}` : ""}`;
  const existing = await prisma.supportMessage.findFirst({
    where: { email: input.email, subject: FREE_LESSON_SUBJECT, message: { startsWith: `School: ${input.school}` } },
    select: { id: true },
  });
  if (existing) return false;
  await prisma.supportMessage.create({
    data: { name: input.name || "Reader", email: input.email, subject: FREE_LESSON_SUBJECT, message, status: FREE_LESSON_STATUS },
  });
  return true;
}

export async function listFreeLessonRequests() {
  return prisma.supportMessage.findMany({
    where: { subject: FREE_LESSON_SUBJECT, status: FREE_LESSON_STATUS },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, email: true, message: true, createdAt: true },
    take: 2000,
  });
}

/** "School: x | Source: y" back into its parts. */
export function parseRequest(message: string) {
  const school = message.match(/School: ([^|]+)/)?.[1]?.trim() ?? "";
  const source = message.match(/Source: (.+)$/)?.[1]?.trim() ?? "";
  return { school, source };
}

/** How many requests arrived in the last n days. */
export function countLastDays(rows: { createdAt: Date }[], days: number) {
  const since = Date.now() - days * 86_400_000;
  return rows.filter((r) => r.createdAt.getTime() >= since).length;
}
