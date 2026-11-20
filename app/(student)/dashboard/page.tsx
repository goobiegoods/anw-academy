import Link from "next/link";
import { ChevronRight, Network } from "lucide-react";
import { getInitials } from "@/lib/utils";
import Constellation from "@/components/study/Constellation";
import {
  ButtonLink,
  Eyebrow,
  Plate,
  SchoolSigil,
  TextLink,
  schoolPresentation,
  toRoman,
} from "@/components/anw";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";


// Rotating weekly messages from the founder — index by ISO week number
const FOUNDER_QUOTES = [
  "The wisdom in these pages has guided healers for centuries. Your work here honors that lineage.",
];

function isoWeek(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export default async function MyStudyPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="py-24 text-center">
        <h1 className="m-0 font-display text-[32px] font-normal text-parchment">Welcome to the Academy</h1>
        <p className="mt-2 text-[15px] text-parchment/70">
          <Link href="/login" className="text-gold">Sign in</Link> to begin.
        </p>
      </div>
    );
  }

  const [enrollments, completedProgress, recentDiscoveries, schools, announcements] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: user.id },
      include: {
        course: {
          include: {
            school: true,
            modules: {
              orderBy: { order: "asc" },
              include: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true } } },
            },
          },
        },
      },
      orderBy: { startedAt: "desc" },
    }),
    prisma.lessonProgress.findMany({
      where: { userId: user.id, completed: true },
      select: { lessonId: true, completedAt: true },
    }),
    prisma.lessonProgress.findMany({
      where: { userId: user.id, completed: true, completedAt: { not: null } },
      orderBy: { completedAt: "desc" },
      take: 3,
      include: {
        lesson: {
          select: {
            id: true,
            title: true,
            module: { select: { course: { select: { title: true, slug: true } } } },
          },
        },
      },
    }),
    prisma.school.findMany({
      orderBy: { order: "asc" },
      include: { _count: { select: { courses: true } } },
    }),
    prisma.announcement.findMany({
      where: { audience: { in: ["all", "students"] } },
      orderBy: { createdAt: "desc" },
      take: 2,
    }),
  ]);

  const enrolledSlugs = enrollments.map((e) => e.course.slug);
  const enrolledSchoolNames = [...new Set(enrollments.map((e) => e.course.school.name))];
  const instructors =
    enrollments.length > 0
      ? await prisma.faculty.findMany({
          where: {
            isActive: true,
            OR: [
              { coursesTaught: { hasSome: enrolledSlugs } },
              { schools: { hasSome: enrolledSchoolNames } },
            ],
          },
          orderBy: [{ isFounding: "desc" }, { joinedAt: "asc" }],
          take: 6,
        })
      : [];

  const completedSet = new Set(completedProgress.map((p) => p.lessonId));
  const completedAtByLesson = new Map(
    completedProgress.map((p) => [p.lessonId, p.completedAt] as const)
  );

  const firstName = user.name.split(" ")[0];
  const memberSince = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const quote = FOUNDER_QUOTES[isoWeek(new Date()) % FOUNDER_QUOTES.length];

  // Courses still in progress, with per-course completion + last-studied date
  const currentStudies = enrollments
    .map((e) => {
      const lessons = e.course.modules.flatMap((m) => m.lessons);
      const doneCount = lessons.filter((l) => completedSet.has(l.id)).length;
      const pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;
      const lastStudied = lessons
        .map((l) => completedAtByLesson.get(l.id))
        .filter((d): d is Date => !!d)
        .sort((a, b) => b.getTime() - a.getTime())[0];
      const nextLesson = lessons.find((l) => !completedSet.has(l.id));
      return { enrollment: e, lessons, doneCount, pct, lastStudied, nextLesson };
    })
    .filter((c) => c.pct < 100);

  const lead = currentStudies[0];
  const leadSchool = lead ? schoolPresentation(lead.enrollment.course.school.slug, lead.enrollment.course.school.order) : null;
  const leadNextIdx = lead?.nextLesson ? lead.lessons.findIndex((l) => l.id === lead.nextLesson?.id) : -1;
  const plates = completedProgress.length;

  return (
    <div className="flex flex-col gap-9">
      {/* ── Greeting ─────────────────────────────────────────────────────── */}
      <header className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <Eyebrow>
            {leadSchool && lead
              ? `Hall ${leadSchool.numeral} · ${lead.enrollment.course.school.name}`
              : "My Study"}
          </Eyebrow>
          <h1 className="m-0 mt-2.5 font-display text-[clamp(38px,4.6vw,54px)] font-normal leading-none text-parchment">
            Welcome back, <em className="italic text-gold">{firstName}.</em>
          </h1>
          <p className="m-0 mt-3 text-[16px] text-parchment/75">
            {lead?.nextLesson
              ? <>Your lamp is still lit in <span className="text-parchment">{lead.nextLesson.title}</span>. Pick up where you left off.</>
              : "Choose a course and your first lesson letter will be waiting."}
          </p>
          <p className="m-0 mt-2 font-mono text-[11.5px] tracking-[0.14em] text-parchment/55">
            {user.studentId ? `STUDENT No. ${user.studentId} · ` : ""}MEMBER SINCE {memberSince.toUpperCase()}
          </p>
        </div>
        <Link
          href="/dashboard/profile"
          aria-label="Your student record"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display text-[20px] text-night no-underline"
        >
          {firstName.charAt(0).toUpperCase()}
        </Link>
      </header>

      <div className="grid gap-7 xl:grid-cols-[1fr_320px]">
        <div className="flex min-w-0 flex-col gap-7">
          {/* ── Current lecture ─────────────────────────────────────────── */}
          {lead ? (
            <section aria-label="Current lesson" className="border border-gold/35 bg-night-raised">
              <div className="relative flex aspect-[16/7] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_50%_70%_at_30%_60%,rgba(217,181,101,0.28),transparent_70%),linear-gradient(180deg,#1A2C21,#0B1510)]">
                <svg viewBox="0 0 400 175" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-35" aria-hidden="true">
                  <g fill="none" stroke="#D9B565" strokeWidth="0.8">
                    <path d="M60 175V60M60 120c-24-3-36-20-36-42 24 3 36 20 36 42zM60 92c20-3 30-17 30-35-20 3-30 17-30 35z" />
                    <path d="M340 175V80M340 130c-20-2-30-16-30-34 20 2 30 16 30 34zM340 108c16-2 24-14 24-28-16 2-24 14-24 28z" />
                  </g>
                </svg>
                <Link
                  href={
                    lead.nextLesson
                      ? `/dashboard/courses/${lead.enrollment.course.slug}/lessons/${lead.nextLesson.id}`
                      : `/dashboard/courses/${lead.enrollment.course.slug}`
                  }
                  aria-label={lead.nextLesson ? `Resume: ${lead.nextLesson.title}` : "Open the course"}
                  className="relative flex h-[88px] w-[88px] items-center justify-center rounded-full border border-gold bg-night/60 text-gold transition-colors hover:bg-gold hover:text-night"
                >
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </Link>
                <span className="absolute bottom-5 left-6 font-mono text-[11px] tracking-[0.2em] text-parchment/80">
                  LESSON LETTER · LECTURE IN FULL
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-5 px-7 py-6">
                <div className="min-w-0">
                  <p className="m-0 font-mono text-[11px] tracking-[0.2em] text-gold">
                    {leadNextIdx >= 0
                      ? `LESSON ${toRoman(leadNextIdx + 1)} OF ${toRoman(lead.lessons.length)}`
                      : lead.enrollment.course.title.toUpperCase()}
                  </p>
                  <h2 className="m-0 mt-1.5 font-display text-[28px] font-medium leading-tight text-parchment">
                    {lead.nextLesson?.title ?? lead.enrollment.course.title}
                  </h2>
                  <p className="m-0 mt-1 text-[14px] text-parchment/65">{lead.enrollment.course.title}</p>
                </div>
                <div className="flex min-w-[200px] flex-[0_1_320px] flex-col gap-2">
                  <div
                    role="progressbar"
                    aria-label="Course progress"
                    aria-valuenow={lead.pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-[3px] bg-parchment/15"
                  >
                    <div className="h-full bg-gold" style={{ width: `${lead.pct}%` }} />
                  </div>
                  <span className="font-mono text-[12px] text-parchment/70">
                    {lead.doneCount} of {lead.lessons.length} lessons ·{" "}
                    {lead.lastStudied
                      ? `last studied ${lead.lastStudied.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
                      : "not started yet"}
                  </span>
                </div>
              </div>
            </section>
          ) : (
            <section className="flex flex-col items-start gap-4 border border-gold/35 bg-night-raised p-8">
              <Eyebrow>Your desk is ready</Eyebrow>
              <h2 className="m-0 font-display text-[30px] font-normal text-parchment">No studies in progress yet.</h2>
              <p className="m-0 max-w-lg text-[15px] leading-[1.65] text-parchment/75">
                Look through the six schools and begin a course. Your first lesson letter will be waiting here.
              </p>
              <ButtonLink href="/dashboard/courses" arrow>
                Browse the courses
              </ButtonLink>
            </section>
          )}

          {/* ── Constellation + founder letter ──────────────────────────── */}
          <div className="grid gap-6 md:grid-cols-2">
            <section aria-label="Your progress" className="flex flex-col gap-4 border border-gold/20 p-7">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="m-0 font-display text-[24px] font-medium text-parchment">Your Constellation</h3>
                {lead && (
                  <span className="font-mono text-[12px] text-gold">
                    {lead.doneCount} / {lead.lessons.length} LIT
                  </span>
                )}
              </div>
              <Constellation
                total={lead?.lessons.length ?? 12}
                lit={lead?.doneCount ?? 0}
                label={
                  lead
                    ? `${lead.lessons.length} lessons drawn as stars; ${lead.doneCount} are lit`
                    : "A constellation of lessons, not yet lit"
                }
              />
              <p className="m-0 text-[14px] leading-[1.6] text-parchment/70">
                {lead
                  ? lead.lessons.length - lead.doneCount === 0
                    ? "Every lesson in this course is lit."
                    : `${lead.lessons.length - lead.doneCount} lessons to go in ${lead.enrollment.course.title}.`
                  : "Each lesson you complete lights a star."}
              </p>
            </section>

            <section
              aria-label="From the founder's desk"
              className="flex flex-col gap-3.5 border border-gold/20 bg-gradient-to-b from-parchment/[0.04] to-transparent p-7"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="m-0 font-display text-[24px] font-medium text-parchment">From the Founder&rsquo;s Desk</h3>
                <span className="font-mono text-[11px] tracking-[0.16em] text-gold">THIS WEEK</span>
              </div>
              <p className="m-0 font-display text-[19px] italic leading-[1.5] text-parchment/90">&ldquo;{quote}&rdquo;</p>
              <span className="font-script text-[28px] leading-none text-gold">Orel Fitch</span>
              <span className="font-mono text-[11px] tracking-[0.14em] text-parchment/55">FOUNDER &amp; ACADEMIC DIRECTOR</span>
            </section>
          </div>

          {announcements.length > 0 && (
            <section aria-labelledby="reading-room-notices" className="border border-gold/20 p-7">
              <div className="flex items-center justify-between gap-4">
                <h2 id="reading-room-notices" className="m-0 font-display text-[24px] font-medium text-parchment">
                  Notices from the Academy
                </h2>
                <TextLink href="/dashboard/student-life">Student Life</TextLink>
              </div>
              <div className="mt-4 grid gap-px border border-gold/15 bg-gold/15 sm:grid-cols-2">
                {announcements.map((announcement) => (
                  <article key={announcement.id} className="bg-night px-5 py-4">
                    <p className="m-0 font-display text-[18px] text-parchment">{announcement.title}</p>
                    <p className="m-0 mt-1 line-clamp-2 text-[13px] leading-5 text-parchment/65">{announcement.body}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* ── Current studies ─────────────────────────────────────────── */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="m-0 font-display text-[26px] font-normal text-parchment">Current Studies</h2>
              <TextLink href="/dashboard/courses">All courses</TextLink>
            </div>
            {currentStudies.length === 0 ? (
              <p className="m-0 border border-gold/20 p-7 text-[15px] text-parchment/70">
                No courses in progress. Explore the curricula of the six schools to begin.
              </p>
            ) : (
              <div className="grid gap-px border border-gold/20 bg-gold/20 md:grid-cols-2">
                {currentStudies.map(({ enrollment: e, lessons, doneCount, pct, lastStudied, nextLesson }) => (
                  <article key={e.id} className="flex flex-col gap-3 bg-night-raised p-6">
                    <p className="m-0 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                      {e.course.school.name.replace("School of ", "")}
                    </p>
                    <h3 className="m-0 font-display text-[22px] font-normal leading-snug text-parchment">{e.course.title}</h3>
                    <div className="h-[3px] bg-parchment/15">
                      <div className="h-full bg-gold" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="flex justify-between font-mono text-[11.5px] text-parchment/60">
                      <span>
                        {doneCount}/{lessons.length} lessons
                      </span>
                      <span>
                        {lastStudied
                          ? `Last ${lastStudied.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
                          : "Not started"}
                      </span>
                    </div>
                    <TextLink
                      href={
                        nextLesson
                          ? `/dashboard/courses/${e.course.slug}/lessons/${nextLesson.id}`
                          : `/dashboard/courses/${e.course.slug}`
                      }
                      className="mt-auto self-start"
                    >
                      Resume studies
                    </TextLink>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* ── Human Body Atlas ───────────────────────────────────────── */}
          <Link
            href="/dashboard/atlas"
            className="group flex flex-wrap items-center justify-between gap-5 border border-gold/20 p-7 text-parchment no-underline transition-colors hover:border-gold/45 hover:bg-night-raised"
          >
            <div className="flex items-center gap-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
                <Network size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="m-0 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">A study layer</p>
                <h2 className="m-0 mt-1 font-display text-[24px] font-normal">The Human Body Atlas</h2>
                <p className="m-0 mt-1 max-w-xl text-[14px] leading-6 text-parchment/70">
                  How anatomy, physiology, evidence, the traditions and the six schools connect. Begin with the lymphatic
                  system.
                </p>
              </div>
            </div>
            <span className="text-[14px] tracking-[0.06em] text-gold">
              Open the Atlas <ChevronRight size={14} className="inline transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>

          {/* ── My schools ─────────────────────────────────────────────── */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-normal text-parchment">The Six Schools</h2>
            <div className="grid gap-px border border-gold/20 bg-gold/20 sm:grid-cols-2 lg:grid-cols-3">
              {schools.map((school) => {
                const pres = schoolPresentation(school.slug, school.order);
                return (
                  <Link
                    key={school.id}
                    href={`/schools/${school.slug}`}
                    className="flex flex-col gap-2 bg-night-raised p-5 text-parchment no-underline transition-colors hover:bg-ink"
                  >
                    <div className="flex items-center justify-between">
                      <SchoolSigil sigil={pres.sigil} size={28} color="#D9B565" />
                      <span className="font-display text-[20px] text-gold/80">{pres.numeral}</span>
                    </div>
                    <h3 className="m-0 font-display text-[18px] font-normal leading-snug">{school.name}</h3>
                    <p className="m-0 font-mono text-[11px] text-parchment/55">
                      {school._count.courses} {school._count.courses === 1 ? "course" : "courses"}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        {/* ── Right column: Scholar, herbarium, instructors ─────────────── */}
        <aside aria-label="Scholar and collection" className="flex flex-col gap-7 border-gold/15 bg-night-raised p-7 xl:border-l">
          <section className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <span className="anw-breath h-2.5 w-2.5 rounded-full bg-gold shadow-lamp" aria-hidden="true" />
              <h3 className="m-0 font-display text-[22px] font-medium text-parchment">Scholar</h3>
              <span className="font-mono text-[10px] tracking-[0.18em] text-parchment/60">STUDY COMPANION</span>
            </div>
            <p className="m-0 border border-parchment/10 bg-parchment/[0.05] p-4 text-[14px] leading-[1.6] text-parchment/85">
              Stuck on a concept? The Scholar draws on the full ANW curriculum. It explains; your mentors and the
              examination decide.
            </p>
            <form action="/dashboard/ai-tutor" method="get" className="flex flex-col gap-2">
              <label htmlFor="scholar-ask" className="text-[13px] text-parchment/70">
                Ask about your studies
              </label>
              <div className="flex gap-2">
                <input
                  id="scholar-ask"
                  name="question"
                  type="text"
                  maxLength={2000}
                  placeholder={lead?.nextLesson ? `About “${lead.nextLesson.title.split(" — ")[0]}”…` : "Why bitter before meals?"}
                  className="min-h-11 min-w-0 flex-1 border border-gold/35 bg-night px-3.5 text-[14px] text-parchment placeholder:text-parchment/40 focus:border-gold focus:outline-none"
                />
                <button type="submit" aria-label="Send question" className="flex h-11 w-11 flex-shrink-0 items-center justify-center bg-gold text-night">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </form>
          </section>

          <section className="flex flex-col gap-3.5">
            <div className="flex items-baseline justify-between">
              <h3 className="m-0 font-display text-[22px] font-medium text-parchment">Herbarium</h3>
              <TextLink href="/dashboard/certifications" className="min-h-0 text-[13px]">
                Diplomas
              </TextLink>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {Array.from({ length: Math.min(plates, 5) }, (_, i) => (
                <Plate key={i} index={i} />
              ))}
              <Plate empty label={toRoman(plates + 1)} />
            </div>
            <p className="m-0 font-mono text-[11px] leading-[1.6] tracking-[0.04em] text-parchment/60">
              {plates === 0
                ? "A plate is pressed for each lesson you complete."
                : `${plates} ${plates === 1 ? "plate" : "plates"} pressed: one for each lesson completed.`}
            </p>
          </section>

          <section className="flex flex-col gap-1">
            <h3 className="m-0 mb-2 font-display text-[22px] font-medium text-parchment">Next on the desk</h3>
            {[
              lead?.nextLesson
                ? { k: "LETTER", t: lead.nextLesson.title, href: `/dashboard/courses/${lead.enrollment.course.slug}/lessons/${lead.nextLesson.id}` }
                : { k: "BEGIN", t: "Choose your first course", href: "/dashboard/courses" },
              { k: "WRITE", t: "Letters & coursework", href: "/dashboard/assignments" },
              { k: "EXAM", t: "Examinations", href: "/dashboard/exams" },
              { k: "SEAT", t: "Take a seat in the Reading Room", href: "/dashboard/reading-room" },
            ].map((row) => (
              <Link
                key={row.k}
                href={row.href}
                className="flex min-h-11 items-baseline gap-3.5 border-b border-parchment/10 py-3 text-parchment no-underline last:border-0 hover:text-gold"
              >
                <span className="min-w-[48px] font-mono text-[11px] text-gold">{row.k}</span>
                <span className="text-[14px] leading-snug">{row.t}</span>
              </Link>
            ))}
          </section>

          {instructors.length > 0 && (
            <section className="flex flex-col gap-3">
              <h3 className="m-0 font-display text-[22px] font-medium text-parchment">Your Instructors</h3>
              {instructors.map((f) => (
                <Link key={f.id} href={`/faculty/${f.slug}`} className="flex items-center gap-3 text-parchment no-underline hover:text-gold">
                  {f.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={f.photoUrl} alt="" className="h-10 w-10 flex-shrink-0 rounded-full border-2 border-gold object-cover" />
                  ) : (
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-gold bg-ink font-display text-[13px] text-gold">
                      {getInitials(f.name)}
                    </span>
                  )}
                  <span>
                    <span className="block text-[14px] leading-tight">{f.name}</span>
                    <span className="block text-[12px] italic text-parchment/60">{f.title}</span>
                  </span>
                </Link>
              ))}
            </section>
          )}

          {recentDiscoveries.length > 0 && (
            <section className="flex flex-col gap-1">
              <h3 className="m-0 mb-2 font-display text-[22px] font-medium text-parchment">Recently completed</h3>
              {recentDiscoveries.map((p) => (
                <Link
                  key={p.lessonId}
                  href={`/dashboard/courses/${p.lesson.module.course.slug}/lessons/${p.lesson.id}`}
                  className="flex items-baseline gap-3 border-b border-parchment/10 py-2.5 text-parchment no-underline last:border-0 hover:text-gold"
                >
                  <span className="min-w-[48px] font-mono text-[11px] text-gold">
                    {p.completedAt?.toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase()}
                  </span>
                  <span className="line-clamp-2 text-[14px] leading-snug">{p.lesson.title}</span>
                </Link>
              ))}
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
