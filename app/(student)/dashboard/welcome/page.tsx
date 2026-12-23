import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getCopy, paragraphs } from "@/lib/copy";
import { getSchools } from "@/lib/schools";
import { parseLessonContent } from "@/lib/lesson-types";
import { authoredLessonContent, authoredLessonTitle } from "@/lib/authored-overlay";
import { firstCourseOf, getOnboarding, openEnrolRequest, studyPlan, HOURS, PATHWAYS, RHYTHMS, type Pathway } from "@/lib/onboarding";
import { SchoolSigil, schoolPresentation } from "@/components/anw";
import AcademySeal from "@/components/ui/academy-seal";
import LetterBody from "@/components/letters/LetterBody";
import { Paper, LetterHead } from "@/components/ds";
import { checkoutReady, priceFor } from "@/lib/billing";
import { chooseSchool, chooseRhythm, openFirstCourse, skipArrival } from "./actions";
import "@/components/letters/letter.css";
import "@/components/onboarding/arrival.css";

export const metadata = { title: "Arrival · Academy of Natural Wellness" };

const STEPS = [
  { key: "arrive", label: "Arrive" },
  { key: "school", label: "Your school" },
  { key: "rhythm", label: "Your rhythm" },
  { key: "plan", label: "Your plan" },
  { key: "letter", label: "First letter" },
] as const;
type StepKey = (typeof STEPS)[number]["key"];

