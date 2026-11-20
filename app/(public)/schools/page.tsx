import { catalogSchools } from "@/lib/catalog";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  ButtonLink,
  Eyebrow,
  PageHero,
  SchoolSigil,
  TextLink,
  pad2,
  schoolPresentation,
} from "@/components/anw";

export const dynamic = "force-dynamic";

export default async function SchoolsPage() {
  const schools = process.env.DATABASE_URL
    ? await prisma.school.findMany({
        orderBy: { order: "asc" },
        include: {
          departments: true,
          courses: { orderBy: { order: "asc" } },
        },
      })
    : catalogSchools;

  return (
    <div className="w-full">
      <PageHero
        eyebrow="The Prospectus · The Six Schools"
        title="Six schools of study."
        accent="One understanding."
        lede={
          <p className="m-0">
            Each school is a complete course of study: lectures in full, lesson letters, written work that a mentor
            reads and returns, and an examination at the end. Begin where your interest is strongest. Your Wellness
            Units carry across all six.
          </p>
        }
      />

      {/* ── The catalogue (index) ───────────────────────────────────── */}
      <section aria-labelledby="catalogue-heading" className="anw-desk">
        <div className="mx-auto max-w-campus px-6 py-20 sm:px-8">
          <div className="anw-paper border border-parchment-rule px-[clamp(20px,4vw,48px)] py-12 shadow-letter">
            <div className="mb-10 text-center">
              <Eyebrow tone="copper">The Catalogue</Eyebrow>
              <h2 id="catalogue-heading" className="m-0 mt-3 font-display text-[clamp(34px,4vw,52px)] font-normal text-ink">
                Six Schools of Study
              </h2>
              <p className="m-0 mt-2 font-display text-[19px] italic text-sepia">
                Each course: lectures · lesson letters · mentor correspondence · examination
              </p>
            </div>
            <div className="border-y-[3px] border-double border-ink">
              {schools.map((school, i) => {
                const p = schoolPresentation(school.slug, school.order ?? i + 1);
                return (
                  <div
                    key={school.id}
                    className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-ink/20 px-2 py-6 last:border-0"
                  >
                    <span className="min-w-[72px] font-mono text-[13px] text-copper-deep">No. {p.catalogue}</span>
                    <span className="flex-[1_1_280px] font-display text-[28px] leading-tight text-ink">{school.name}</span>
                    <span className="flex-[2_1_320px] font-mono text-[14px] leading-[1.6] text-sepia-deep">
                      {p.catalogueLine || school.description}
                    </span>
                    <a
                      href={`#${school.slug}`}
                      className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-copper-deep no-underline hover:text-ink"
                    >
                      READ ↓
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Each school ─────────────────────────────────────────────── */}
      <div className="mx-auto flex max-w-campus flex-col gap-20 px-6 py-24 sm:px-8">
        {schools.map((school, i) => {
          const p = schoolPresentation(school.slug, school.order ?? i + 1);
          const wu = school.courses.reduce((n, c) => n + c.wuValue, 0);
          return (
            <section key={school.id} id={school.slug} aria-labelledby={`${school.slug}-name`} className="scroll-mt-28">
              <div className="flex flex-wrap items-end justify-between gap-6 border-b border-gold/25 pb-8">
                <div className="flex items-center gap-6">
                  <span className="flex h-20 w-20 flex-none items-center justify-center rounded-full border border-gold/40">
                    <SchoolSigil sigil={p.sigil} size={40} color="#D9B565" />
                  </span>
                  <div>
                    <Eyebrow>
                      Hall {p.numeral} · No. {p.catalogue}
                    </Eyebrow>
                    <h2
                      id={`${school.slug}-name`}
                      className="m-0 mt-2 font-display text-[clamp(32px,3.6vw,48px)] font-normal leading-[1.05] text-parchment"
                    >
                      {school.name}
                    </h2>
                  </div>
                </div>
                <ButtonLink href={`/schools/${school.slug}`} variant="outline" size="sm" arrow>
                  Enter the hall
                </ButtonLink>
              </div>

              <p className="m-0 mt-8 max-w-3xl text-[17px] leading-[1.7] text-parchment/80">{school.description}</p>

              <div className="mt-10 grid gap-px border border-gold/20 bg-gold/20 lg:grid-cols-[1.6fr_1fr_1fr]">
                <div className="bg-night-raised p-7">
                  <p className="m-0 mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Courses</p>
                  <ol className="m-0 flex list-none flex-col p-0">
                    {school.courses.map((course, ci) => (
                      <li key={course.id} className="flex items-baseline gap-4 border-b border-dashed border-parchment/10 py-2.5 last:border-0">
                        <span className="min-w-7 font-mono text-[12px] text-gold/80">{pad2(ci + 1)}</span>
                        <span className="font-display text-[18px] leading-snug text-parchment">{course.title}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="bg-night-raised p-7">
                  <p className="m-0 mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Departments</p>
                  <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                    {school.departments.map((dept) => (
                      <li key={dept.id} className="text-[15px] leading-snug text-parchment/80">
                        {dept.name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-between gap-6 bg-night-raised p-7">
                  <div>
                    <p className="m-0 mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
                      Certificate &amp; WU
                    </p>
                    <p className="m-0 text-[15px] leading-[1.7] text-parchment/80">
                      {school.courses.length} courses · {wu} Wellness Units available. Counts toward the school
                      certificate and the Natural Wellness Practitioner credential.
                    </p>
                  </div>
                  <TextLink href={`/schools/${school.slug}`}>Read the course of study</TextLink>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="border-t border-gold/20 bg-ink">
        <div className="mx-auto flex max-w-campus flex-wrap items-center justify-between gap-6 px-6 py-14 sm:px-8">
          <p className="m-0 max-w-2xl font-display text-[24px] leading-snug text-parchment">
            Not sure where to begin? <em className="italic text-gold">Begin with the one that keeps calling.</em>
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/admissions">Apply for Admission</ButtonLink>
            <Link
              href="/programs"
              className="inline-flex min-h-12 items-center border border-parchment/40 px-6 text-[15px] text-parchment no-underline hover:border-parchment/70 hover:text-parchment"
            >
              Programs &amp; certificates
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
