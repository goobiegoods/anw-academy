import Link from "next/link";
import { PageHero, Stamp, toRoman } from "@/components/anw";

export const metadata = {
  title: "Advisory Board — Academy of Natural Wellness",
};

const OPEN_POSITIONS = [
  "Herbal Medicine & Botanical Safety",
  "Traditional Chinese Medicine",
  "Classical Homeopathy",
  "Functional & Lifestyle Medicine",
  "Clinical Ethics & Scope of Practice",
  "Wellness Education Standards",
];

export default function AdvisoryBoardPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="The Institution · Advisory Board"
        title="Independent counsel"
        accent="for our standards."
        lede={
          <p className="m-0">
            The Advisory Board is being assembled. The Academy is inviting senior practitioners and scholars to serve
            as independent advisors on curriculum quality, safety standards and academic integrity. Appointments will
            be announced here.
          </p>
        }
      />

      <section className="mx-auto max-w-campus px-6 py-24 sm:px-8">
        <div className="grid gap-px border border-gold/20 bg-gold/20 sm:grid-cols-2 lg:grid-cols-3">
          {OPEN_POSITIONS.map((position, i) => (
            <div key={position} className="flex min-h-[260px] flex-col items-center justify-center gap-4 bg-night-raised p-8 text-center">
              <span className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-gold/50 font-display text-[28px] text-gold/60">
                {toRoman(i + 1)}
              </span>
              <Stamp rotate={-3} tone="gold">
                Seat open
              </Stamp>
              <p className="m-0 font-display text-[21px] leading-snug text-parchment">{position}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-between gap-4">
          <Link href="/about" className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-parchment/75 no-underline hover:text-parchment">
            ← THE INSTITUTION
          </Link>
          <Link href="/faculty" className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-gold no-underline hover:text-gold-light">
            MEET THE FACULTY →
          </Link>
        </div>
      </section>
    </div>
  );
}
