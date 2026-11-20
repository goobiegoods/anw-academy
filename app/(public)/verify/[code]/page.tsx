import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import AcademySeal from "@/components/ui/academy-seal";

export const dynamic = "force-dynamic";


export const metadata = {
  title: "Certificate Verification — Academy of Natural Wellness",
};

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-4 border-b border-dashed border-parchment-rule py-3 last:border-0 sm:grid-cols-[160px_1fr]">
      <dt className="font-mono text-[12px] uppercase tracking-[0.14em] text-sepia">{label}</dt>
      <dd className={`m-0 break-words text-ink ${mono ? "font-mono text-[14px]" : "font-display text-[19px] leading-snug"}`}>
        {value}
      </dd>
    </div>
  );
}

function LedgerShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full">
      <section className="anw-starfield border-b border-gold/20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 pb-14 pt-16 text-center">
          <AcademySeal size="md" variant="gold" />
          <p className="m-0 font-mono text-[12px] uppercase tracking-[0.28em] text-gold">The Public Ledger · Entry</p>
          <h1 className="m-0 font-display text-[clamp(36px,4.4vw,56px)] font-normal leading-[1.05] text-parchment">
            Certificate verification
          </h1>
        </div>
      </section>
      <section className="anw-desk">
        <div className="mx-auto max-w-campus px-5 py-16 sm:px-8">{children}</div>
      </section>
    </div>
  );
}

export default async function VerifyPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  if (!process.env.DATABASE_URL)
    return (
      <LedgerShell>
        <div className="anw-paper mx-auto max-w-2xl border border-parchment-fold p-10 text-center shadow-letter">
          <p className="m-0 font-mono text-[14px] leading-[1.8] text-sepia-deep">
            The registrar connection is unavailable on this preview. No certificate validity determination has been
            made.
          </p>
        </div>
      </LedgerShell>
    );
  const decoded = code;

  // 1. Try as a certificate number
  const cert = await prisma.studentCertification.findUnique({
    where: { certificateNumber: decoded },
    include: {
      certification: { select: { title: true } },
      user: { select: { name: true, studentId: true } },
    },
  });

  // 2. Fall back to a student ID (graduate verification)
  const student = cert
    ? null
    : await prisma.user.findUnique({
        where: { studentId: decoded },
        select: {
          name: true,
          studentId: true,
          certifications: {
            where: { status: "awarded" },
            include: { certification: { select: { title: true } } },
            orderBy: { awardedAt: "asc" },
          },
        },
      });

  const found =
    (cert && cert.status === "awarded") ||
    (student && student.certifications.length > 0);

  return (
    <LedgerShell>
      {found ? (
        <article
          aria-label="Ledger entry"
          className="anw-paper relative mx-auto max-w-3xl border border-parchment-fold p-[clamp(24px,4vw,52px)] shadow-letter"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-double border-ink pb-4">
            <p className="m-0 font-mono text-[12px] uppercase tracking-[0.2em] text-sepia">Register of Graduates</p>
            <span className="inline-flex items-center gap-2 border-2 border-moss-deep px-3 py-1 font-mono text-[12px] uppercase tracking-[0.16em] text-moss-deep">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M5 12l5 5 9-10" />
              </svg>
              Verified
            </span>
          </div>
          <dl className="m-0 mt-4">
            {cert ? (
              <>
                <Row label="Holder" value={cert.user.name} />
                <Row label="Award" value={cert.certification.title} />
                <Row label="Conferred" value={cert.awardedAt ? formatDate(cert.awardedAt) : "—"} />
                <Row label="Certificate" value={cert.certificateNumber ?? decoded} mono />
              </>
            ) : student ? (
              <>
                <Row label="Holder" value={student.name} />
                <Row label="Student No." value={student.studentId ?? decoded} mono />
                {student.certifications.map((sc) => (
                  <Row
                    key={sc.id}
                    label="Award"
                    value={`${sc.certification.title}${sc.awardedAt ? ` (${formatDate(sc.awardedAt)})` : ""}`}
                  />
                ))}
              </>
            ) : null}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-dashed border-parchment-rule pt-7">
            <AcademySeal size="md" variant="foil" decorative />
            <div className="min-w-0 flex-1">
              <p className="m-0 font-display text-[19px] italic text-ink">Natura sanat, sapientia docet.</p>
              <p className="m-0 mt-2 font-mono text-[13px] leading-[1.7] text-sepia-deep">
                This certification has been verified as authentic by the Academy of Natural Wellness.
              </p>
            </div>
          </div>
        </article>
      ) : (
        <article className="anw-paper mx-auto max-w-2xl border border-parchment-fold p-[clamp(24px,4vw,48px)] text-center shadow-letter">
          <span className="inline-block border-2 border-sepia px-4 py-1.5 font-mono text-[13px] uppercase tracking-[0.18em] text-sepia">
            No entry found
          </span>
          <p className="m-0 mt-6 font-display text-[22px] leading-snug text-ink">
            This certificate number does not match our records.
          </p>
          <p className="m-0 mt-4 font-mono text-[13px] leading-[1.7] text-sepia-deep">
            If you believe this is an error, contact{" "}
            <a href="mailto:registrar@anw-academy.vercel.app" className="text-copper-deep underline">
              registrar@anw-academy.vercel.app
            </a>
          </p>
          <Link
            href="/verify"
            className="mt-8 inline-flex min-h-11 items-center border border-ink px-5 font-mono text-[12px] uppercase tracking-[0.14em] text-ink no-underline hover:bg-ink/5"
          >
            Look up another
          </Link>
        </article>
      )}
    </LedgerShell>
  );
}