const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default async function WelcomePage({ searchParams }: { searchParams: Promise<{ step?: string; error?: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const sp = await searchParams;
  const [o, schools, c] = await Promise.all([getOnboarding(user.id), getSchools(), getCopy()]);
  const first = user.name.split(" ")[0] || "friend";

  /* Prefill from what they wrote on their application, if anything. */
  const application = await prisma.application.findFirst({ where: { email: user.email }, orderBy: { submittedAt: "desc" }, select: { schoolInterest: true, pathway: true, status: true } });
  const fromApp = schools.find((s) => s.name === application?.schoolInterest)?.slug;
  const schoolSlug = o.schoolSlug ?? fromApp ?? "";
  const school = schools.find((s) => s.slug === schoolSlug) ?? null;

  /* Never let someone land on a step whose earlier choice is missing. */
  let step: StepKey = (STEPS.find((s) => s.key === sp.step)?.key ?? "arrive") as StepKey;
  if (["rhythm", "plan", "letter"].includes(step) && !o.schoolSlug) step = "school";
  if (["plan", "letter"].includes(step) && !o.plannedAt) step = "rhythm";
  const at = STEPS.findIndex((s) => s.key === step);

  const course = o.schoolSlug ? await firstCourseOf(o.schoolSlug) : null;
  const lessons = course?.modules.flatMap((m) => m.lessons) ?? [];
  const enrolment = course ? await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: user.id, courseId: course.id } } }) : null;
  const enrolled = !!enrolment && ["active", "completed"].includes(enrolment.status);
  const asked = course && !enrolled ? await openEnrolRequest(user.id, course.title) : null;

  return (
    <div className="arrival">
      <div className="arrival-sky" aria-hidden="true" />
      <header className="arrival-top">
        <Link href="/dashboard" className="arrival-brand"><AcademySeal size="xs" variant="gold" decorative className="h-7 w-7" /><span>Academy of Natural Wellness</span></Link>
        <form action={skipArrival}><button type="submit" className="arrival-skip">Skip to my Study</button></form>
      </header>

      <nav className="arrival-rail" aria-label="Arrival steps">
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.key} className={i < at ? "done" : i === at ? "now" : ""} aria-current={i === at ? "step" : undefined}>
              <span className="dot">{i < at ? "✓" : i + 1}</span>
              <span className="lbl">{s.label}</span>
            </li>
          ))}
        </ol>
        <div className="arrival-bar" role="progressbar" aria-valuemin={0} aria-valuemax={STEPS.length} aria-valuenow={at} aria-label={`Step ${at + 1} of ${STEPS.length}`}><i style={{ width: `${(at / (STEPS.length - 1)) * 100}%` }} /></div>
      </nav>

      <main className="arrival-main">
        {step === "arrive" ? (
          <section className="arrival-card m-rise" aria-labelledby="a-h">
            <div className="arrival-seal"><AcademySeal size="md" variant="gold" decorative /></div>
            <p className="eyebrow">Student {user.studentId ?? ""} · {application?.status === "ACCEPTED" ? "Place confirmed" : "Welcome"}</p>
            <h1 id="a-h" className="arrival-h">{first}, the gate is open.</h1>
            <FounderWelcome note={c("welcome.founderNote")} video={c("welcome.founderVideo")} />
            <ul className="arrival-promises">
              <li><b>Every lesson is a letter</b> written in full, with its lecture.</li>
              <li><b>A mentor reads</b> everything you write back.</li>
              <li><b>Your diploma</b> is entered in a public register under its own number.</li>
            </ul>
            <div className="arrival-actions">
              <Link className="btn btn--gold" href="/dashboard/welcome?step=school">Step inside</Link>
              <span className="typed faint">About two minutes to your first letter</span>
            </div>
          </section>
        ) : null}

        {step === "school" ? (
          <form action={chooseSchool} className="arrival-card arrival-card--wide m-rise" aria-labelledby="s-h">
            <p className="eyebrow">Step 2 of 5</p>
            <h1 id="s-h" className="arrival-h">Which school is calling you?</h1>
            <p className="arrival-lede">{fromApp && !o.schoolSlug ? "We've marked the school you named on your application. Change it if you like." : "You can study in more than one later. Start with one."}</p>
            {sp.error ? <p role="alert" className="arrival-err">Please choose a school.</p> : null}
            <fieldset className="arrival-schools">
              <legend className="sr">Schools</legend>
              {schools.map((s) => {
                const pres = schoolPresentation(s.slug, s.order);
                return (
                  <label key={s.slug} className="arrival-school">
                    <input type="radio" name="school" value={s.slug} defaultChecked={s.slug === schoolSlug} required />
                    <span className="sch-in">
                      <span className="sch-top"><SchoolSigil sigil={pres.sigil} size={28} color="#D9B565" /><span className="typed faint">School {s.numeral}</span>{s.isHeart ? <span className="sch-heart">The heart</span> : null}</span>
                      <span className="sch-name">{s.shortName}</span>
                      <span className="sch-line">{s.tagline}</span>
                      <span className="typed faint">{s.courseCount} courses</span>
                    </span>
                  </label>
                );
              })}
            </fieldset>
            <div className="arrival-actions"><Link className="btn btn--ghost" href="/dashboard/welcome">Back</Link><button className="btn btn--gold" type="submit">This is my school</button></div>
          </form>
        ) : null}

        {step === "rhythm" ? (
          <form action={chooseRhythm} className="arrival-card arrival-card--wide m-rise" aria-labelledby="r-h">
            <p className="eyebrow">Step 3 of 5 · {school?.shortName}</p>
            <h1 id="r-h" className="arrival-h">How do you like to study?</h1>
            <p className="arrival-lede">Three quick choices. We&apos;ll build your plan from them, and you can change them any time.</p>
            {sp.error ? <p role="alert" className="arrival-err">Please make all three choices.</p> : null}
            <Choice name="rhythm" title="Your pace" options={Object.entries(RHYTHMS).map(([k, v]) => ({ value: k, label: v.label, sub: `${v.hours}. ${v.note}` }))} picked={o.rhythm ?? "steady"} />
            <Choice name="hour" title="When you'll read" options={Object.entries(HOURS).map(([k, v]) => ({ value: k, label: v.label, sub: v.line }))} picked={o.hour} />
            <Choice name="pathway" title="What it's for" options={Object.entries(PATHWAYS).map(([k, v]) => ({ value: k, label: v.label, sub: v.line }))} picked={o.pathway ?? ((application?.pathway as Pathway | undefined) && application!.pathway in PATHWAYS ? application!.pathway : undefined)} />
            <div className="arrival-actions"><Link className="btn btn--ghost" href="/dashboard/welcome?step=school">Back</Link><button className="btn btn--gold" type="submit">Make my plan</button></div>
          </form>
        ) : null}

        {step === "plan" && course && o.rhythm ? (() => {
          const plan = studyPlan({ rhythm: o.rhythm, firstCourseLetters: lessons.length, schoolCourses: school?.courseCount ?? 8, lettersPerCourse: lessons.length || 6 });
          return (
            <section className="arrival-card arrival-card--wide m-rise" aria-labelledby="p-h">
              <p className="eyebrow">Step 4 of 5 · Your study plan</p>
              <h1 id="p-h" className="arrival-h">Here&apos;s your path, {first}.</h1>
              <p className="arrival-lede">{RHYTHMS[o.rhythm].label}, {HOURS[o.hour ?? "day"].label.toLowerCase()}. {PATHWAYS[o.pathway ?? "personal"].line}</p>
              <ol className="arrival-plan">
                <li><span className="when">This week</span><span className="what"><b>Letter 1:</b> {authoredLessonTitle(course.slug, 0, lessons[0]?.title ?? "").split(" — ")[0]}</span></li>
                <li><span className="when">{fmt(plan.firstSeal)}</span><span className="what"><b>Your first wax seal</b> for finishing Module I</span></li>
                <li><span className="when">{fmt(plan.firstCourseDone)}</span><span className="what"><b>{course.title}</b> finished: {lessons.length} letters, {course.estimatedHours} hours</span></li>
                <li><span className="when">{fmt(plan.diplomaBy)}</span><span className="what"><b>Your {school?.shortName} diploma</b>, all {school?.courseCount ?? 8} courses at this pace</span></li>
              </ol>
              <p className="typed faint">Dates follow the pace you chose. Go faster or slower whenever you like; the plan moves with you.</p>
              <div className="arrival-actions"><Link className="btn btn--ghost" href="/dashboard/welcome?step=rhythm">Change it</Link><Link className="btn btn--gold" href="/dashboard/welcome?step=letter">Read my first letter</Link></div>
            </section>
          );
        })() : null}

        {step === "letter" ? (
          course ? <FirstLetter course={course} lessonsCount={lessons.length} first={first} enrolled={enrolled} askedAt={asked?.createdAt ?? null} registrarLine={c("welcome.registrarLine")} scope={c("lesson.scope")} tuition={course.tuitionLabel || c("tuition.summary")} checkout={checkoutReady() && !!priceFor(course)} /> : (
            <section className="arrival-card m-rise"><h1 className="arrival-h">This school&apos;s first letter is still being written.</h1><p className="arrival-lede">Choose another school for now, or go to your Study.</p><div className="arrival-actions"><Link className="btn btn--ghost" href="/dashboard/welcome?step=school">Choose again</Link><Link className="btn btn--gold" href="/dashboard">My Study</Link></div></section>
          )
        ) : null}
      </main>
    </div>
  );
}

