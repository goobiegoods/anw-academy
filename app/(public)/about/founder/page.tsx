import Link from "next/link";
import AcademySeal from "@/components/ui/academy-seal";
import { Eyebrow, LetterPaper, Stamp } from "@/components/anw";
import { getCopy, paragraphs } from "@/lib/copy";

export const metadata = {
  title: "A Message from Our Founder · Academy of Natural Wellness",
};



export default async function FounderPage() {
  const c = await getCopy();
  const LETTER_PARAGRAPHS = paragraphs(c("founder.body"));
  return (
    <div className="w-full">
      <section className="anw-starfield border-b border-gold/20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center">
          <AcademySeal size="lg" variant="gold" />
          <Eyebrow>The Institution · From the Founder</Eyebrow>
          <h1 className="m-0 font-display text-[clamp(40px,5vw,64px)] font-normal leading-[1.02] text-parchment">
            A message from <em className="italic text-gold">our founder.</em>
          </h1>
        </div>
      </section>

      <section className="anw-desk">
        <div className="mx-auto max-w-campus px-5 py-20 sm:px-8">
          <LetterPaper
            className="mx-auto max-w-[760px]"
            tilt
            stamp={<Stamp>From the founder</Stamp>}
            header={["Office of the Founder", "Academy of Natural Wellness"]}
          >
            <div className="anw-typed mt-8 flex flex-col gap-5 text-[16px] text-ink">
              {LETTER_PARAGRAPHS.map((p, i) => (
                <p
                  key={i}
                  className="m-0"
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-10 border-t border-dashed border-parchment-rule pt-7">
              <p className="m-0 font-script text-[46px] leading-none text-ink">{c("founder.signature")}</p>
              <p className="m-0 mt-2 font-mono text-[12px] uppercase tracking-[0.16em] text-sepia">
                Founder &amp; Academic Director
              </p>
              <p className="m-0 mt-1 font-mono text-[12px] tracking-[0.08em] text-sepia">
                Academy of Natural Wellness, Est. MMXXVI
              </p>
            </div>
          </LetterPaper>

          <div className="mx-auto mt-12 flex max-w-[760px] items-center justify-between gap-4">
            <Link href="/about" className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-ink no-underline hover:text-copper-deep">
              ← THE INSTITUTION
            </Link>
            <Link
              href="/about/philosophy"
              className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-copper-deep no-underline hover:text-ink"
            >
              ACADEMIC PHILOSOPHY →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
