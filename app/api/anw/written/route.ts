import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { words } from "@/lib/anw-lesson/logic";
import { enrolledFor, lessonRecords, parseAnwLesson, tryCompleteAnwLesson } from "@/lib/anw-lesson/server";

/** Send the lesson's written answer to the student's mentor (the mentor letter queue). */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  let input: { lessonId?: unknown; text?: unknown };
  try { input = await req.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
  const lessonId = typeof input?.lessonId === "string" ? input.lessonId : "";
  const text = typeof input?.text === "string" ? input.text.trim() : "";
  const lesson = await enrolledFor(user.id, lessonId, true);
  const doc = parseAnwLesson(lesson?.content);
  if (!lesson || !doc) return NextResponse.json({ error: "This lesson is not in your active studies." }, { status: 403 });
  if (words(text) < doc.data.MINW || text.length > 20_000) {
    return NextResponse.json({ error: `Your answer needs at least ${doc.data.MINW} words.` }, { status: 400 });
  }
  const { assignment } = await lessonRecords(lessonId);
  if (!assignment) return NextResponse.json({ error: "This lesson's written answer is not set up yet." }, { status: 422 });
  const existing = await prisma.assignmentSubmission.findFirst({ where: { assignmentId: assignment.id, userId: user.id }, orderBy: { submittedAt: "desc" } });
  if (existing && existing.status !== "draft") return NextResponse.json({ error: "Your answer is already with your mentor." }, { status: 409 });
  const sub = existing
    ? await prisma.assignmentSubmission.update({ where: { id: existing.id }, data: { content: text, status: "submitted", submittedAt: new Date() } })
    : await prisma.assignmentSubmission.create({ data: { assignmentId: assignment.id, userId: user.id, content: text, status: "submitted" } });
  const completion = await tryCompleteAnwLesson(user.id, lessonId);
  return NextResponse.json({ sent: true, at: sub.submittedAt.getTime(), words: words(text), ...completion });
}
