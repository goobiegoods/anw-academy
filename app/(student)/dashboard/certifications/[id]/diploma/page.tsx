import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import AcademySeal from "@/components/ui/academy-seal";
import DiplomaQR from "@/components/dashboard/DiplomaQR";
import DocumentActions from "@/components/dashboard/DocumentActions";
import PortableDiploma from "@/components/dashboard/PortableDiploma";
import { isOn } from "@/lib/flags";

export const dynamic = "force-dynamic";

const GOLD = "#9C7C36";

/** Botanical corner ornament for the diploma border. */
function CornerOrnament({ flip }: { flip?: "x" | "y" | "xy" }) {
  const transform =
    flip === "x"
      ? "scale(-1,1)"
      : flip === "y"
        ? "scale(1,-1)"
        : flip === "xy"
          ? "scale(-1,-1)"
          : undefined;
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      style={{ transform }}
    >
      <g stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" fill="none">
        <path d="M 4,52 C 4,28 12,12 40,6" />
        <path d="M 12,40 C 8,34 8,28 12,22 C 17,27 17,35 12,40 Z" />
        <path d="M 22,26 C 18,21 18,15 22,10 C 27,14 27,22 22,26 Z" />
        <path d="M 34,16 C 32,11 33,6 38,3 C 41,8 39,13 34,16 Z" />
        <circle cx="46" cy="5" r="1.6" fill={GOLD} stroke="none" />
      </g>
    </svg>
  );
}

