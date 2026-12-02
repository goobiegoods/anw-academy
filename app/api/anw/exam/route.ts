import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { drawPaper, markPaper, paperForStudent, words } from "@/lib/anw-lesson/logic";
import { attemptData, enrolledFor, lessonRecords, parseAnwLesson, standingFor, tryCompleteAnwLesson, type AttemptAnswers } from "@/lib/anw-lesson/server";

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

function cleanAnswers(draw: AttemptAnswers["draw"], raw: unknown) {
  const out: Record<string, number> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const { id, perm } of draw) {
    const v = (raw as Record<string, unknown>)[id];
    if (Number.isInteger(v) && (v as number) >= 0 && (v as number) < perm.length) out[id] = v as number;
  }
  return out;
}
function cleanOrder(draw: AttemptAnswers["draw"], raw: unknown) {
  const out: Record<string, number[]> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const { id, perm } of draw) {
    const v = (raw as Record<string, unknown>)[id];
    if (Array.isArray(v) && v.length === perm.length && [...v].sort().every((x, i) => x === i)) out[id] = v as number[];
  }
  return out;
}

/**
 * The lesson examination, drawn and marked on the server.
 * action: "start" (or resume) | "save" | "submit" | "abandon"
 */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return bad("Not authenticated.", 401);
  let input: Record<string, unknown>;
  try { input = await req.json(); } catch { return bad("Invalid request body."); }
  const action = input?.action;
  const lessonId = typeof input?.lessonId === "string" ? input.lessonId : "";
  if (!lessonId || !["start", "save", "submit", "abandon"].includes(String(action))) return bad("Invalid request.");

  const lesson = await enrolledFor(user.id, lessonId, true);
  const doc = parseAnwLesson(lesson?.content);
  if (!lesson || !doc) return bad("This examination is not available in your active studies.", 403);
  const { quiz, assignment } = await lessonRecords(lessonId);
  if (!quiz) return bad("This lesson's examination is not set up yet.", 422);

  const open = await prisma.quizAttempt.findFirst({ where: { userId: user.id, quizId: quiz.id, submittedAt: null }, orderBy: { startedAt: "desc" } });
  const openData = open ? attemptData(open.answers) : null;

  if (action === "start") {
    if (open && openData) {
      return NextResponse.json({ attemptId: open.id, paper: paperForStudent(doc.exam, openData.draw), answers: openData.answers, order: openData.order, written: openData.written });
    }
    const draw = drawPaper(doc.exam);
    const data: AttemptAnswers = { kind: "anw", draw, answers: {}, order: {}, written: "" };
    const created = await prisma.quizAttempt.create({ data: { userId: user.id, quizId: quiz.id, score: 0, passed: false, answers: data as object, questionIds: draw.map((d) => d.id) } });
    return NextResponse.json({ attemptId: created.id, paper: paperForStudent(doc.exam, draw), answers: {}, order: {}, written: "" });
  }

  if (!open || !openData || input.attemptId !== open.id) return bad("No paper is open.", 409);

  if (action === "abandon") {
    await prisma.quizAttempt.delete({ where: { id: open.id } });
    return NextResponse.json({ abandoned: true });
  }

  const written = typeof input.written === "string" ? input.written.slice(0, 20_000) : openData.written;
  const next: AttemptAnswers = { ...openData, answers: cleanAnswers(openData.draw, input.answers), order: cleanOrder(openData.draw, input.order), written };

  if (action === "save") {
    await prisma.quizAttempt.update({ where: { id: open.id }, data: { answers: next as object } });
    return NextResponse.json({ saved: true });
  }

  /* submit */
  const marked = markPaper(doc.exam, next.draw, next.answers, next.order);
  const passed = marked.score >= doc.data.PASS;
  await prisma.quizAttempt.update({
    where: { id: open.id },
    data: { answers: { ...next, results: marked.results } as object, score: marked.score, passed, submittedAt: new Date() },
  });

  let writtenSent = false;
  if (assignment && words(written) >= doc.data.MINW) {
    const existing = await prisma.assignmentSubmission.findFirst({ where: { assignmentId: assignment.id, userId: user.id }, orderBy: { submittedAt: "desc" } });
    if (!existing || existing.status === "draft") {
      if (existing) await prisma.assignmentSubmission.update({ where: { id: existing.id }, data: { content: written.trim(), status: "submitted", submittedAt: new Date() } });
      else await prisma.assignmentSubmission.create({ data: { assignmentId: assignment.id, userId: user.id, content: written.trim(), status: "submitted" } });
      writtenSent = true;
    }
  }

  const completion = await tryCompleteAnwLesson(user.id, lessonId);
  const standing = await standingFor(user.id, lessonId);
  return NextResponse.json({
    score: marked.score, total: marked.total, passed, results: marked.results, at: Date.now(), writtenSent,
    standing: { examPassed: standing.examPassed, writtenSent: standing.writtenSent },
    ...completion,
  });
}
