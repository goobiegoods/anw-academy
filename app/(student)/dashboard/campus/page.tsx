import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import CampusMap, { type CampusSchool } from "@/components/scenes/CampusMap";
import { schoolPresentation } from "@/components/anw";

export const dynamic = "force-dynamic";

export const metadata = { title: "The Campus — Academy of Natural Wellness" };

export default async function CampusPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [enrollments, completed, schools, diplomas] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: user.id },
      include: {
        course: {
          include: {
            school: true,
            modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, select: { id: true } } } },
          },
        },
      },
      orderBy: { startedAt: "desc" },
    }),
    prisma.lessonProgress.findMany({ where: { userId: user.id, completed: true }, select: { lessonId: true } }),
    prisma.school.findMany({ orderBy: { order: "asc" }, include: { _count: { select: { courses: true } } } }),
    prisma.studentCertification.count({ where: { userId: user.id, status: "awarded" } }),
  ]);

  const done = new Set(completed.map((c) => c.lessonId));
  const campusSchools: CampusSchool[] = schools.map((s) => {
    const pres = schoolPresentation(s.slug, s.order);
    const lessonIds = enrollments
      .filter((e) => e.course.schoolId === s.id)
      .flatMap((e) => e.course.modules.flatMap((m) => m.lessons.map((l) => l.id)));
    return {
      sigil: pres.sigil,
      name: s.name,
      slug: s.slug,
      numeral: pres.numeral,
      line: pres.line,
      done: lessonIds.filter((id) => done.has(id)).length,
      total: lessonIds.length,
      courses: s._count.courses,
    };
  });

  let nextLessonHref: string | null = null;
  for (const e of enrollments) {
    const next = e.course.modules.flatMap((m) => m.lessons).find((l) => !done.has(l.id));
    if (next) {
      nextLessonHref = `/dashboard/courses/${e.course.slug}/lessons/${next.id}`;
      break;
    }
  }

  return (
    <div className="flex min-h-full flex-col bg-night-deep">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/15 bg-night/90 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            aria-label="Back to my study"
            className="flex h-11 w-11 items-center justify-center border border-gold/35 text-gold"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </Link>
          <div>
            <p className="m-0 font-mono text-[11px] tracking-[0.24em] text-gold">THE CAMPUS · DUSK</p>
            <h1 className="m-0 mt-0.5 font-display text-[28px] font-normal text-parchment">The Garden Grounds</h1>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5 font-mono text-[12px] tracking-[0.12em]">
          <span className="inline-flex min-h-9 items-center gap-2 border border-parchment/20 px-3.5 text-parchment/85">
            <span className="h-2 w-2 rounded-full bg-moss-lit" aria-hidden="true" />[N] ON CAMPUS
          </span>
          <span className="inline-flex min-h-9 items-center border border-gold/40 px-3.5 text-gold">
            {completed.length} {completed.length === 1 ? "PLATE" : "PLATES"} · {diplomas} {diplomas === 1 ? "DIPLOMA" : "DIPLOMAS"}
          </span>
        </div>
      </header>
      <CampusMap schools={campusSchools} plates={completed.length} diplomas={diplomas} nextLessonHref={nextLessonHref} />
    </div>
  );
}
