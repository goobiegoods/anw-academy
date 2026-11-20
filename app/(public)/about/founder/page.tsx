import Link from "next/link";
import AcademySeal from "@/components/ui/academy-seal";
import { Eyebrow, LetterPaper, Stamp } from "@/components/anw";

export const metadata = {
  title: "A Message from Our Founder — Academy of Natural Wellness",
};

const LETTER_PARAGRAPHS = [
  "I built the Academy of Natural Wellness because I believe the oldest healing systems in the world deserve to be taught with the same rigor and respect as any modern discipline.",
  "For over a decade, I studied homeopathy, Traditional Chinese Medicine, herbalism, and functional wellness — not as hobbies, but as serious disciplines with centuries of clinical evidence behind them. What I found was that the knowledge existed, but the credentialing did not. There was nowhere to study these traditions together, at depth, with the kind of structure that produces real practitioners.",
  "ANW is that place.",
  "Every curriculum here draws from primary sources. Every certification is publicly verifiable. Every student earns their standing. This is not a collection of videos — it is an institution, and we intend to build it for generations.",
  "Welcome to the Academy.",
];

export default function FounderPage() {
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
                  className={p === "ANW is that place." ? "m-0 font-display text-[22px] italic leading-snug" : "m-0"}
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-10 border-t border-dashed border-parchment-rule pt-7">
              <p className="m-0 font-script text-[46px] leading-none text-ink">Orel Fitch</p>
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