export default async function DiplomaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) notFound();

  const studentCert = await prisma.studentCertification.findUnique({
    where: { id },
    include: {
      certification: true,
      user: { select: { id: true, name: true, studentId: true } },
    },
  });

  // Only the owner may view, and only once awarded
  if (
    !studentCert ||
    studentCert.userId !== user.id ||
    studentCert.status !== "awarded" ||
    studentCert.revokedAt
  ) {
    notFound();
  }

  const certificateNumber = studentCert.certificateNumber;
  if (!certificateNumber || !studentCert.awardedAt) notFound();

  const awardedDate = (studentCert.awardedAt ?? new Date()).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  const verifyPath = `/verify/${certificateNumber ?? ""}`;
  const portable = await isOn("credentials.portable", user);

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_60%_70%_at_38%_45%,#1F3427,#122018_70%)] print:bg-none">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-start gap-10 px-5 py-10 sm:px-8 lg:py-12 print:block print:p-0">
        {/* ── The diploma ──────────────────────────────────────────── */}
        <div className="flex min-w-0 flex-[999_1_620px] flex-col gap-4">
          <Link
            href="/dashboard/certifications"
            className="inline-flex min-h-11 items-center self-start font-mono text-[12px] tracking-[0.16em] text-gold no-underline hover:text-gold-light print:hidden"
          >
            ← MY DIPLOMAS
          </Link>
          <figure className="print-document anw-paper relative m-0 border border-parchment-fold p-[clamp(20px,4vw,56px)] shadow-[0_40px_100px_rgba(0,0,0,0.45)]">
            <div className="relative flex flex-col items-center gap-3.5 border-2 border-ink px-[clamp(18px,4vw,48px)] py-[clamp(28px,4vw,52px)] text-center outline outline-1 outline-offset-[6px] outline-ink">
              <div className="absolute left-2 top-2"><CornerOrnament /></div>
              <div className="absolute right-2 top-2"><CornerOrnament flip="x" /></div>
              <div className="absolute bottom-2 left-2"><CornerOrnament flip="y" /></div>
              <div className="absolute bottom-2 right-2"><CornerOrnament flip="xy" /></div>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05]" aria-hidden="true">
                <AcademySeal size="xl" variant="paper" className="h-[420px] w-[420px]" decorative />
              </div>

              <p className="relative m-0 font-mono text-[12px] tracking-[0.3em] text-sepia">ACADEMY OF NATURAL WELLNESS</p>
              <p className="relative m-0 font-display text-[15px] italic text-sepia">Natura sanat, sapientia docet</p>
              <p className="relative m-0 mt-5 font-mono text-[12px] tracking-[0.3em] text-sepia">BE IT KNOWN THAT</p>
              <p className="relative m-0 font-script text-[clamp(48px,6vw,76px)] leading-none text-ink">{user.name}</p>
              <p className="relative m-0 max-w-[560px] font-display text-[20px] italic leading-[1.5] text-ink">
                has successfully completed all requirements for the
              </p>
              <p className="relative m-0 mt-1.5 font-display text-[clamp(28px,3.2vw,42px)] font-medium leading-tight tracking-[0.01em] text-ink">
                {studentCert.certification.title}
              </p>
              <p className="relative m-0 font-display text-[17px] italic text-sepia">
                and is hereby awarded the designation of {studentCert.certification.title}
              </p>

              <div className="relative mt-7 flex w-full flex-wrap items-end justify-between gap-6">
                <div className="flex-[1_1_160px] text-center">
                  <p className="m-0 font-script text-[30px] leading-none text-ink">Orel Fitch</p>
                  <p className="m-0 mt-1.5 border-t border-ink pt-1.5 font-mono text-[10.5px] tracking-[0.16em] text-ink">
                    FOUNDER &amp; ACADEMIC DIRECTOR
                  </p>
                </div>
                <svg width="130" height="150" viewBox="0 0 130 150" role="img" aria-label="Gold foil seal with copper ribbons" className="flex-none">
                  <path d="M48 90L34 148L52 134L62 150L66 96Z" fill="#A8582E" />
                  <path d="M82 90L96 148L78 134L68 150L64 96Z" fill="#8E4824" />
                  <circle cx="65" cy="62" r="56" fill="#D9B565" />
                  <circle cx="65" cy="62" r="48" fill="none" stroke="#9C7C36" strokeWidth="1.5" />
                  <circle cx="65" cy="62" r="30" fill="none" stroke="#9C7C36" strokeWidth="1" />
                  <g fill="none" stroke="#7A5E22" strokeWidth="2" strokeLinecap="round">
                    <path d="M65 84V44" />
                    <path d="M65 72c-9-2-14-8-14-16 9 2 14 8 14 16zM65 60c8-2 12-7 12-14-8 2-12 7-12 14z" />
                  </g>
                </svg>
                <div className="flex-[1_1_160px] text-center">
                  <p className="m-0 h-[30px]" />
                  <p className="m-0 mt-1.5 border-t border-ink pt-1.5 font-mono text-[10.5px] tracking-[0.16em] text-ink">REGISTRAR</p>
                </div>
              </div>
              <p className="relative m-0 mt-5 font-mono text-[11px] tracking-[0.16em] text-sepia">
                CONFERRED {awardedDate.toUpperCase()} · CERTIFICATE No. {certificateNumber ?? "PENDING"} · EST. MMXXVI
              </p>
              <div className="relative mt-2 flex flex-col items-center">
                <DiplomaQR verifyPath={verifyPath} size={72} />
                <p className="m-0 mt-1 max-w-[160px] text-center font-mono text-[8px] leading-tight text-sepia">
                  Verify authenticity at anw-academy.vercel.app/verify
                </p>
              </div>
            </div>
          </figure>
        </div>

        {/* ── Ledger entry ─────────────────────────────────────────── */}
        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-6 lg:pt-14 print:hidden">
          <section aria-label="Ledger entry" className="flex flex-col gap-4 border border-gold/45 bg-night p-6">
            <div className="flex items-center justify-between">
              <p className="m-0 font-mono text-[11px] tracking-[0.22em] text-gold">PUBLIC LEDGER · ENTRY</p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-moss-lit">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M5 12l5 5 9-10" />
                </svg>
                CONFERRED
              </span>
            </div>
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 font-mono text-[13px] text-parchment">
              <dt className="text-parchment/65">Holder</dt>
              <dd className="m-0">{user.name}</dd>
              <dt className="text-parchment/65">Award</dt>
              <dd className="m-0">{studentCert.certification.title}</dd>
              <dt className="text-parchment/65">Recorded</dt>
              <dd className="m-0">{awardedDate}</dd>
              <dt className="text-parchment/65">Certificate</dt>
              <dd className="m-0 break-all">{certificateNumber}</dd>
              {studentCert.user.studentId && (
                <>
                  <dt className="text-parchment/65">Student No.</dt>
                  <dd className="m-0">{studentCert.user.studentId}</dd>
                </>
              )}
            </dl>
            <DocumentActions printLabel="Print the diploma" shareUrl={verifyPath} shareLabel="Share verify link" />
            {portable ? <PortableDiploma id={studentCert.id} /> : null}
          </section>
          <section className="flex flex-col gap-3 border-t border-gold/25 pt-5">
            <p className="m-0 font-mono text-[11px] tracking-[0.22em] text-gold">ON THE RECORD</p>
            <p className="m-0 font-display text-[21px] leading-[1.4] text-parchment">
              Anyone you show this diploma to can look it up by its certificate number.
            </p>
            <Link href={verifyPath} className="inline-flex min-h-11 items-center font-mono text-[12px] tracking-[0.14em] text-gold no-underline hover:text-gold-light">
              SEE THE PUBLIC ENTRY →
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
