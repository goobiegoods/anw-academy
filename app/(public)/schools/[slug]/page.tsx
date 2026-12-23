import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSchools } from "@/lib/schools";
import { getCopy } from "@/lib/copy";
import { Eyebrow, Paper, LetterHead, ButtonLink, LinkArrow, Placeholderish } from "@/components/ds";
import { catalogSchools } from "@/lib/catalog";
import { authoredLessonTitle, authoredModuleTitle } from "@/lib/authored-overlay";

type CourseRow = {
  id: string; slug: string; title: string; description: string; level: number; estimatedHours: number;
  tuitionLabel: string | null;
  modules: { id: string; title: string; lessons: { id: string; title: string }[] }[];
};

/** Without a database (a development preview), list the courses from the curriculum source. */
function catalogCourses(schoolSlug: string): CourseRow[] {
  const cat = catalogSchools.find((s) => s.slug === schoolSlug);
  return (cat?.courses ?? []).map((co) => {
    let n = 0;
    return {
      ...co,
      tuitionLabel: null as string | null,
      modules: co.modules.map((m, mi) => ({
        ...m,
        title: authoredModuleTitle(co.slug, mi, m.title),
        lessons: m.lessons.map((l) => ({ ...l, title: authoredLessonTitle(co.slug, n++, l.title) })),
      })),
    };
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = (await getSchools()).find((x) => x.slug === slug);
  return { title: s ? `${s.name} · Academy of Natural Wellness` : "School" };
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export default async function SchoolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = (await getSchools()).find((s) => s.slug === slug);
  if (!school) notFound();
  const [c, courses] = await Promise.all([
    getCopy(),
    (process.env.DATABASE_URL
      ? prisma.course.findMany({
          where: { schoolId: school.id, status: "published" },
          orderBy: { order: "asc" },
          include: { modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true } } } } },
        })
      : Promise.resolve(catalogCourses(school.slug))) as Promise<CourseRow[]>,
  ]);
  const lessons = courses.reduce((n, co) => n + co.modules.reduce((m, mo) => m + mo.lessons.length, 0), 0);
  const hours = courses.reduce((n, co) => n + co.estimatedHours, 0);

  return (
    <div>
      <section className="section" style={{ paddingBottom: 48 }}>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: 40, alignItems: "end" }}>
          <div>
            <Eyebrow>School {school.numeral} · No. {school.catalogueNo} · {school.placeName}</Eyebrow>
            <h1 className="display" style={{ margin: "18px 0 20px", fontSize: "clamp(2.6rem, 5vw, 4.4rem)" }}>{school.name}</h1>
            <p className="lede">{school.tagline}</p>
            <p className="muted" style={{ maxWidth: "40em", fontSize: "1.1rem" }}>{school.description}</p>
            <div className="row" style={{ marginTop: 26 }}>
              <ButtonLink href={`/admissions?school=${encodeURIComponent(school.name)}`}>Apply to this school</ButtonLink>
              {courses.length ? <ButtonLink href={`/first-letter?school=${school.slug}`} variant="ghost">Read the first letter</ButtonLink> : null}
            </div>
          </div>
          <div aria-hidden="true" style={{ fontSize: "clamp(5rem, 12vw, 9rem)", fontStyle: "italic", color: "var(--gold)", lineHeight: 1, opacity: 0.85 }}>{school.numeral}</div>
        </div>
      </section>

      <section className="rule-top" style={{ padding: "22px 0" }}>
        <div className="wrap row" style={{ gap: "12px 36px" }}>
          <span className="typed faint">{courses.length} courses</span>
          <span className="typed faint">{lessons} lesson letters</span>
          <span className="typed faint">About {hours} hours of study</span>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="cos-h">
        <div className="wrap" style={{ display: "grid", gap: 28 }}>
          <h2 id="cos-h" className="h2">The course of study</h2>
          {courses.length === 0 ? <p className="muted">The courses for this school are being written.</p> : null}
          {courses.map((co, i) => (
            <Paper as="article" key={co.id} id={co.slug} className="paper-pad" style={{ scrollMarginTop: 24 }}>
              <LetterHead left={`Course ${school.catalogueNo}.${i + 1} · Level ${co.level}`} right={`${co.estimatedHours} hours`} />
              <h3 className="h3">{co.title}</h3>
              <p className="muted" style={{ fontSize: "1.1rem", maxWidth: "46em" }}>{co.description}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 22, marginTop: 14 }}>
                {co.modules.map((m, mi) => (
                  <div key={m.id}>
                    <div className="typed eyebrow" style={{ marginBottom: 8 }}>Module {ROMAN[mi] ?? mi + 1} · {m.title}</div>
                    <ol style={{ margin: 0, paddingLeft: "1.3em", lineHeight: 1.5, fontSize: "1.05rem" }}>
                      {m.lessons.map((l) => <li key={l.id}>{l.title}</li>)}
                    </ol>
                  </div>
                ))}
              </div>
              <p className="faint" style={{ margin: "18px 0 0", fontSize: ".98rem" }}>Tuition: <Placeholderish text={co.tuitionLabel || c("tuition.summary")} /></p>
            </Paper>
          ))}
          <div className="row"><LinkArrow href="/schools">All schools</LinkArrow><LinkArrow href="/garden">See it in the garden</LinkArrow><Link href="/admissions" className="link-arrow">Apply</Link></div>
        </div>
      </section>
    </div>
  );
}
