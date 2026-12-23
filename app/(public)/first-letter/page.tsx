import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSchools } from "@/lib/schools";
import { getCopy } from "@/lib/copy";
import { parseLessonContent } from "@/lib/lesson-types";
import TrustMarks from "@/components/site/TrustMarks";
import LetterBody from "@/components/letters/LetterBody";
import { Paper, LetterHead, ButtonLink, Eyebrow } from "@/components/ds";
import "@/components/letters/letter.css";

export const metadata = { title: "The first letter · Academy of Natural Wellness" };

/** A sample: the opening of a school's first lesson letter, open to anyone. */
export default async function FirstLetter({ searchParams }: { searchParams: Promise<{ school?: string }> }) {
  const { school: slug } = await searchParams;
  const schools = await getSchools();
  const school = schools.find((s) => s.slug === slug) ?? schools.find((s) => s.isHeart) ?? schools[0];
  if (!school) notFound();
  const course = await prisma.course.findFirst({ where: { schoolId: school.id, status: "published" }, orderBy: { order: "asc" } });
  const lesson = course ? await prisma.lesson.findFirst({ where: { module: { courseId: course.id } }, orderBy: [{ module: { order: "asc" } }, { order: "asc" }] }) : null;
  const content = lesson ? parseLessonContent(lesson.content) : null;
  const c = await getCopy();
  if (!course || !lesson || !content) {
    return (
      <div className="section"><div className="wrap" style={{ maxWidth: 720 }}>
        <Eyebrow>{school.name}</Eyebrow>
        <h1 className="h2" style={{ margin: "14px 0" }}>The first letter is being written.</h1>
        <p className="lede">This school&apos;s course of study isn&apos;t published yet. You can still apply, and we&apos;ll write when it opens.</p>
        <div className="row" style={{ marginTop: 22 }}><ButtonLink href={`/admissions?school=${encodeURIComponent(school.name)}`}>Apply</ButtonLink><ButtonLink href="/schools" variant="ghost">All schools</ButtonLink></div>
      </div></div>
    );
  }
  return (
    <div style={{ padding: "40px clamp(16px, 3vw, 40px) 100px", background: "radial-gradient(120% 60% at 50% 0%, #1a2b22 0%, var(--night) 60%)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <Eyebrow style={{ marginBottom: 14 }}>A sample · {school.name}</Eyebrow>
        <Paper as="article" className="letter" aria-labelledby="lt">
          <LetterHead left="Lesson letter No. 01" right={`Course ${school.catalogueNo}.1 · ${course.title}`} />
          <h1 id="lt">{lesson.title.split(" — ")[0]}</h1>
          {lesson.title.includes(" — ") ? <p className="sub">{lesson.title.split(" — ")[1]}</p> : null}
          <LetterBody content={content} intro={lesson.letterIntro} salutation="Dear reader," printedNotes={lesson.printedNotes} limit={3} />
          <div className="task" style={{ marginTop: 34 }}>
            <h2>THE REST OF THIS LETTER</h2>
            <p>Enrolled students receive the whole letter, the lecture given in full, the examination, and a mentor who reads what they write back.</p>
          </div>
          <div className="row" style={{ marginTop: 22 }}>
            <ButtonLink href={`/admissions?school=${encodeURIComponent(school.name)}`} variant="ink">Apply to {school.shortName}</ButtonLink>
            <ButtonLink href={`/schools/${school.slug}`} variant="ink" style={{ background: "transparent", color: "var(--copper-deep)" }}>The course of study</ButtonLink>
          </div>
          <p className="scope">{c("lesson.scope")}</p>
        </Paper>
        <TrustMarks only={["sources", "evidence", "reader", "register", "stripe", "founder"]} heading="If you enrol" className="tm-after-letter" />
      </div>
    </div>
  );
}
