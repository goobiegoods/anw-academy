import { catalogSchools, catalogLessonCount } from "@/lib/catalog";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getInitials } from "@/lib/utils";
import AcademySeal, { OrbitSeal } from "@/components/ui/academy-seal";
import CampusScene from "@/components/scenes/CampusScene";
import {
  ButtonLink,
  Eyebrow,
  LedgerTable,
  LetterPaper,
  MarginNote,
  Motes,
  Plate,
  RuledGrid,
  SchoolSigil,
  SectionHeader,
  Stamp,
  TextLink,
  TickerBand,
  schoolPresentation,
  toRoman,
} from "@/components/anw";

export const dynamic = "force-dynamic";

const METHOD = [
  {
    name: "The Lecture",
    body: "Every subject is taught in full. Take your time with it, and listen twice if you need to. Nothing here is rushed.",
  },
  {
    name: "The Mentor",
    body: "Someone who has practiced for years reads your work and writes back. That is how this knowledge has always been passed on.",
  },
  {
    name: "The Examination",
    body: "When you are ready, you sit the examination. Pass it, and your diploma is entered in the Academy's permanent public record.",
  },
];

const HOW_IT_ARRIVES = [
  { title: "You apply", body: "Tell us who you are and why you've come. Every application is read by a person." },
  { title: "Your lesson arrives", body: "Each lesson comes as a lesson letter with its readings, and the lecture in full." },
  { title: "You write back", body: "Coursework asks for case notes, preparations and questions, in your own words." },
  { title: "Your mentor replies", body: "Your work comes back with notes in the margin, not a score from a machine." },
  { title: "The examination", body: "When the course is complete, you sit a proper examination for your school." },
  { title: "Entered in the register", body: "Your diploma is recorded under its own number, for anyone to look up." },
];

type RegisterRow = { entry: string; graduate: string; school: string; seal: string; muted?: boolean };

const SPECIMEN_REGISTER: RegisterRow[] = [
  { entry: "[No.]", graduate: "[Graduate Name]", school: "Homeopathic Studies", seal: "[Certificate No.]" },
  { entry: "[No.]", graduate: "[Graduate Name]", school: "Herbal Medicine", seal: "[Certificate No.]" },
  { entry: "[No.]", graduate: "your name here", school: "—", seal: "—", muted: true },
];

