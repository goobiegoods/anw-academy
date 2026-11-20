import { CERTIFICATIONS } from "@/prisma/curriculum/certifications";
import { prisma } from "@/lib/prisma";
import AcademySeal from "@/components/ui/academy-seal";
import { ButtonLink, PageHero, RuledGrid, toRoman } from "@/components/anw";

export const dynamic = "force-dynamic";

const LEVEL_LABELS: Record<number, string> = {
  1: "Foundation",
  2: "Intermediate",
  3: "Practitioner",
  4: "Advanced",
  5: "Senior",
};

export default async function ProgramsPage() {
  const certifications = process.env.DATABASE_URL
    ? await prisma.certification.findMany({
        orderBy: [{ level: "asc" }, { requiredWU: "asc" }],
      })
    : CERTIFICATIONS.map((c, i) => ({ ...c, id: `program-${i}` }));

  return (
    <div className="w-full">
      <PageHero
        eyebrow="Programs · Certificates & Diplomas"
        title={`${certifications.length === 8 ? "Eight" : certifications.length} credentials.`}
        accent="One ascending path."
        lede={
          <p className="m-0">
            From the first foundation certificate to the Senior Natural Wellness Practitioner designation, every
            credential is earned through Wellness Units, mentor-reviewed case work and demonstrated practice. Never
            purchased, never rushed.
          </p>
        }
        aside={<AcademySeal size="xl" variant="gold" className="h-auto w-full max-w-[260px] opacity-90" decorative />}
      />

      <section className="mx-auto max-w-campus px-6 py-24 sm:px-8">
        <RuledGrid cols={2}>
          {certifications.map((cert) => (
            <article key={cert.id} className="flex flex-col bg-night-raised">
              <div className="flex flex-col gap-4 border-b border-gold/15 px-8 pb-7 pt-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                    Level {toRoman(cert.level)} · {LEVEL_LABELS[cert.level] ?? "Mastery"}
                  </span>
                  <span className="font-display text-[22px] text-gold">{cert.requiredWU} WU</span>
                </div>
                <h2 className="m-0 font-display text-[28px] font-normal leading-[1.15] text-parchment">{cert.title}</h2>
                <p className="m-0 text-[15px] leading-[1.7] text-parchment/75">{cert.description}</p>
              </div>
              <div className="flex-1 px-8 py-7">
                <p className="m-0 mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Requirements</p>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[14.5px] leading-[1.55] text-parchment/85">
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="text-gold">✦</span>
                    <span>
                      <span className="text-gold">{cert.requiredWU} Wellness Units</span> earned through lessons, exams
                      and case work
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="text-gold">✦</span>
                    Estimated duration: {cert.duration}, at your own pace
                  </li>
                  {cert.requiredCaseStudies > 0 && (
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="text-gold">✦</span>
                      {cert.requiredCaseStudies} mentor-approved case {cert.requiredCaseStudies === 1 ? "study" : "studies"}
                    </li>
                  )}
                  {cert.requiredCapstone && (
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="text-gold">✦</span>
                      A recorded teaching capstone, reviewed by faculty
                    </li>
                  )}
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="text-gold">✦</span>
                    Coursework across the relevant school{cert.level >= 3 ? "s; study in more than one school is required" : ""}
                  </li>
                </ul>
              </div>
              <div className="px-8 pb-8">
                <ButtonLink href="/admissions" variant="outline" size="sm" className="w-full">
                  Apply for this program
                </ButtonLink>
              </div>
            </article>
          ))}
        </RuledGrid>

        <p className="mx-auto mt-16 max-w-2xl text-center text-[13px] leading-[1.75] text-parchment/60">
          ANW certifications recognize completion of educational programs in natural wellness. They are educational
          credentials, not medical licenses. Graduates practice as wellness educators within the scope defined by their
          local regulations.
        </p>
      </section>
    </div>
  );
}
