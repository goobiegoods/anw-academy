import Link from "next/link";
import { LetterPaper, PageHero } from "@/components/anw";

export const metadata = {
  title: "Academic Philosophy — Academy of Natural Wellness",
};

const PILLARS = [
  {
    number: "I",
    title: "Rooted in Primary Sources",
    paragraphs: [
      "Most natural wellness education is built on summaries of summaries — a blog post citing a book that paraphrased a tradition. At ANW, we go to the sources themselves: Hahnemann's Organon of the Medical Art, the Huang Di Nei Jing, Culpeper's Complete Herbal, Maude Grieve's A Modern Herbal. Our students read the masters in their own words, with the historical and clinical context needed to understand them.",
      "This matters because traditions are systems, not collections of tips. A remedy separated from its logic is folklore; the same remedy understood within its diagnostic framework is a discipline. Primary sources preserve the system — its reasoning, its cautions, its internal coherence — and that is what we teach.",
    ],
  },
  {
    number: "II",
    title: "Structured for Practice",
    paragraphs: [
      "A credential should mean something. ANW certifications are earned through structured curricula, gated assessments, written case studies, and capstone work — not by watching videos to the end. Wellness Units, our academic credit system, are awarded only for demonstrated learning, and every diploma we issue carries a certificate number that anyone can verify publicly.",
      "The structure exists to produce practitioners, not collectors of certificates. Each school moves from foundations to materia medica to clinical craft, with safety, contraindications, and scope of practice treated as core curriculum. When an ANW graduate sits with a client, the structure they studied inside becomes the structure they practice inside.",
    ],
  },
  {
    number: "III",
    title: "Guided by Human Mentors",
    paragraphs: [
      "The Academy Scholar — our AI study companion — is available to every student, day and night, for questions, review, and exploration. It is a remarkable tool, and it is deliberately not the teacher. Case studies are reviewed by human mentors. Capstones are evaluated by faculty. Office hours are held by practitioners who live in the traditions they teach.",
      "We hold this line because wellness practice is ultimately a human craft: listening, discernment, the judgment to refer. AI assists; humans teach and inspire. Our students graduate having been read, questioned, and challenged by people who practice what they teach — and that is not a step we will ever automate away.",
    ],
  },
];

export default function PhilosophyPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="The Institution · Academic Philosophy"
        title="Three pillars"
        accent="hold up everything we teach."
      />

      <section className="anw-desk">
        <div className="mx-auto flex max-w-campus flex-col gap-14 px-5 py-20 sm:px-8">
          {PILLARS.map((pillar, i) => (
            <LetterPaper
              key={pillar.number}
              className={`mx-auto w-full max-w-[820px] ${i % 2 ? "md:rotate-[0.4deg]" : "md:-rotate-[0.4deg]"}`}
              header={["Academic Philosophy", `Pillar ${pillar.number}`]}
            >
              <div className="mt-8 flex items-baseline gap-5">
                <span className="font-display text-[44px] leading-none text-copper-deep">{pillar.number}</span>
                <h2 className="m-0 font-display text-[clamp(28px,3vw,38px)] font-normal leading-tight text-ink">{pillar.title}</h2>
              </div>
              {pillar.paragraphs.map((p, pi) => (
                <p key={pi} className="anw-typed m-0 mt-5 text-[15px] text-sepia-deep">
                  {p}
                </p>
              ))}
            </LetterPaper>
          ))}

          <div className="mx-auto flex w-full max-w-[820px] items-center justify-between gap-4">
            <Link href="/about" className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-ink no-underline hover:text-copper-deep">
              ← THE INSTITUTION
            </Link>
            <Link
              href="/about/methodology"
              className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-copper-deep no-underline hover:text-ink"
            >
              HOW WE TEACH →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