function FounderWelcome({ note, video }: { note: string; video: string }) {
  const src = /^https:\/\/\S+$/.test(video.trim()) ? video.trim() : "";
  return (
    <figure className="arrival-founder">
      {src ? <video className="arrival-video" src={src} controls playsInline preload="metadata" aria-label="A welcome from the founder" /> : null}
      <blockquote>{paragraphs(note).map((p, i) => <p key={i}>{p}</p>)}</blockquote>
    </figure>
  );
}

function Choice({ name, title, options, picked }: { name: string; title: string; options: { value: string; label: string; sub: string }[]; picked?: string }) {
  return (
    <fieldset className="arrival-choice">
      <legend>{title}</legend>
      <div className="opts">
        {options.map((op) => (
          <label key={op.value} className="opt">
            <input type="radio" name={name} value={op.value} defaultChecked={op.value === picked} required />
            <span><b>{op.label}</b><small>{op.sub}</small></span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type FirstCourse = NonNullable<Awaited<ReturnType<typeof firstCourseOf>>>;
function FirstLetter({ course, lessonsCount, first, enrolled, askedAt, registrarLine, scope, tuition, checkout }: { course: FirstCourse; lessonsCount: number; first: string; enrolled: boolean; askedAt: Date | null; registrarLine: string; scope: string; tuition: string; checkout: boolean }) {
  const lesson = course.modules[0]?.lessons[0];
  const content = lesson ? parseLessonContent(authoredLessonContent(course.slug, 0, lesson.content)) : null;
  const title = lesson ? authoredLessonTitle(course.slug, 0, lesson.title) : course.title;
  return (
    <section className="arrival-letter m-rise" aria-labelledby="l-h">
      <p className="eyebrow" style={{ textAlign: "center" }}>Step 5 of 5 · The opening of your first letter</p>
      <Paper as="article" className="letter">
        <LetterHead left="Lesson letter No. 01" right={`${course.title}`} />
        <h1 id="l-h">{title.split(" — ")[0]}</h1>
        {title.includes(" — ") ? <p className="sub">{title.split(" — ")[1]}</p> : null}
        {content ? (
          <LetterBody content={content} intro={lesson?.letterIntro} salutation={`Dear ${first},`} limit={2} />
        ) : (
          <div className="letter-body"><p>Dear {first},</p>{(lesson?.letterIntro ?? "Your first letter is waiting for you inside the course.").split("\n").filter(Boolean).slice(0, 3).map((p, i) => <p key={i}>{p}</p>)}</div>
        )}
        <div className="task" style={{ marginTop: 30 }}>
          <h2>THE REST OF THIS LETTER</h2>
          <p>The whole letter, its lecture in full, the examination and your mentor&apos;s reply are inside {course.title}. {lessonsCount} letters in all.</p>
        </div>
        {enrolled ? (
          <form action={openFirstCourse} className="arrival-actions" style={{ marginTop: 22 }}><button className="btn btn--ink" type="submit">Open the whole letter</button></form>
        ) : askedAt ? (
          <div className="arrival-asked" role="status">
            <p><b>Your first course is requested.</b> {registrarLine}</p>
            <div className="arrival-actions"><Link className="btn btn--ink" href="/dashboard">Go to my Study</Link></div>
          </div>
        ) : checkout ? (
          <div className="arrival-open">
            <p className="muted">Tuition: {tuition}</p>
            <div className="arrival-actions"><Link className="btn btn--ink" href={`/dashboard/courses/${course.slug}`}>Enrol in {course.title}</Link></div>
          </div>
        ) : (
          <form action={openFirstCourse} className="arrival-open">
            <p className="muted">Tuition: {tuition}</p>
            <p className="muted">{registrarLine}</p>
            <div className="arrival-actions"><button className="btn btn--ink" type="submit">Ask the Registrar to open {course.title}</button><Link className="btn btn--ghost" href="/dashboard/courses" style={{ color: "var(--copper-deep)" }}>See all courses</Link></div>
          </form>
        )}
        <p className="scope">{scope}</p>
      </Paper>
    </section>
  );
}
