import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getInitials } from "@/lib/utils";
import { Eyebrow, PageHero, toRoman } from "@/components/anw";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Academic Calendar — Academy of Natural Wellness",
};


function currentTerm(date: Date): { name: string; window: string } {
  const y = date.getFullYear();
  const m = date.getMonth();
  if (m <= 1) return { name: `Winter Term ${y}`, window: `January – February ${y}` };
  if (m <= 4) return { name: `Spring Term ${y}`, window: `March – May ${y}` };
  if (m <= 7) return { name: `Summer Term ${y}`, window: `June – August ${y}` };
  if (m <= 10) return { name: `Autumn Term ${y}`, window: `September – November ${y}` };
  return { name: `Winter Term ${y + 1}`, window: `December ${y} – February ${y + 1}` };
}

const UPCOMING_EVENTS = [
  {
    title: "New Student Orientation",
    detail: "A guided tour of the Reading Room, Wellness Units, and the six schools.",
    when: "Held continuously · begin any day",
  },
  {
    title: "Advisory Board Announcements",
    detail: "The Academy's independent Advisory Board is being assembled.",
    when: "Announcements coming soon",
  },
  {
    title: "Graduation & Diploma Ceremonies",
    detail: "Certification diplomas are issued on completion and verifiable publicly.",
    when: "Rolling, year-round",
  },
];

export default async function AcademicCalendarPage() {
  const term = currentTerm(new Date());

  const faculty = await prisma.faculty.findMany({
    where: { isActive: true },
    orderBy: [{ isFounding: "desc" }, { joinedAt: "asc" }],
  });

  return (
    <div className="w-full">
      <PageHero
        eyebrow="The Almanac · Academic Calendar"
        title="Terms, office hours,"
        accent="and the Academy's year."
        lede={
          <p className="m-0">
            Admissions are rolling and courses are taken at your own pace. You may begin your studies at any point in
            the term.
          </p>
        }
      />

      <div className="mx-auto grid max-w-campus gap-14 px-6 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        {/* Current term */}
        <div className="anw-paper self-start border border-parchment-fold p-9 shadow-letter">
          <p className="m-0 font-mono text-[12px] uppercase tracking-[0.2em] text-copper-deep">Current term</p>
          <h2 className="m-0 mt-3 font-display text-[40px] font-normal leading-tight text-ink">{term.name}</h2>
          <p className="m-0 mt-2 font-mono text-[13px] tracking-[0.06em] text-sepia">{term.window}</p>
          <div className="mt-8 border-t border-dashed border-parchment-rule pt-5">
            <p className="m-0 font-mono text-[13px] leading-[1.75] text-sepia-deep">
              ANW admissions are rolling and curricula are self-paced. You may begin studies at any point in the term.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-14">
          {/* Office hours */}
          <section aria-labelledby="office-hours">
            <Eyebrow>Faculty office hours</Eyebrow>
            <h2 id="office-hours" className="m-0 mt-3 font-display text-[32px] font-normal text-parchment">
              When the faculty <em className="italic text-gold">keep their door open.</em>
            </h2>
            <div className="mt-6 border border-gold/20 bg-night-raised">
              {faculty.length === 0 ? (
                <p className="m-0 px-6 py-8 text-center text-[15px] text-parchment/70">
                  Office hours will be announced as faculty appointments are made.
                </p>
              ) : (
                faculty.map((f) => (
                  <div key={f.id} className="flex items-center gap-4 border-b border-gold/15 px-6 py-4 last:border-0">
                    {f.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={f.photoUrl} alt="" className="h-11 w-11 flex-shrink-0 rounded-full border-2 border-gold object-cover" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border-2 border-gold bg-ink font-display text-[15px] text-gold"
                      >
                        {getInitials(f.name)}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <Link href={`/faculty/${f.slug}`} className="font-display text-[19px] text-parchment no-underline hover:text-gold">
                        {f.name}
                      </Link>
                      <p className="m-0 text-[13px] italic text-parchment/65">{f.title}</p>
                    </div>
                    <span className="flex-shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
                      Schedule [TBD]
                    </span>
                  </div>
                ))
              )}
            </div>
            <p className="m-0 mt-3 text-[13px] text-parchment/60">
              Live office hours are announced to enrolled students in the Reading Room.
            </p>
          </section>

          {/* Events */}
          <section aria-labelledby="events">
            <Eyebrow>In the year ahead</Eyebrow>
            <h2 id="events" className="m-0 mt-3 font-display text-[32px] font-normal text-parchment">
              Upcoming <em className="italic text-gold">events.</em>
            </h2>
            <ol className="m-0 mt-6 flex list-none flex-col gap-px border border-gold/20 bg-gold/20 p-0">
              {UPCOMING_EVENTS.map((e, i) => (
                <li key={e.title} className="grid gap-3 bg-night-raised px-6 py-5 sm:grid-cols-[48px_1fr_auto] sm:items-baseline">
                  <span className="font-display text-[22px] text-gold">{toRoman(i + 1)}</span>
                  <div className="min-w-0">
                    <h3 className="m-0 font-display text-[20px] font-normal text-parchment">{e.title}</h3>
                    <p className="m-0 mt-1 text-[14px] leading-[1.6] text-parchment/70">{e.detail}</p>
                  </div>
                  <span className="font-mono text-[11.5px] tracking-[0.08em] text-gold sm:text-right">{e.when}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex items-center justify-between gap-4">
            <Link href="/about" className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-parchment/75 no-underline hover:text-parchment">
              ← THE INSTITUTION
            </Link>
            <Link href="/admissions" className="inline-flex min-h-11 items-center font-mono text-[13px] tracking-[0.1em] text-gold no-underline hover:text-gold-light">
              APPLY FOR ADMISSION →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
