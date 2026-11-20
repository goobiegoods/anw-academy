import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getAcademicAccessContext } from "@/lib/academic-access";

export const dynamic = "force-dynamic";

export default async function ExamsPage() {
  const user = await getCurrentUser();

  const access = user ? await getAcademicAccessContext(user.id) : null;
  const enrolledCourseIds = access ? [...access.courseIds] : [];
  const enrolledSchoolIds = access ? [...access.schoolIds] : [];

  const [quizzes, attempts] = await Promise.all([
    access && (enrolledCourseIds.length > 0 || enrolledSchoolIds.length > 0)
      ? prisma.quiz.findMany({
      where: {
        type: { in: ["midterm", "final"] },
        OR: [
          { courseId: { in: enrolledCourseIds } },
          { courseId: null, schoolId: { in: enrolledSchoolIds } },
        ],
      },
      include: {
        course: { include: { school: true } },
        school: true,
      },
      orderBy: { title: "asc" },
      take: 30,
      })
      : Promise.resolve([]),
    user
      ? prisma.quizAttempt.findMany({
          where: { userId: user.id },
          select: { quizId: true, passed: true, score: true },
          orderBy: { attemptedAt: "desc" },
        })
      : Promise.resolve([]),
  ]);

  const attemptMap = new Map<string, { passed: boolean; score: number }>();
  for (const a of attempts) {
    if (!attemptMap.has(a.quizId)) {
      attemptMap.set(a.quizId, { passed: a.passed, score: a.score });
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-medium text-parchment">Assessments</h1>
        <p className="text-parchment/75 mt-1">Test your knowledge and earn Wellness Units</p>
      </div>

      {quizzes.length === 0 ? (
        <div className="p-8 text-center" style={{ backgroundColor: "#0F1B14", border: "1px solid rgba(217,181,101,0.22)" }}>
          <p className="text-sm text-parchment/75">
            No exams available yet. Enroll in a course to unlock midterm and final exams.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {quizzes.map((quiz) => {
            const attempt = attemptMap.get(quiz.id);
            const school = quiz.school ?? quiz.course?.school;
            const contextName = quiz.course?.title ?? school?.name ?? "ANW Academy";
            const schoolColor = school?.color ?? "#4a7c59";

            // Button: sole status indicator — no pill anywhere on card
            const btnStyle: React.CSSProperties = attempt?.passed
              ? { border: "1px solid rgba(217,181,101,0.4)", color: "#F7F2E4", backgroundColor: "transparent" }
              : attempt
              ? { backgroundColor: "#8E4824", color: "#F7F2E4" }
              : { backgroundColor: "#D9B565", color: "#0B1510" };
            const btnLabel = attempt?.passed
              ? `Review · ${attempt.score}%`
              : attempt
              ? `Retry · ${attempt.score}%`
              : "Begin Exam →";

            return (
              <div
                key={quiz.id}
                className="overflow-hidden hover:-translate-y-0.5 transition-all"
                style={{ backgroundColor: "#0F1B14", border: "1px solid rgba(217,181,101,0.22)" }}
              >
                <div className="flex">
                  {/* School identity: ONLY this 4px stripe */}
                  <div className="w-[4px] flex-shrink-0" style={{ backgroundColor: schoolColor }} />

                  <div className="flex-1 px-5 py-4">
                    <div className="flex items-center justify-between gap-4 flex-wrap">

                      {/* Left: school label + title + pass threshold */}
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-[10px] uppercase tracking-[0.18em] font-bold mb-1"
                          style={{ color: "#D9B565" }}
                        >
                          {contextName.replace("School of ", "")}
                        </p>
                        <h2 className="font-display font-medium text-[15px] text-parchment leading-snug mb-1">
                          {quiz.title}
                        </h2>
                        <p className="text-[11px] text-parchment/60">
                          Pass threshold: {quiz.passingScore}%
                        </p>
                      </div>

                      {/* Right: WU + action button */}
                      <div className="flex items-center gap-4 flex-shrink-0">
                        <div className="flex flex-col items-end">
                          <span className="font-display font-medium text-gold text-2xl leading-none">
                            {quiz.wuValue}
                          </span>
                          <span className="text-[9px] font-semibold uppercase tracking-wide text-gold mt-0.5">
                            WU
                          </span>
                        </div>
                        <Link
                          href={`/dashboard/exams/${quiz.id}`}
                          className="inline-flex items-center text-[13px] font-bold px-5 py-2.5 transition-opacity hover:opacity-90 flex-shrink-0 whitespace-nowrap"
                          style={btnStyle}
                        >
                          {btnLabel}
                        </Link>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
