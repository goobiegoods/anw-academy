import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import AcademySeal from "@/components/ui/academy-seal";
import ProgressBar from "@/components/shared/ProgressBar";
import StudyHeader from "@/components/study/StudyHeader";
import { TextLink, toRoman } from "@/components/anw";

export const dynamic = "force-dynamic";


export default async function CertificationsPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="text-center py-24">
        <h1 className="font-display text-2xl font-medium text-parchment">
          Certifications
        </h1>
        <p className="text-parchment/75 mt-2 text-sm">
          <Link href="/login" className="text-gold font-medium">
            Sign in
          </Link>{" "}
          to view your certifications.
        </p>
      </div>
    );
  }

  // Credentials are issued only by an explicit registrar action.

  const [profile, certifications, studentCerts, approvedCaseStudies] =
    await Promise.all([
      prisma.studentProfile.findUnique({ where: { userId: user.id } }),
      prisma.certification.findMany({
        orderBy: [{ level: "asc" }, { title: "asc" }],
      }),
      prisma.studentCertification.findMany({ where: { userId: user.id } }),
      prisma.caseStudy.count({
        where: { userId: user.id, status: "approved" },
      }),
    ]);

  const totalWU = profile?.totalWU ?? 0;
  const byCertId = new Map(studentCerts.map((sc) => [sc.certificationId, sc]));

  const awarded = certifications.filter((c) => byCertId.get(c.id)?.status === "awarded");

  return (
    <div className="flex flex-col gap-10">
      <StudyHeader
        eyebrow="Records · Diplomas & the Public Ledger"
        title="Your diplomas,"
        accent="on the record."
        lede="Each diploma is conferred by the registrar and entered in the Academy's public register under its own number."
      >
        <span className="font-mono text-[12px] tracking-[0.16em] text-gold">
          {awarded.length} CONFERRED · {totalWU.toLocaleString()} WU
        </span>
      </StudyHeader>

      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((cert) => {
          const sc = byCertId.get(cert.id);
          const isAwarded = sc?.status === "awarded";
          const progress = Math.min(100, Math.round((totalWU / cert.requiredWU) * 100));

          if (isAwarded) {
            return (
              <article key={cert.id} className="anw-paper relative flex flex-col items-center border border-parchment-fold p-3 text-center shadow-letter">
                <div className="flex w-full flex-1 flex-col items-center gap-2 border-2 border-ink px-6 py-8 outline outline-1 outline-offset-4 outline-ink">
                  <p className="m-0 font-mono text-[11px] tracking-[0.26em] text-sepia">DIPLOMA · LEVEL {toRoman(cert.level)}</p>
                  <h2 className="m-0 font-display text-[26px] font-medium leading-snug text-ink">{cert.title}</h2>
                  <AcademySeal size="md" variant="foil" className="my-2" decorative />
                  <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-sepia">
                    {sc?.awardedAt ? `CONFERRED ${formatDate(sc.awardedAt).toUpperCase()}` : "CONFERRED"}
                    {sc?.certificateNumber ? ` · No. ${sc.certificateNumber}` : ""}
                  </p>
                  <Link
                    href={`/dashboard/certifications/${sc?.id}/diploma`}
                    className="mt-4 inline-flex min-h-11 items-center bg-ink px-6 font-mono text-[12px] uppercase tracking-[0.16em] text-parchment no-underline hover:bg-ink-lift hover:text-parchment"
                  >
                    View the diploma
                  </Link>
                </div>
              </article>
            );
          }

          return (
            <article key={cert.id} className="flex flex-col border border-gold/20 bg-night-raised">
              <div className="flex-1 p-7">
                <p className="m-0 mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                  Level {toRoman(cert.level)} · {sc ? "In progress" : "Open to you"}
                </p>
                <h2 className="m-0 mb-2 font-display text-[24px] font-normal leading-snug text-parchment">{cert.title}</h2>
                <p className="m-0 mb-6 text-[14px] leading-[1.65] text-parchment/75">{cert.description}</p>
                <ProgressBar value={progress} />
                <div className="mt-2 flex items-center justify-between font-mono text-[11.5px] text-parchment/65">
                  <span>
                    {totalWU.toLocaleString()} of {cert.requiredWU.toLocaleString()} WU
                  </span>
                  <span>{progress}%</span>
                </div>
                {(cert.requiredCourses.length > 0 || cert.requiredCaseStudies > 0 || cert.requiredCapstone) && (
                  <p className="m-0 mt-3 text-[13px] text-parchment/65">
                    Also requires:{" "}
                    {[
                      cert.requiredCourses.length > 0
                        ? `${cert.requiredCourses.length} required course${cert.requiredCourses.length === 1 ? "" : "s"}`
                        : null,
                      cert.requiredCaseStudies > 0
                        ? `${approvedCaseStudies}/${cert.requiredCaseStudies} approved case studies`
                        : null,
                      cert.requiredCapstone ? "an approved capstone" : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-center gap-4 border-t border-gold/15 px-6 py-3.5 font-mono text-[11.5px] text-parchment/60">
                <span>{cert.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{cert.requiredWU.toLocaleString()} WU required</span>
              </div>
            </article>
          );
        })}
      </div>

      <section className="flex flex-wrap items-center justify-between gap-5 border border-gold/20 p-7">
        <div className="max-w-xl">
          <h2 className="m-0 font-display text-[22px] font-normal text-parchment">The Public Ledger</h2>
          <p className="m-0 mt-1.5 text-[14px] leading-[1.65] text-parchment/70">
            Diplomas are awarded on completing the required coursework and Wellness Unit milestones. Every diploma can be
            looked up by its certificate number.
          </p>
        </div>
        <TextLink href="/verify">Open the Ledger</TextLink>
      </section>
    </div>
  );
}
