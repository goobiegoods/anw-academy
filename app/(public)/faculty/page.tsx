import { catalogSchools } from "@/lib/catalog";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getInitials } from "@/lib/utils";
import AcademySeal from "@/components/ui/academy-seal";
import { PageHero } from "@/components/anw";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Our Faculty — Academy of Natural Wellness",
  description: "Practitioners, scholars, and healers who shape the Academy.",
};


export default async function FacultyDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const { school: schoolFilter } = await searchParams;

  const [faculty, schools] = await Promise.all([
    process.env.DATABASE_URL
      ? prisma.faculty.findMany({
          where: { isActive: true },
          orderBy: [{ isFounding: "desc" }, { joinedAt: "asc" }],
        })
      : Promise.resolve([]),
    process.env.DATABASE_URL
      ? prisma.school.findMany({
          orderBy: { order: "asc" },
          select: { name: true },
        })
      : Promise.resolve(catalogSchools.map((s) => ({ name: s.name }))),
  ]);

  const filtered = schoolFilter
    ? faculty.filter((f) => f.schools.includes(schoolFilter))
    : faculty;

  return (
    <div className="w-full">
      <PageHero
        eyebrow="The Faculty · Practitioners & Scholars"
        title="Taught by"
        accent="people who practice."
        lede={<p className="m-0">Practitioners, scholars and healers who shape the Academy, and who read your work.</p>}
      />

      {/* Filter */}
      <nav aria-label="Filter by school" className="mx-auto max-w-campus px-6 pt-12 sm:px-8">
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {[{ name: "", label: "All schools" }, ...schools.map((s) => ({ name: s.name, label: s.name.replace("School of ", "") }))].map(
            (s) => {
              const active = (schoolFilter ?? "") === s.name;
              return (
                <li key={s.label}>
                  <Link
                    href={s.name ? `/faculty?school=${encodeURIComponent(s.name)}` : "/faculty"}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "inline-flex min-h-11 items-center border border-gold bg-gold px-4 text-[13px] font-medium text-night no-underline"
                        : "inline-flex min-h-11 items-center border border-gold/30 px-4 text-[13px] text-parchment/80 no-underline hover:border-gold/60 hover:text-parchment"
                    }
                  >
                    {s.label}
                  </Link>
                </li>
              );
            },
          )}
        </ul>
      </nav>

      <section className="mx-auto max-w-campus px-6 pb-24 pt-10 sm:px-8">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 border border-gold/20 bg-night-raised px-8 py-16 text-center">
            <AcademySeal size="md" variant="gold" decorative />
            <p className="m-0 max-w-md font-display text-[22px] leading-snug text-parchment">
              No faculty are listed for this school yet.
            </p>
            <p className="m-0 text-[15px] text-parchment/70">Appointments are announced each term.</p>
          </div>
        ) : (
          <div className="grid gap-px border border-gold/20 bg-gold/20 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((f) => (
              <article key={f.id} className="flex flex-col items-start gap-3 bg-night-raised p-8">
                {f.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={f.photoUrl} alt={f.name} className="h-24 w-24 rounded-full border-2 border-gold object-cover" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold bg-ink font-display text-[28px] text-gold"
                  >
                    {getInitials(f.name)}
                  </span>
                )}
                <h2 className="m-0 mt-2 font-display text-[26px] font-normal leading-tight text-parchment">{f.name}</h2>
                <p className="m-0 font-display text-[17px] italic text-parchment/75">{f.title}</p>
                {f.credentials.length > 0 && (
                  <p className="m-0 font-mono text-[11.5px] tracking-[0.12em] text-gold">{f.credentials.join(" · ")}</p>
                )}
                {f.schools.length > 0 && (
                  <p className="m-0 text-[13px] text-parchment/60">
                    {f.schools.map((s) => s.replace("School of ", "")).join(" · ")}
                  </p>
                )}
                <Link
                  href={`/faculty/${f.slug}`}
                  className="mt-auto inline-flex min-h-11 items-center pt-3 text-[14px] tracking-[0.06em] text-gold no-underline hover:text-gold-light"
                >
                  Read the profile →
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
