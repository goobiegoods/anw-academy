import Link from "next/link";
import { EVIDENCE_LEVELS } from "@/lib/academy-2.0/evidence-standard";
import { Eyebrow, LetterPaper, PageHero, toRoman } from "@/components/anw";

export const metadata = {
  title: "How We Teach — Academy of Natural Wellness",
};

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

const SECTIONS = [
  {
    title: "How ANW Curricula Are Structured",
    paragraphs: [
      "Every curriculum is organized inside one of the six schools and moves through ordered modules, each built from ten-card lessons: a hook, two full teachings, the masters quoted in their own words, key vocabulary, clinical relevance, a reflection, and a gated quiz. A lesson is not complete until its assessment is passed — progress at ANW is demonstrated, never assumed.",
      "Curricula are sequenced from foundations upward. Prerequisite lessons unlock the next; midterm and final examinations gate the curriculum as a whole. Case studies and capstone work sit above coursework, where knowledge becomes practice.",
    ],
  },
  {
    title: "Why Primary Sources",
    paragraphs: [
      "The great traditions we teach are systems of thought with their own internal logic. Teaching them from modern summaries strips the logic and leaves trivia. Our lessons return to the founding texts — the Organon, the Nei Jing, Culpeper, Grieve — so students learn the reasoning of a tradition, not just its conclusions.",
      "Where modern research qualifies or contradicts a classical claim, we teach that too. Safety science, contraindications, and drug–herb interactions appear beside the classical material, because honest curriculum shows the whole picture.",
    ],
  },
  {
    title: "How Wellness Units Are Calculated",
    paragraphs: [
      "Wellness Units (WU) are the Academy's academic credit. Each is tied to a verified demonstration of learning: a passed lesson quiz (1 WU), an original discussion contribution (2 WU) or peer reply (1 WU), a passed curriculum midterm (10 WU), a school final (25 WU), an approved case study (10–25 WU), and an approved capstone (50 WU).",
      "WU accumulate on a transparent ledger visible to every student, and thresholds mark academic levels from Seedling through Senior Practitioner. Nothing at the Academy is purchased into a transcript; every unit on it was earned.",
    ],
  },
  {
    title: "What a Certification Means — and What a Diploma Is",
    paragraphs: [
      "A certification is the academic achievement: a defined body of coursework, Wellness Units, case studies, and (at advanced levels) capstone work, all completed to standard. A diploma is the document that attests to it — issued with a certificate number built on the student's ID, signed, sealed, and publicly verifiable at our verification page.",
      "Because verification is public, an ANW credential is an assertion the Academy stands behind permanently. Anyone — a client, an employer, a colleague — can confirm a diploma in seconds.",
    ],
  },
  {
    title: "The Role of the Academy Scholar",
    paragraphs: [
      "The Academy Scholar is our AI study companion, trained on the ANW curriculum. Students use it to test understanding, explore connections between traditions, and get unstuck at midnight before an exam. It explains; it does not certify.",
      "Assessment, case study review, and capstone evaluation remain with human faculty. The Scholar's role is that of an infinitely patient tutor working alongside human mentors — never in place of them.",
    ],
  },
];

export default function MethodologyPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="How We Teach · Curriculum Methodology"
        title="Taught slowly,"
        accent="the way it was taught to us."
        lede={
          <p className="m-0">
            How the Academy builds its courses, counts credit, and stands behind its diplomas.
          </p>
        }
      />

      <section className="mx-auto max-w-campus px-6 py-24 sm:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {METHOD.map((m) => (
            <div key={m.name} className="flex flex-col gap-3.5 border-t border-gold pt-7">
              <span className="font-script text-[40px] leading-none text-gold">{m.name}</span>
              <p className="m-0 text-[16px] leading-[1.65] text-parchment/80">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="evidence-standard-title" className="border-y border-gold/20 bg-ink">
        <div className="mx-auto max-w-campus px-6 py-24 sm:px-8">
          <div className="max-w-3xl">
            <Eyebrow>The ANW Evidence Standard</Eyebrow>
            <h2 id="evidence-standard-title" className="m-0 mt-4 font-display text-[clamp(32px,3.6vw,48px)] font-normal leading-[1.08] text-parchment">
              Learn the claim, <em className="italic text-gold">and the kind of knowing behind it.</em>
            </h2>
            <p className="m-0 mt-5 text-[16px] leading-[1.75] text-parchment/75">
              We do not flatten science, tradition, early research and theory into one voice. We teach each seriously,
              label it clearly, and show where different frameworks agree, conflict, or remain uncertain.
            </p>
          </div>
          <div className="mt-10 grid gap-px border border-gold/20 bg-gold/20 md:grid-cols-2">
            {EVIDENCE_LEVELS.map((level, index) => (
              <article
                key={level.label}
                className={`bg-night-raised p-7 ${index === EVIDENCE_LEVELS.length - 1 && EVIDENCE_LEVELS.length % 2 === 1 ? "md:col-span-2" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: level.color }} aria-hidden="true" />
                  <h3 className="m-0 font-display text-[22px] font-normal text-parchment">{level.label}</h3>
                </div>
                <p className="m-0 mt-3 text-[15px] leading-[1.65] text-parchment/80">{level.description}</p>
                <p className="m-0 mt-3 font-mono text-[12.5px] leading-[1.7] text-parchment/60">
                  <span className="text-gold">FOR EXAMPLE ·</span> {level.example}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="anw-desk">
        <div className="mx-auto max-w-campus px-5 py-20 sm:px-8">
          <LetterPaper className="mx-auto max-w-[820px]" header={["The Prospectus", "On Method", "Vol. I"]}>
            <div className="mt-8 flex flex-col gap-12">
              {SECTIONS.map((section, si) => (
                <div key={section.title}>
                  <p className="m-0 font-mono text-[12px] tracking-[0.2em] text-copper-deep">{toRoman(si + 1)}.</p>
                  <h2 className="m-0 mt-2 font-display text-[clamp(26px,2.6vw,32px)] font-normal leading-snug text-ink">
                    {section.title}
                  </h2>
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="anw-typed m-0 mt-4 text-[15px] text-sepia-deep">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </LetterPaper>

          <div className="mx-auto mt-12 flex max-w-[820px] items-center justify-between gap-4">
            <Link href="/about" className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-ink no-underline hover:text-copper-deep">
              ← THE INSTITUTION
            </Link>
            <Link href="/verify" className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-copper-deep no-underline hover:text-ink">
              VERIFY A GRADUATE →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
