import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { prisma } from "@/lib/prisma";
import { getInitials } from "@/lib/utils";
import { Eyebrow, SchoolSigil, schoolPresentation } from "@/components/anw";

export const dynamic = "force-dynamic";


export default async function FacultyProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!process.env.DATABASE_URL) notFound();
  const faculty = await prisma.faculty.findUnique({ where: { slug } });
  if (!faculty || !faculty.isActive) notFound();

  const [schools, courses] = await Promise.all([
    prisma.school.findMany({
      where: { name: { in: faculty.schools } },
      orderBy: { order: "asc" },
    }),
    faculty.coursesTaught.length
      ? prisma.course.findMany({
          where: {
            OR: [
              { slug: { in: faculty.coursesTaught } },
              { id: { in: faculty.coursesTaught } },
            ],
          },
          include: { school: { select: { name: true, color: true } } },
          orderBy: { order: "asc" },
        })
      : Promise.resolve([]),
  ]);

  return (
    <div className="w-full">
      <section className="anw-starfield border-b border-gold/20">
        <div className="mx-auto max-w-campus px-6 pb-16 pt-12 sm:px-8">
          <Link
            href="/faculty"
            className="inline-flex min-h-11 items-center font-mono text-[12px] tracking-[0.16em] text-gold no-underline hover:text-gold-light"
          >
            ← THE FACULTY
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-10">
            {faculty.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={faculty.photoUrl}
                alt={faculty.name}
                className="h-40 w-40 flex-shrink-0 rounded-full border-[3px] border-gold object-cover shadow-[0_0_0_10px_rgba(217,181,101,0.08)]"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-40 w-40 flex-shrink-0 items-center justify-center rounded-full border-[3px] border-gold bg-ink font-display text-[48px] text-gold"
              >
                {getInitials(faculty.name)}
              </span>
            )}
            <div className="min-w-0">
              <Eyebrow>Member of the Faculty</Eyebrow>
              <h1 className="m-0 mt-3 font-display text-[clamp(40px,5vw,68px)] font-normal leading-[1] text-parchment">
                {faculty.name}
              </h1>
              <p className="m-0 mt-3 font-display text-[22px] italic text-gold">{faculty.title}</p>
              {faculty.credentials.length > 0 && (
                <p className="m-0 mt-3 font-mono text-[12px] tracking-[0.14em] text-parchment/75">
                  {faculty.credentials.join(" · ")}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-campus gap-14 px-6 py-20 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="anw-paper border border-parchment-rule p-[clamp(24px,4vw,48px)] shadow-letter">
          <div className="flex flex-wrap justify-between gap-3 border-b-[3px] border-double border-ink pb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-sepia">
            <span>Faculty Record</span>
            <span>{faculty.name}</span>
          </div>
          <div className="anw-typed mt-6 max-w-none text-[15px] text-ink [&_a]:text-copper-deep [&_li]:mb-2 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{faculty.bio}</ReactMarkdown>
          </div>
        </div>

        <aside className="flex flex-col gap-10">
          {faculty.specializations.length > 0 && (
            <section>
              <Eyebrow className="mb-4">Specializations</Eyebrow>
              <ul className="m-0 flex list-none flex-col p-0">
                {faculty.specializations.map((sp) => (
                  <li key={sp} className="border-b border-gold/15 py-2.5 font-display text-[19px] text-parchment">
                    {sp}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {schools.length > 0 && (
            <section>
              <Eyebrow className="mb-4">Teaches in</Eyebrow>
              <div className="flex flex-col gap-px border border-gold/20 bg-gold/20">
                {schools.map((sc) => {
                  const pres = schoolPresentation(sc.slug, sc.order);
                  return (
                    <Link
                      key={sc.id}
                      href={`/schools/${sc.slug}`}
                      className="flex min-h-14 items-center gap-4 bg-night-raised px-5 py-3 text-parchment no-underline hover:bg-ink"
                    >
                      <SchoolSigil sigil={pres.sigil} size={28} color="#D9B565" />
                      <span className="font-display text-[18px]">{sc.name}</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {courses.length > 0 && (
            <section>
              <Eyebrow className="mb-4">Courses</Eyebrow>
              <ul className="m-0 flex list-none flex-col p-0">
                {courses.map((c) => (
                  <li key={c.id} className="border-b border-gold/15 py-3">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-parchment/60">
                      {c.school.name.replace("School of ", "")}
                    </span>
                    <span className="mt-1 block font-display text-[18px] leading-snug text-parchment">{c.title}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(faculty.linkedinUrl || faculty.personalWebsite) && (
            <div className="flex flex-wrap items-center gap-6">
              {faculty.linkedinUrl && (
                <a
                  href={faculty.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-[14px] text-gold no-underline hover:text-gold-light"
                >
                  LinkedIn →
                </a>
              )}
              {faculty.personalWebsite && (
                <a
                  href={faculty.personalWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-[14px] text-gold no-underline hover:text-gold-light"
                >
                  Website →
                </a>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
