import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import ProgressBar from "@/components/shared/ProgressBar";
import StudyHeader from "@/components/study/StudyHeader";
import { ButtonLink, SchoolSigil, TextLink, schoolPresentation, toRoman } from "@/components/anw";
import { getOnboarding } from "@/lib/onboarding";


export default async function CoursesPage() {
  const user = await getCurrentUser();

  const enrollments = user
    ? await prisma.enrollment.findMany({
        where: { userId: user.id },
        include: {
          course: {
            include: {
              school: true,
              modules: { include: { lessons: true } },
            },
          },
        },
        orderBy: { startedAt: "desc" },
      })
    : [];

  const allLessonIds = enrollments.flatMap((e) =>
    e.course.modules.flatMap((m) => m.lessons.map((l) => l.id))
  );
  const completedLessons =
    user && allLessonIds.length
      ? await prisma.lessonProgress.findMany({
          where: { userId: user.id, lessonId: { in: allLessonIds }, completed: true },
        })
      : [];
  const completedSet = new Set(completedLessons.map((c) => c.lessonId));

  const enrolledCourseIds = enrollments.map((e) => e.courseId);
  const onboarding = user ? await getOnboarding(user.id) : null;
  /* Lead with the school the student chose on arrival; otherwise the first school they're enrolled in. */
  const homeSchool = onboarding?.schoolSlug ?? enrollments[0]?.course.school.slug ?? null;
  const availableCourses = await prisma.course.findMany({
    where: { status: "published", ...(enrolledCourseIds.length ? { id: { notIn: enrolledCourseIds } } : {}), ...(homeSchool ? { school: { slug: homeSchool } } : {}) },
    include: { school: true },
    orderBy: [{ school: { order: "asc" } }, { order: "asc" }],
    take: homeSchool ? 8 : 6,
  });
  const requested = onboarding?.requestedCourseId && !enrolledCourseIds.includes(onboarding.requestedCourseId)
    ? await prisma.course.findUnique({ where: { id: onboarding.requestedCourseId }, select: { title: true, slug: true } })
    : null;
  const firstPick = availableCourses[0] ?? null;

  return (
    <div className="flex flex-col gap-12">
      <StudyHeader
        eyebrow="My Courses · The Course Folder"
        title="Your courses,"
        accent="one letter at a time."
        lede="Your enrolled courses and how far you have come in each."
      />

      <section aria-labelledby="enrolled">
        <h2 id="enrolled" className="m-0 mb-5 font-display text-[26px] font-normal text-parchment">Enrolled</h2>
        {enrollments.length === 0 ? (
          <div className="border border-gold/20 bg-night-raised p-8 text-center">
            {requested ? (
              <>
                <p className="m-0 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">Requested</p>
                <p className="m-0 mt-2 font-display text-[22px] text-parchment">{requested.title}</p>
                <p className="m-0 mt-2 text-[15px] text-parchment/75">The Registrar opens it by hand, usually within one business day. It will appear here, and on your desk, the moment it&apos;s open.</p>
              </>
            ) : (
              <>
                <p className="m-0 text-[15px] text-parchment/75">You aren&apos;t enrolled in a course yet.{firstPick ? ` Most students in ${firstPick.school.name.replace("School of ", "")} begin with ${firstPick.title}.` : ""}</p>
                {firstPick ? <ButtonLink href={`/dashboard/courses/${firstPick.slug}`} variant="gold" size="sm" className="mt-5">Start with {firstPick.title}</ButtonLink> : null}
              </>
            )}
          </div>
        ) : (
          <div className="grid gap-px border border-gold/20 bg-gold/20 md:grid-cols-2 lg:grid-cols-3">
            {enrollments.map((e) => {
              const lessons = e.course.modules.flatMap((m) => m.lessons);
              const doneCount = lessons.filter((l) => completedSet.has(l.id)).length;
              const pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;
              const pres = schoolPresentation(e.course.school.slug, e.course.school.order);
              return (
                <Link
                  key={e.id}
                  href={`/dashboard/courses/${e.course.slug}`}
                  className="group flex flex-col gap-3 bg-night-raised p-6 text-parchment no-underline transition-colors hover:bg-ink"
                >
                  <div className="flex items-center justify-between">
                    <SchoolSigil sigil={pres.sigil} size={30} color="#D9B565" />
                    <span className="font-mono text-[11px] tracking-[0.16em] text-gold">HALL {pres.numeral}</span>
                  </div>
                  <p className="m-0 font-mono text-[11px] uppercase tracking-[0.16em] text-parchment/60">
                    {e.course.school.name.replace("School of ", "")}
                  </p>
                  <h3 className="m-0 font-display text-[22px] font-normal leading-snug">{e.course.title}</h3>
                  <p className="m-0 font-mono text-[11.5px] text-parchment/60">
                    Level {toRoman(e.course.level)} · {e.course.estimatedHours} hours · {e.course.wuValue} WU
                  </p>
                  <div className="mt-auto pt-2">
                    <ProgressBar value={pct} />
                    <p className="m-0 mt-2 font-mono text-[11.5px] text-parchment/70">
                      {doneCount} of {lessons.length} letters · {pct}%
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section aria-labelledby="continue">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="continue" className="m-0 font-display text-[26px] font-normal text-parchment">
            {homeSchool && availableCourses[0] ? `From ${availableCourses[0].school.name.replace("School of ", "")}` : "From the catalogue"}
          </h2>
          <TextLink href="/schools">All six schools</TextLink>
        </div>
        <div className="grid gap-px border border-gold/20 bg-gold/20 md:grid-cols-2 lg:grid-cols-3">
          {availableCourses.map((course) => {
            const pres = schoolPresentation(course.school.slug, course.school.order);
            return (
              <div key={course.id} className="flex flex-col gap-3 bg-night-raised p-6">
                <p className="m-0 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  Course {pres.catalogue}.{course.order} · {course.school.name.replace("School of ", "")}
                </p>
                <h3 className="m-0 font-display text-[21px] font-normal leading-snug text-parchment">{course.title}</h3>
                <p className="m-0 font-mono text-[11.5px] text-parchment/60">
                  Level {toRoman(course.level)} · {course.estimatedHours} hours · {course.wuValue} WU
                </p>
                <ButtonLink href={`/dashboard/courses/${course.slug}`} variant="outline" size="sm" className="mt-auto">
                  Read the course of study
                </ButtonLink>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
