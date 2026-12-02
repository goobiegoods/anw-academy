import "server-only";
import { prisma } from "@/lib/prisma";
import { paperForStudent, words, type AnwLessonDoc } from "./logic";
import { attemptData, lessonRecords, standingFor, studyStateFor, toClientDoc } from "./server";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export type LessonNavItem = { n: string; t: string; state: string; href: string | null; current: boolean };

/** Everything the lesson page needs, serialisable for the client. The exam pool is never included. */
export async function anwLessonContext(opts: {
  userId: string; lessonId: string; doc: AnwLessonDoc; slug: string; studentName?: string;
  courseTitle: string; courseLabel: string; ordered: { id: string; title: string }[]; doneIds: Set<string>; reachable: number;
}) {
  const { userId, lessonId, doc, slug, ordered, doneIds, reachable } = opts;
  const idx = ordered.findIndex((l) => l.id === lessonId);
  const { quiz } = await lessonRecords(lessonId);
  const [state, standing, attempts, progress] = await Promise.all([
    studyStateFor(userId, lessonId),
    standingFor(userId, lessonId),
    quiz ? prisma.quizAttempt.findMany({ where: { userId, quizId: quiz.id }, orderBy: { startedAt: "asc" } }) : [],
    prisma.lessonProgress.findUnique({ where: { userId_lessonId: { userId, lessonId } } }),
  ]);

  const submitted = attempts.filter((a) => a.submittedAt).map((a) => {
    const d = attemptData(a.answers);
    return d?.results ? { submitted: true, score: a.score, total: d.results.length, results: d.results, at: a.submittedAt!.getTime(), written: d.written } : null;
  }).filter(Boolean);
  const open = attempts.find((a) => !a.submittedAt);
  const openData = open ? attemptData(open.answers) : null;
  const current = open && openData
    ? { attemptId: open.id, qs: paperForStudent(doc.exam, openData.draw), ans: openData.answers, order: openData.order, written: openData.written, pos: 0 }
    : null;

  const sub = standing.submission;
  const written = sub && sub.status !== "draft"
    ? { at: sub.submittedAt.getTime(), words: words(sub.content), status: sub.status, feedback: sub.feedback ?? null, reviewedAt: sub.reviewedAt ? sub.reviewedAt.getTime() : null }
    : null;

  const lessons: LessonNavItem[] = ordered.map((l, i) => {
    const sealed = i > reachable;
    const st = l.id === lessonId ? "Open" : doneIds.has(l.id) ? "Finished" : sealed ? "Sealed" : "Waiting";
    return { n: ROMAN[i] ?? String(i + 1), t: l.title.split(" — ")[0], state: st, href: sealed ? null : `/dashboard/courses/${slug}/lessons/${l.id}`, current: l.id === lessonId };
  });

  return {
    lessonId,
    studentFirstName: (opts.studentName || "").trim().split(/\s+/)[0] || null,
    doc: toClientDoc(doc),
    lessons,
    state,
    exam: { attempts: submitted, current },
    written,
    standing: { examPassed: standing.examPassed, writtenSent: standing.writtenSent },
    completedAt: progress?.completed && progress.completedAt ? progress.completedAt.getTime() : null,
    meta: {
      courseLabel: opts.courseLabel,
      courseTitle: opts.courseTitle,
      kickLeft: `${opts.courseLabel} · Lesson ${ROMAN[idx] ?? idx + 1}`,
      kickRight: `${idx + 1} of ${ordered.length}`,
    },
  };
}
export type AnwLessonContext = Awaited<ReturnType<typeof anwLessonContext>>;
