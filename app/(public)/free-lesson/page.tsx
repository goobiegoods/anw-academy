import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSchools } from "@/lib/schools";
import { getCopy } from "@/lib/copy";
import { parseLessonContent } from "@/lib/lesson-types";
import { FREE_LESSON_COOKIE } from "@/lib/free-lesson";
import LetterBody from "@/components/letters/LetterBody";
import { Paper, LetterHead, ButtonLink, Button, Eyebrow, Signature } from "@/components/ds";
import { askForFreeLesson } from "./actions";
import "@/components/letters/letter.css";
import "./free-lesson.css";

export const metadata = {
  title: "The first lesson, free · Academy of Natural Wellness",
  description: "Read a whole first lesson from the Academy of Natural Wellness before you decide. Written in full, the way it used to be taught.",
};

type Search = { school?: string; sent?: string; error?: string; utm_source?: string; utm_campaign?: string; utm_content?: string };

const ERRORS: Record<string, string> = {
  email: "That email doesn't look complete. Could you check it?",
  form: "The form didn't come through. Please try once more from this page.",
  later: "We couldn't keep your request just now. Please try again in a minute.",
};

/** The whole first letter of a school, opened by leaving a name and an email. */
export default async function FreeLesson({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const schools = await getSchools();
  const school = schools.find((s) => s.slug === sp.school) ?? schools.find((s) => s.isHeart) ?? schools[0];
  if (!school) notFound();
  const course = await prisma.course.findFirst({ where: { schoolId: school.id, status: "published" }, orderBy: { order: "asc" } });
  const lesson = course ? await prisma.lesson.findFirst({ where: { module: { courseId: course.id } }, orderBy: [{ module: { order: "asc" } }, { order: "asc" }] }) : null;
  const content = lesson ? parseLessonContent(lesson.content) : null;
  const c = await getCopy();
  const open = (await cookies()).get(FREE_LESSON_COOKIE)?.value === "1";
  const source = [sp.utm_source, sp.utm_campaign, sp.utm_content].filter(Boolean).join(" | ");
  const error = sp.error ? ERRORS[sp.error] : null;

  return (
    <div className="fl">
      <section className="fl-hero">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <Eyebrow>The first lesson, free</Eyebrow>
          <h1 className="fl-title">Read a whole lesson <em>before you decide.</em></h1>
          <p className="lede fl-lede">
            This is the first letter of a course, exactly as an enrolled student receives it. No slides and no sales video,
            just the lesson, written in full the way it used to be taught.
          </p>
          <nav className="fl-schools" aria-label="Choose a school">
            {schools.map((s) => (
              <Link key={s.slug} href={`/free-lesson?school=${encodeURIComponent(s.slug)}`} aria-current={s.slug === school.slug ? "page" : undefined}>
                {s.shortName}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="fl-paper">
        {!course || !lesson || !content ? (
          <Paper className="letter" style={{ maxWidth: 900, margin: "0 auto" }}>
            <h2 className="h2">This school&apos;s first letter is still being written.</h2>
            <p className="lede">Choose another school above, or apply and we&apos;ll write when it opens.</p>
          </Paper>
        ) : (
          <Paper as="article" className="letter" aria-labelledby="flt" id="letter" style={{ maxWidth: 900, margin: "0 auto" }}>
            <LetterHead left="Lesson letter No. 01" right={`${school.name} · ${course.title}`} />
            <h1 id="flt">{lesson.title.split(" — ")[0]}</h1>
            {lesson.title.includes(" — ") ? <p className="sub">{lesson.title.split(" — ")[1]}</p> : null}
            <LetterBody content={content} intro={lesson.letterIntro} salutation="Dear reader," printedNotes={lesson.printedNotes} limit={open ? undefined : 2} />

            {open ? (
              <div className="fl-after">
                {sp.sent ? <p className="fl-thanks" role="status">Thank you. The whole letter is open above, and it stays open on this device.</p> : null}
                <div className="task">
                  <h2>IF THIS IS HOW YOU WANT TO LEARN</h2>
                  <p>
                    Every course is eight letters like this one, a lecture given in full, an examination, and a mentor who reads what
                    you write back. Tuition is $395 a course, or $2,750 for all eight courses of a school.
                  </p>
                </div>
                <p className="fl-founder">
                  I built this school to teach the way I was taught: slowly, patiently, one idea at a time. I hope this letter gave you a feel for it.
                </p>
                <Signature>Orel Aaron Fitch</Signature>
                <p className="fl-founder-role">Founder, Academy of Natural Wellness</p>
                <div className="row" style={{ marginTop: 24, flexWrap: "wrap" }}>
                  <ButtonLink href={`/admissions?school=${encodeURIComponent(school.name)}`} variant="ink">Apply to {school.shortName}</ButtonLink>
                  <ButtonLink href={`/schools/${school.slug}`} variant="ink" style={{ background: "transparent", color: "var(--copper-deep)" }}>The course of study</ButtonLink>
                </div>
              </div>
            ) : (
              <form action={askForFreeLesson} className="fl-form" aria-labelledby="fl-form-title">
                <h2 id="fl-form-title">THE REST OF THIS LETTER</h2>
                <p>Leave your name and email and the whole letter opens here, right away.</p>
                {error ? <p className="fl-error" role="alert">{error}</p> : null}
                <input type="hidden" name="school" value={school.slug} />
                <input type="hidden" name="source" value={source} />
                <div className="fl-hp" aria-hidden="true">
                  <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
                </div>
                <div className="fl-fields">
                  <div className="field">
                    <label htmlFor="fl-name">Your first name</label>
                    <input id="fl-name" className="input" name="name" autoComplete="given-name" maxLength={80} />
                  </div>
                  <div className="field">
                    <label htmlFor="fl-email">Your email</label>
                    <input id="fl-email" className="input" name="email" type="email" required autoComplete="email" inputMode="email" maxLength={254} />
                  </div>
                </div>
                <Button type="submit" variant="ink">Open the whole letter</Button>
                <p className="fl-small">
                  We keep your email so the Academy can write to you about how it teaches. One reply asking us to stop is enough.
                  We never sell or share it.
                </p>
              </form>
            )}
            <p className="scope">{c("lesson.scope")}</p>
          </Paper>
        )}
      </div>
    </div>
  );
}
