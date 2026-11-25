import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { awardWUInTransaction } from "@/lib/auth";
import { getMentorUser, canHandle, CLAIM_MINUTES } from "@/lib/mentor";

/**
 * Claim a letter (so two mentors don't answer it at once), or return it:
 * "return" sends it back with notes (approved, wellness units awarded once);
 * "revise" asks the student to revise and send again.
 */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const m = await getMentorUser();
  if (!m) return NextResponse.json({ error: "Mentors only." }, { status: 403 });
  const { id } = await params;
  const b = await req.json().catch(() => null);
  const action = b?.action;
  const sub = await prisma.assignmentSubmission.findUnique({ where: { id }, include: { assignment: true } });
  if (!sub) return NextResponse.json({ error: "Letter not found." }, { status: 404 });
  if (!(await canHandle(m, sub.userId))) return NextResponse.json({ error: "This student has another mentor." }, { status: 403 });
  const claimedByOther = sub.claimedById && sub.claimedById !== m.id && sub.claimedUntil && sub.claimedUntil > new Date();

  if (action === "claim") {
    if (claimedByOther) return NextResponse.json({ error: "Another mentor is reading this letter." }, { status: 409 });
    if (!["submitted", "under_review"].includes(sub.status)) return NextResponse.json({ ok: true });
    await prisma.assignmentSubmission.update({ where: { id }, data: { status: "under_review", claimedById: m.id, claimedUntil: new Date(Date.now() + CLAIM_MINUTES * 60000) } });
    return NextResponse.json({ ok: true });
  }

  if (action !== "return" && action !== "revise") return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  const feedback = typeof b?.feedback === "string" ? b.feedback.trim().slice(0, 6000) : "";
  if (!feedback) return NextResponse.json({ error: "Write a reply before sending the letter back." }, { status: 400 });
  if (claimedByOther) return NextResponse.json({ error: "Another mentor is reading this letter." }, { status: 409 });
  if (!["submitted", "under_review"].includes(sub.status)) return NextResponse.json({ error: "This letter has already gone back." }, { status: 409 });
  const approved = action === "return";
  const result = await prisma.$transaction(async (tx) => {
    await tx.assignmentSubmission.update({ where: { id }, data: { status: approved ? "approved" : "rejected", feedback, reviewedAt: new Date(), reviewedById: m.id, claimedById: null, claimedUntil: null } });
    const awarded = approved && (await awardWUInTransaction(tx, sub.userId, sub.assignment.wuValue, "assignment", `Mentor's reply: ${sub.assignment.title}`, id));
    return { wuAwarded: awarded ? sub.assignment.wuValue : 0 };
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
  return NextResponse.json({ ok: true, ...result });
}
