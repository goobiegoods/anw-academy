import "server-only";
import { freeLetterOpen } from "@/lib/free-letter";
import { prisma } from "@/lib/prisma";
import { renderLessonHtml, sanitizeHtml } from "./html";
import { ANW_FORMAT, allStudied, words, type AnwClientDoc, type AnwLessonDoc, type Draw, type MarkedResult, type StudyState } from "./logic";
import { completeLessonInTransaction, loadLessonForCompletion, prerequisitesMet, serializable } from "@/lib/lesson-completion";

/** Lesson.content in the ANW format, or null for card-format lessons. */
export function parseAnwLesson(content: string | null | undefined): AnwLessonDoc | null {
  if (!content || !content.trimStart().startsWith("{")) return null;
  try {
    const doc = JSON.parse(content);
    if (doc?.format !== ANW_FORMAT || !doc.sections || !doc.data || !doc.exam?.pool) return null;
    return doc as AnwLessonDoc;
  } catch {
    return null;
  }
}

function cleanDeep(v: unknown): unknown {
  if (typeof v === "string") return sanitizeHtml(v);
  if (Array.isArray(v)) return v.map(cleanDeep);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cleanDeep(x)]));
  return v;
}

/** What the browser receives: rendered, sanitised prose and data; never the exam pool. */
export function toClientDoc(doc: AnwLessonDoc): AnwClientDoc {
  return {
    format: doc.format,
    meta: cleanDeep(doc.meta) as AnwClientDoc["meta"],
    assets: doc.assets,
    sections: Object.fromEntries(Object.entries(doc.sections).map(([k, v]) => [k, renderLessonHtml(v)])) as AnwClientDoc["sections"],
    data: cleanDeep(doc.data) as AnwClientDoc["data"],
  };
}

/** The lesson's Quiz (exam attempts) and Assignment (written answer). Created by the loader. */
export async function lessonRecords(lessonId: string) {
  const [quiz, assignment] = await Promise.all([
    prisma.quiz.findUnique({ where: { lessonId } }),
    prisma.assignment.findFirst({ where: { lessonId }, orderBy: { id: "asc" } }),
  ]);
  return { quiz, assignment };
}

export type AttemptAnswers = { kind: "anw"; draw: Draw; answers: Record<string, number>; order: Record<string, number[]>; written: string; results?: MarkedResult[] };
export function attemptData(json: unknown): AttemptAnswers | null {
  const a = json as AttemptAnswers | null;
  return a && a.kind === "anw" && Array.isArray(a.draw) ? a : null;
}

export async function standingFor(userId: string, lessonId: string) {
  const { quiz, assignment } = await lessonRecords(lessonId);
  const [passed, submission] = await Promise.all([
    quiz ? prisma.quizAttempt.count({ where: { userId, quizId: quiz.id, passed: true, submittedAt: { not: null } } }) : 0,
    assignment ? prisma.assignmentSubmission.findFirst({ where: { userId, assignmentId: assignment.id }, orderBy: { submittedAt: "desc" } }) : null,
  ]);
  return { examPassed: passed > 0, writtenSent: !!submission && submission.status !== "draft" && words(submission.content) > 0, submission };
}

export async function studyStateFor(userId: string, lessonId: string): Promise<StudyState> {
  const row = await prisma.lessonStudy.findUnique({ where: { userId_lessonId: { userId, lessonId } } });
  return (row?.state as StudyState) ?? {};
}

/** Student must be enrolled (active or completed) in the lesson's course. */
export async function enrolledFor(userId: string, lessonId: string, activeOnly = true) {
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, select: { id: true, content: true, module: { select: { courseId: true } } } });
  if (!lesson) return null;
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId: lesson.module.courseId } } });
  const ok = enrollment && (activeOnly ? enrollment.status === "active" : ["active", "completed"].includes(enrollment.status));
  if (ok) return lesson;
  /* Letter 1, free for an accepted student before enrolling (switch: arrival.freeFirstLetter). */
  return !enrollment && (await freeLetterOpen(userId, lessonId)) ? lesson : null;
}

/**
 * Complete the lesson if every part is studied, the paper is passed and the
 * written answer is sent. Safe to call after any change.
 */
export async function tryCompleteAnwLesson(userId: string, lessonId: string) {
  const lesson = await loadLessonForCompletion(lessonId);
  const doc = parseAnwLesson(lesson?.content);
  if (!lesson || !doc) return { completed: false, earned: [] as unknown[], wuAwarded: 0 };
  const existing = await prisma.lessonProgress.findUnique({ where: { userId_lessonId: { userId, lessonId } } });
  if (existing?.completed) return { completed: true, earned: [], wuAwarded: 0, already: true };
  const [state, standing] = await Promise.all([studyStateFor(userId, lessonId), standingFor(userId, lessonId)]);
  if (!allStudied(doc, state, standing)) return { completed: false, earned: [], wuAwarded: 0 };
  if (!(await prerequisitesMet(userId, lesson))) return { completed: false, earned: [], wuAwarded: 0, blocked: "Complete the preceding lessons first." };
  const result = await serializable((tx) => completeLessonInTransaction(tx, userId, lesson));
  return { completed: true, earned: result.earned ?? [], wuAwarded: result.wuAwarded };
}