export default async function HomePage() {
  const [schools, facultyPreview, lessonCount, certCount] = await Promise.all([
    // No backend configured: use the versioned curriculum, never fictional faculty.
    process.env.DATABASE_URL
      ? prisma.school.findMany({
          orderBy: { order: "asc" },
          include: { _count: { select: { courses: true } } },
        })
      : Promise.resolve(catalogSchools),
    process.env.DATABASE_URL
      ? prisma.faculty.findMany({
          where: { isActive: true },
          orderBy: [{ isFounding: "desc" }, { joinedAt: "asc" }],
          take: 3,
        })
      : Promise.resolve([]),
    process.env.DATABASE_URL
      ? prisma.lesson.count()
      : Promise.resolve(catalogLessonCount),
    process.env.DATABASE_URL
      ? prisma.certification.count()
      : Promise.resolve(8),
  ]);

  const courseCount = schools.reduce((n, s) => n + s._count.courses, 0);
  const homeopathy = catalogSchools.find((s) => s.slug === "homeopathic-studies");
  const homeopathyHref = `/schools/${homeopathy?.slug ?? "homeopathic-studies"}`;

  return (
    <div className="w-full">
      {/* ── HERO ───────────────────────────────────────────────────── */}
      <section id="top" className="anw-starfield relative overflow-hidden">
        <Motes />
        <div className="relative mx-auto flex max-w-campus flex-wrap items-center gap-14 px-6 pb-24 pt-20 sm:px-8 md:pb-28 md:pt-24">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
            <Eyebrow>A school of traditional medicine</Eyebrow>
            <h1 className="m-0 font-display text-[clamp(48px,6.4vw,92px)] font-normal leading-[0.98] tracking-[-0.01em] text-parchment">
              Learn to see <em className="italic text-gold">the whole person.</em>
            </h1>
            <p className="m-0 max-w-[560px] text-[19px] leading-[1.6] text-parchment/80">
              Homeopathy, herbal medicine and the healing traditions, taught the way they always have been:
              patiently, in full, by people who have practiced for years.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <ButtonLink href="/admissions" size="lg" arrow>
                Begin with Lesson One
              </ButtonLink>
              <ButtonLink href="#method" variant="ghost" size="lg">
                Read the Prospectus
              </ButtonLink>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] justify-center">
            <OrbitSeal className="max-w-[500px]" />
          </div>
        </div>
        <TickerBand items={["Six schools", "Lectures in full", "A mentor who reads your work", "Diplomas on public record"]} />
      </section>

      {/* ── THE SIX SCHOOLS ────────────────────────────────────────── */}
      <section id="schools" className="mx-auto max-w-campus px-6 pb-24 pt-28 sm:px-8 md:pt-32">
        <SectionHeader
          eyebrow="The Six Schools"
          title="Begin with one."
          accent="The others will call to you."
          aside={
            <>
              Most students come for one tradition. Many find the others belong to the same understanding.
              <span className="mt-3 block font-mono text-[12px] tracking-[0.14em] text-parchment/60">
                {schools.length || 6} SCHOOLS · {courseCount || 48} COURSES · {lessonCount} LESSONS · {certCount || 8}{" "}
                CERTIFICATIONS
              </span>
            </>
          }
          className="mb-14"
        />
        <RuledGrid>
          {schools.map((school, i) => {
            const p = schoolPresentation(school.slug, school.order ?? i + 1);
            const featured = p.sigil === "homeopathy";
            return (
              <article
                key={school.id}
                className={
                  featured
                    ? "relative flex min-h-[280px] flex-col gap-[18px] bg-[radial-gradient(ellipse_70%_80%_at_80%_0%,rgba(217,181,101,0.13),transparent_70%)] bg-night-raised px-8 pb-10 pt-9"
                    : "flex min-h-[260px] flex-col gap-[18px] bg-night-raised px-8 pb-10 pt-9"
                }
              >
                <div className="flex items-center justify-between">
                  <SchoolSigil sigil={p.sigil} color="#D9B565" />
                  <span className="anw-fade font-display text-[30px] text-gold" style={{ animationDelay: `${i * 1.5}s` }}>
                    {p.numeral || toRoman(i + 1)}
                  </span>
                </div>
                {featured && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">At the heart of the Academy</span>
                )}
                <h3 className="m-0 font-display text-[28px] font-medium leading-[1.15] text-parchment">{school.name}</h3>
                <p className="m-0 text-[15px] leading-[1.6] text-parchment/75">
                  {p.line || `${school.description.split(". ")[0].replace(/\.$/, "")}.`}
                </p>
                <TextLink href={`/schools/${school.slug}`} className="mt-auto self-start">
                  Enter the hall
                </TextLink>
              </article>
            );
          })}
        </RuledGrid>
      </section>

      {/* ── HOMEOPATHY, AT THE HEART ───────────────────────────────── */}
      <section aria-labelledby="homeopathy-heading" className="anw-desk border-y border-parchment-rule">
        <div className="mx-auto flex max-w-campus flex-wrap items-start gap-14 px-6 py-24 sm:px-8 md:py-28">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
            <Eyebrow tone="copper">Hall III · Homeopathic Studies</Eyebrow>
            <h2 id="homeopathy-heading" className="m-0 font-display text-[clamp(34px,4vw,54px)] font-normal leading-[1.05] text-ink">
              Homeopathy, taught <em className="italic text-copper-deep">one person at a time.</em>
            </h2>
            <p className="m-0 font-mono text-[15px] leading-[1.85] text-sepia-deep">
              Homeopathy asks a great deal of the person practicing it. You learn to listen without hurrying,
              to notice what belongs to this one person and no one else, and to wait until the picture is whole.
            </p>
            <p className="m-0 font-mono text-[15px] leading-[1.85] text-sepia-deep">
              So we teach it slowly. The school begins with the history and the Organon, then the materia
              medica and the repertory, and spends a long time on the art of taking a case.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href={homeopathyHref} variant="ink" size="lg">
                Read the course of study
              </ButtonLink>
            </div>
          </div>
          <LetterPaper
            className="min-w-0 flex-[1.2_1_480px]"
            tilt
            header={["Course of Study", "No. 301", "Homeopathic Studies"]}
            margin={
              <>
                <MarginNote>Take the case slowly. The remedy will wait for you.</MarginNote>
                <MarginNote>Read the Organon twice. The second time it speaks.</MarginNote>
              </>
            }
          >
            <ol className="m-0 mt-6 flex list-none flex-col p-0 font-mono text-[14px]">
              {(homeopathy?.courses ?? []).map((c, i) => (
                <li
                  key={c.id}
                  className="flex items-baseline gap-4 border-b border-dashed border-parchment-rule py-3 last:border-0"
                >
                  <span className="min-w-8 text-copper-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[19px] leading-snug text-ink">{c.title}</span>
                </li>
              ))}
            </ol>
          </LetterPaper>
        </div>
      </section>

      {/* ── THE CAMPUS ─────────────────────────────────────────────── */}
      <section id="campus" className="border-y border-gold/20 bg-ink">
        <div className="mx-auto flex max-w-campus flex-wrap items-center gap-16 px-6 py-24 sm:px-8 md:py-28">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-6">
            <Eyebrow>The Campus</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(36px,4vw,56px)] font-normal leading-[1.05] text-parchment">
              A place to study, <em className="italic text-gold">not just a page to scroll.</em>
            </h2>
            <p className="m-0 text-[17px] leading-[1.65] text-parchment/80">
              Six schools set around one quiet garden, with the Reading Room at its heart. Walk the gravel paths
              from your school to the library. Everything you complete stays with you.
            </p>
            <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-[15px] text-parchment/85">
              {[
                "A walled herb garden, a glasshouse, stone cottages and a pond",
                "A lamp is lit in your school's windows for each lesson you finish",
                "Runs in your browser. Nothing to install.",
              ].map((item, i) => (
                <li key={item} className="flex items-baseline gap-3.5">
                  <span className="font-mono text-[12px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 flex-[1.4_1_540px]">
            <div className="overflow-hidden border border-gold/30 shadow-plate">
              <CampusScene showLabels youAreHere />
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW WE TEACH ───────────────────────────────────────────── */}
      <section id="method" className="mx-auto max-w-campus px-6 py-28 sm:px-8 md:py-32">
        <SectionHeader
          eyebrow="How We Teach"
          title="Taught slowly,"
          accent="the way it was taught to us."
          align="stack"
          className="mb-16"
        />
        <div className="grid gap-12 md:grid-cols-3">
          {METHOD.map((m) => (
            <div key={m.name} className="flex flex-col gap-3.5 border-t border-gold pt-7">
              <span className="font-script text-[40px] leading-none text-gold">{m.name}</span>
              <p className="m-0 text-[16px] leading-[1.65] text-parchment/80">{m.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="m-0 font-display text-[28px] font-normal text-parchment">
              How the course <em className="italic text-gold">arrives.</em>
            </h3>
            <p className="m-0 max-w-[420px] font-mono text-[13px] leading-[1.7] text-parchment/70">
              The old correspondence method, delivered to your screen. You go at your own pace, but you never go
              alone.
            </p>
          </div>
          <ol className="m-0 grid list-none gap-px border border-gold/25 bg-gold/25 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_IT_ARRIVES.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-3 bg-ink px-7 py-8">
                <span className="font-mono text-[13px] tracking-[0.2em] text-gold">{toRoman(i + 1)}.</span>
                <span className="font-display text-[24px] leading-tight text-parchment">{step.title}</span>
                <span className="font-mono text-[13px] leading-[1.7] text-parchment/75">{step.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── A LETTER FROM THE FOUNDER (draft) ──────────────────────── */}
      <section id="letter" className="anw-desk border-y border-parchment-rule">
        <div className="mx-auto flex max-w-campus justify-center px-6 py-24 sm:px-8">
          <LetterPaper
            tilt
            className="w-full max-w-[760px]"
            stamp={
              <div className="flex flex-col items-end gap-3">
                <Stamp>From the founder</Stamp>
                <Stamp rotate={-6} tone="ink">
                  Draft
                </Stamp>
              </div>
            }
          >
            <p className="m-0 mb-7 font-mono text-[13px] tracking-[0.08em] text-sepia">[DATE]</p>
            <div className="anw-typed flex flex-col gap-5 text-[16px] text-ink">
              <p className="m-0">Dear Student,</p>
              <p className="m-0">
                There was a time when this knowledge was handed down slowly: a teacher, a stack of lessons, a letter
                in the mail, and the patience to learn one plant, one patient and one principle at a time.
              </p>
              <p className="m-0">
                Somewhere along the way that was traded for speed. This Academy is my attempt to bring the old way
                back. Every lecture is given in full, every letter is read, and every diploma is earned.
              </p>
              <p className="m-0">
                If that is the kind of education you have been looking for, the first lesson is waiting for you.
              </p>
            </div>
            <p className="m-0 mt-10 font-script text-[48px] leading-none text-ink">[Founder&rsquo;s signature]</p>
            <p className="m-0 mt-1.5 font-mono text-[12px] tracking-[0.14em] text-sepia">
              FOUNDER, ACADEMY OF NATURAL WELLNESS
            </p>
            <p className="m-0 mt-8 border-t border-dashed border-parchment-rule pt-4 font-mono text-[11px] tracking-[0.08em] text-copper-deep">
              DRAFT LETTER · [PLACEHOLDER: the founder&rsquo;s own words before publication]
            </p>
          </LetterPaper>
        </div>
      </section>

      {/* ── CREDENTIALS & THE REGISTER ─────────────────────────────── */}
      <section
        id="credentials"
        className="border-b border-gold/20 bg-[radial-gradient(ellipse_70%_80%_at_30%_50%,rgba(217,181,101,0.10),transparent_70%)] bg-night"
      >
        <div className="mx-auto flex max-w-campus flex-wrap items-center gap-16 px-6 pb-16 pt-28 sm:px-8">
          <div className="min-w-0 flex-[1_1_460px]">
            <div className="relative border border-gold bg-gradient-to-br from-ink-soft to-night-raised p-8 shadow-[0_40px_120px_rgba(0,0,0,0.55),inset_0_0_0_6px_#0F1B14,inset_0_0_0_7px_rgba(217,181,101,0.4)] sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="m-0 font-mono text-[11px] tracking-[0.24em] text-gold">DIPLOMA · ENTRY [No.]</p>
                  <p className="m-0 mt-[18px] font-script text-[clamp(36px,4vw,46px)] leading-none text-parchment">
                    [Graduate Name]
                  </p>
                  <p className="m-0 mt-3.5 font-display text-[22px] italic text-parchment/85">School of Homeopathic Studies</p>
                </div>
                <AcademySeal size="lg" variant="foil" className="h-24 w-24" decorative />
              </div>
              <div className="mt-8 grid gap-4 border-t border-gold/30 pt-5 font-mono text-[11px] tracking-[0.12em] text-parchment/75 sm:grid-cols-3">
                <div>
                  <span className="mb-1.5 block text-gold">CONFERRED</span>[DATE]
                </div>
                <div>
                  <span className="mb-1.5 block text-gold">RECORD</span>Public register
                </div>
                <div>
                  <span className="mb-1.5 block text-gold">VERIFY</span>/verify/[Certificate No.]
                </div>
              </div>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-6">
            <Eyebrow>Credentials</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(36px,4vw,56px)] font-normal leading-[1.05] text-parchment">
              Your diploma, <em className="italic text-gold">on the record.</em>
            </h2>
            <p className="m-0 text-[17px] leading-[1.65] text-parchment/80">
              When you pass, your diploma is entered in the Academy&rsquo;s public register under its own number. A
              client or a board can look it up at any time. Each lesson you finish adds a plate to your herbarium.
            </p>
            <div className="grid grid-cols-4 gap-3">
              <Plate index={0} />
              <Plate index={1} />
              <Plate index={2} />
              <Plate empty label="Next plate" />
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-campus flex-wrap items-start gap-14 px-6 pb-28 pt-12 sm:px-8">
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-5">
            <Eyebrow>The Public Ledger</Eyebrow>
            <h3 className="m-0 font-display text-[clamp(30px,3.2vw,44px)] font-normal leading-[1.05] text-parchment">
              Every graduate, <em className="italic text-gold">in one register.</em>
            </h3>
            <p className="m-0 font-mono text-[14px] leading-[1.75] text-parchment/75">
              Each diploma carries a certificate number. Anyone can enter it and see the name, the award and the date
              it was conferred.
            </p>
            <TextLink href="/verify">Look up a diploma</TextLink>
          </div>
          <div className="relative min-w-0 flex-[1.4_1_520px]">
            <div className="absolute -top-6 right-4 z-10">
              <Stamp rotate={-4}>Specimen</Stamp>
            </div>
            <LedgerTable<RegisterRow>
              caption="Register of Graduates · Volume I"
              rows={SPECIMEN_REGISTER}
              rowKey={(r, i) => `${r.graduate}-${i}`}
              columns={[
                { key: "entry", header: "Entry", accent: true, cell: (r) => r.entry },
                {
                  key: "graduate",
                  header: "Graduate",
                  script: true,
                  cell: (r) => <span className={r.muted ? "text-sepia" : undefined}>{r.graduate}</span>,
                },
                { key: "school", header: "School", cell: (r) => <span className={r.muted ? "text-sepia" : undefined}>{r.school}</span> },
                { key: "seal", header: "Certificate", cell: (r) => <span className={r.muted ? "text-sepia" : undefined}>{r.seal}</span> },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ── FACULTY (real appointments only) ───────────────────────── */}
      {facultyPreview.length > 0 && (
        <section className="mx-auto max-w-campus px-6 py-24 sm:px-8">
          <SectionHeader
            eyebrow="The Faculty"
            title="Taught by"
            accent="people who practice."
            aside={<TextLink href="/faculty">Meet the faculty</TextLink>}
            className="mb-12"
          />
          <div className="grid gap-px border border-gold/20 bg-gold/20 md:grid-cols-3">
            {facultyPreview.map((f) => (
              <Link
                key={f.id}
                href={`/faculty/${f.slug}`}
                className="flex flex-col items-start gap-4 bg-night-raised p-8 text-parchment no-underline transition-colors hover:bg-ink"
              >
                {f.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={f.photoUrl} alt="" className="h-20 w-20 rounded-full border-2 border-gold object-cover" />
                ) : (
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold bg-ink font-display text-[24px] text-gold">
                    {getInitials(f.name)}
                  </span>
                )}
                <span className="font-display text-[24px] leading-tight">{f.name}</span>
                <span className="font-display text-[16px] italic text-parchment/75">{f.title}</span>
                {f.specializations.length > 0 && (
                  <span className="font-mono text-[11px] tracking-[0.12em] text-parchment/60">
                    {f.specializations.slice(0, 3).join(" · ").toUpperCase()}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── ENROLMENT COUPON ───────────────────────────────────────── */}
      <section id="enrol" className="anw-desk">
        <div className="mx-auto max-w-campus px-6 py-24 sm:px-8">
          <form
            action="/admissions"
            method="get"
            aria-labelledby="coupon-heading"
            className="anw-paper relative flex flex-wrap gap-10 border-2 border-dashed border-ink p-[clamp(28px,4vw,48px)]"
          >
            <span
              aria-hidden="true"
              className="absolute -top-3.5 left-8 bg-parchment-vellum px-2.5 font-mono text-[12px] tracking-[0.2em] text-ink"
            >
              ✂ ─ ─ CLIP &amp; SEND ─ ─
            </span>
            <div className="min-w-0 flex-[1_1_320px]">
              <h2 id="coupon-heading" className="m-0 font-display text-[44px] font-normal leading-none text-ink">
                Send me Lesson One.
              </h2>
              <p className="m-0 mt-3.5 font-mono text-[14px] leading-[1.7] text-sepia-deep">
                Choose the school that calls to you and we&rsquo;ll open your application. Tuition: [PLACEHOLDER: tuition].
              </p>
            </div>
            <div className="grid min-w-0 flex-[1.3_1_420px] gap-5 font-mono sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="coupon-school" className="text-[12px] tracking-[0.14em] text-ink">
                  SCHOOL OF INTEREST
                </label>
                <select
                  id="coupon-school"
                  name="school"
                  defaultValue="homeopathic-studies"
                  className="min-h-11 border-0 border-b border-ink bg-transparent text-[15px] text-ink"
                >
                  {schools.map((s, i) => {
                    const p = schoolPresentation(s.slug, s.order ?? i + 1);
                    return (
                      <option key={s.id} value={s.slug}>
                        {p.catalogue} · {s.name.replace(/^School of /, "")}
                      </option>
                    );
                  })}
                </select>
              </div>
              <button
                type="submit"
                className="min-h-[50px] bg-ink px-6 font-mono text-[13px] tracking-[0.16em] text-parchment transition-colors hover:bg-ink-lift"
              >
                BEGIN MY APPLICATION
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
