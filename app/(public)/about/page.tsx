import Link from "next/link";
import AcademySeal from "@/components/ui/academy-seal";
import { ButtonLink, Ornament, PageHero, RuledGrid, toRoman } from "@/components/anw";

export const metadata = {
  title: "The Institution — Academy of Natural Wellness",
};

const LINKS = [
  {
    href: "/about/founder",
    title: "Welcome from the Founder",
    body: "A letter from Orel Aaron Fitch on why the Academy exists and where it is going.",
  },
  {
    href: "/about/philosophy",
    title: "Academic Philosophy",
    body: "The three pillars that shape every curriculum: primary sources, structure, and human mentorship.",
  },
  {
    href: "/about/methodology",
    title: "How We Teach",
    body: "How the courses are built, how Wellness Units are counted, and what a diploma means.",
  },
  {
    href: "/faculty",
    title: "Faculty & Practitioners",
    body: "The practitioners, scholars and healers who teach at the Academy.",
  },
  {
    href: "/about/advisory-board",
    title: "Advisory Board",
    body: "The independent board being assembled to guide the Academy's standards.",
  },
  {
    href: "/academic-calendar",
    title: "Academic Calendar",
    body: "Terms, faculty office hours and upcoming Academy events.",
  },
];

export default function InstitutionPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="The Institution · Est. MMXXVI"
        title="A school of"
        accent="traditional medicine."
        lede={
          <p className="m-0">
            <span className="font-display text-[22px] italic text-gold">Natura sanat, sapientia docet.</span>
            <span className="mt-1 block font-mono text-[12px] tracking-[0.22em] text-parchment/60">
              NATURE HEALS · WISDOM TEACHES
            </span>
          </p>
        }
        aside={<AcademySeal size="xl" variant="gold" className="h-auto w-full max-w-[280px]" />}
      />

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Ornament className="mx-auto mb-10 max-w-[200px]" />
        <p className="m-0 font-display text-[clamp(24px,2.8vw,32px)] leading-[1.45] text-parchment">
          The Academy of Natural Wellness is a teaching institution for the great traditions of natural medicine:
          herbal, Chinese, homeopathic and functional. They are taught from primary sources, assessed with care, and
          credentialed in public.
        </p>
        <p className="m-0 mx-auto mt-8 max-w-2xl text-[16px] leading-[1.75] text-parchment/75">
          Six schools. Forty-eight curricula. Eight verifiable certifications. Every student keeps a permanent academic
          record: a transcript, a student number, and diplomas that anyone can verify. We built the Academy because
          these traditions deserve better than weekend certificates, and the people who study them deserve an
          institution.
        </p>
        <Ornament className="mx-auto mt-12 max-w-[200px]" />
      </section>

      <section className="mx-auto max-w-campus px-6 pb-24 sm:px-8">
        <RuledGrid>
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className="group flex min-h-[220px] flex-col gap-3 bg-night-raised p-8 text-parchment no-underline transition-colors hover:bg-ink"
            >
              <span className="anw-fade font-display text-[26px] text-gold" style={{ animationDelay: `${i * 1.2}s` }}>
                {toRoman(i + 1)}
              </span>
              <h2 className="m-0 font-display text-[24px] font-normal leading-snug">{l.title}</h2>
              <p className="m-0 text-[15px] leading-[1.6] text-parchment/70">{l.body}</p>
              <span className="mt-auto text-[14px] tracking-[0.06em] text-gold">
                Read <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </RuledGrid>
      </section>

      <section className="border-t border-gold/20 bg-ink">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center">
          <h2 className="m-0 font-display text-[clamp(34px,4vw,48px)] font-normal text-parchment">Join us.</h2>
          <ButtonLink href="/admissions" size="lg">
            Apply for Admission
          </ButtonLink>
          <p className="m-0 mt-6 text-[13px] leading-[1.75] text-parchment/60">
            <strong className="font-medium text-parchment/75">Educational disclaimer.</strong> The Academy of Natural
            Wellness provides educational content for wellness learning only. Our programs are not a substitute for
            professional medical advice, diagnosis or treatment, and our credentials do not confer medical licensure.
            Graduates of ANW are wellness educators, not licensed medical practitioners.
          </p>
        </div>
      </section>
    </div>
  );
}
