import { catalogSchools } from "@/lib/catalog";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  ButtonLink,
  Eyebrow,
  PageHero,
  SchoolSigil,
  pad2,
  schoolPresentation,
  toRoman,
} from "@/components/anw";

export const dynamic = "force-dynamic";

export default async function SchoolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const school = process.env.DATABASE_URL
    ? await prisma.school.findUnique({
        where: { slug },
        include: {
          departments: { include: { courses: true } },
          courses: {
            orderBy: { order: "asc" },
            include: { modules: { include: { lessons: true } } },
          },
        },
      })
    : catalogSchools.find((s) => s.slug === slug);

  if (!school) notFound();

  const totalWU = school.courses.reduce((n, c) => n + c.wuValue, 0);
  const totalLessons = school.courses.reduce(
    (n, c) => n + c.modules.reduce((m, mod) => m + mod.lessons.length, 0),
    0,
  );
  const p = schoolPresentation(school.slug, school.order);

  return (
    <div className="w-full">
      <PageHero
        eyebrow={`Hall ${p.numeral} · No. ${p.catalogue} · A school of the Academy`}
        title={school.name}
        lede={<p className="m-0">{p.line || school.description}</p>}
        aside={
          <div className="relative flex aspect-square w-full max-w-[340px] items-center justify-center">
            <svg viewBox="0 0 340 340" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <circle className="anw-breath" cx="170" cy="170" r="165" fill="url(#sd-glow)" />
              <defs>
                <radialGradient id="sd-glow">
                  <stop offset="0" stopColor="#D9B565" stopOpacity="0.22" />
                  <stop offset="1" stopColor="#D9B565" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle className="anw-orbit-rev" cx="170" cy="170" r="150" fill="none" stroke="#D9B565" strokeOpacity="0.3" strokeDasharray="2 8" />
              <circle cx="170" cy="170" r="118" fill="#122018" stroke="#D9B565" strokeOpacity="0.6" strokeWidth="1.5" />
              <circle cx="170" cy="170" r="108" fill="none" stroke="#D9B565" strokeOpacity="0.3" />
              <text
                className="anw-fade"
                x="170"
                y="62"
                textAnchor="middle"
                fill="#D9B565"
                fontFamily="'EB Garamond', serif"
                fontSize="22"
              >
                {p.numeral}
              </text>
            </svg>
            <SchoolSigil sigil={p.sigil} size={120} color="#D9B565" strokeWidth={1.1} className="relative" />
          </div>
        }
      >
        <div className="grid max-w-[600px] grid-cols-2 gap-px border border-gold/20 bg-gold/20 sm:grid-cols-4">
          {[
            { n: school.courses.length, label: "Courses" },
            { n: school.departments.length, label: "Departments" },
            { n: totalLessons, label: "Lessons" },
            { n: totalWU, label: "WU available" },
          ].map((stat) => (
            <div key={stat.label} className="bg-night px-4 py-3.5">
              <span className="block font-display text-[30px] leading-tight text-gold">{stat.n}</span>
              <span className="text-[12px] text-parchment/70">{stat.label}</span>
            </div>
          ))}
        </div>
      </PageHero>

      {/* About the school */}
      <section className="mx-auto max-w-campus px-6 pb-8 pt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>About this school</Eyebrow>
            <p className="m-0 mt-5 font-display text-[clamp(24px,2.4vw,30px)] leading-[1.35] text-parchment">
              {school.description}
            </p>
          </div>
          <div>
            <Eyebrow>Departments</Eyebrow>
            <div className="mt-5 grid gap-px border border-gold/20 bg-gold/20 sm:grid-cols-2">
              {school.departments.map((dept, i) => (
                <div key={dept.id} className="flex flex-col gap-2 bg-night-raised p-6 sm:[&:last-child:nth-child(odd)]:col-span-2">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-gold">{toRoman(i + 1)}</span>
                  <h3 className="m-0 font-display text-[21px] font-normal leading-snug text-parchment">{dept.name}</h3>
                  {dept.description && (
                    <p className="m-0 text-[14px] leading-[1.65] text-parchment/70">{dept.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Course of study, on paper */}
      <section aria-labelledby="course-of-study" className="mx-auto max-w-campus px-6 py-20 sm:px-8">
        <div className="anw-paper border border-parchment-rule p-[clamp(20px,4vw,56px)] shadow-letter">
          <div className="flex flex-wrap justify-between gap-3 border-b-[3px] border-double border-ink pb-[18px] font-mono text-[12px] uppercase tracking-[0.14em] text-sepia">
            <span>Course of Study</span>
            <span>No. {p.catalogue}</span>
            <span>{school.name.replace(/^School of /, "")}</span>
          </div>
          <h2 id="course-of-study" className="m-0 mt-8 font-display text-[clamp(32px,3.6vw,46px)] font-normal leading-[1.05] text-ink">
            The courses, <em className="italic text-copper-deep">in the order they are taught.</em>
          </h2>
          <ol className="m-0 mt-8 flex list-none flex-col p-0">
            {school.courses.map((course, i) => {
              const lessonCount = course.modules.reduce((n, m) => n + m.lessons.length, 0);
              return (
                <li key={course.id} className="grid gap-x-8 gap-y-2 border-b border-dashed border-parchment-rule py-6 last:border-0 md:grid-cols-[72px_1fr_220px]">
                  <span className="font-mono text-[13px] text-copper-deep">
                    {p.catalogue}.{pad2(i + 1)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="m-0 font-display text-[24px] font-normal leading-snug text-ink">{course.title}</h3>
                    <p className="m-0 mt-2 max-w-2xl font-mono text-[13.5px] leading-[1.75] text-sepia-deep">
                      {course.description.length > 220 ? `${course.description.slice(0, 220)}…` : course.description}
                    </p>
                  </div>
                  <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-1 self-start font-mono text-[12px] text-sepia-deep md:grid-cols-1">
                    <div className="flex justify-between gap-3 md:border-b md:border-parchment-rule/60 md:pb-1">
                      <dt className="text-sepia">LEVEL</dt>
                      <dd className="m-0">{toRoman(course.level)}</dd>
                    </div>
                    <div className="flex justify-between gap-3 md:border-b md:border-parchment-rule/60 md:pb-1">
                      <dt className="text-sepia">HOURS</dt>
                      <dd className="m-0">{course.estimatedHours}</dd>
                    </div>
                    <div className="flex justify-between gap-3 md:border-b md:border-parchment-rule/60 md:pb-1">
                      <dt className="text-sepia">LESSONS</dt>
                      <dd className="m-0">
                        {course.modules.length} mod · {lessonCount}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-sepia">WU</dt>
                      <dd className="m-0 text-copper-deep">{course.wuValue}</dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
          <p className="m-0 max-w-xl font-display text-[24px] leading-snug text-parchment">
            The first lesson letter is waiting. <em className="italic text-gold">Begin when you are ready.</em>
          </p>
          <ButtonLink href={`/admissions?school=${school.slug}`} size="lg" arrow>
            Apply to the {school.name}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
