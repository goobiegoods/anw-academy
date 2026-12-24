import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getCopy, paragraphs, type Copy } from "@/lib/copy";
import { getSchools } from "@/lib/schools";
import { parseLessonContent } from "@/lib/lesson-types";
import { authoredLessonContent, authoredLessonTitle } from "@/lib/authored-overlay";
import { firstCourseOf, getOnboarding, openEnrolRequest, studyPlan, HOURS, PATHWAYS, RHYTHMS, type Pathway, type Rhythm } from "@/lib/onboarding";
import { SchoolSigil, schoolPresentation } from "@/components/anw";
import AcademySeal from "@/components/ui/academy-seal";
import LetterBody from "@/components/letters/LetterBody";
import { Paper, LetterHead } from "@/components/ds";
import { checkoutReady, priceFor } from "@/lib/billing";
import ArrivalEnhance from "@/components/onboarding/ArrivalEnhance";
import { freeLetterOffered } from "@/lib/free-letter";
import { chooseSchool, chooseRhythm, openFirstCourse, readFreeLetter, skipArrival } from "./actions";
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
const PACES: Rhythm[] = ["light", "steady", "devoted"];

const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
const fmtShort = (d: Date) => d.toLocaleDateString("en-US", { month: "long", year: "numeric" });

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
  const planFor = (r: Rhythm) => studyPlan({ rhythm: r, firstCourseLetters: lessons.length || 6, schoolCourses: school?.courseCount ?? 8, lettersPerCourse: lessons.length || 6 });
  const founderPhoto = /^https:\/\/\S+$/.test(c("welcome.founderPhoto").trim()) ? c("welcome.founderPhoto").trim() : "";
  const founderVideo = /^https:\/\/\S+$/.test(c("welcome.founderVideo").trim()) ? c("welcome.founderVideo").trim() : "";
  const free = course && !enrolled ? await freeLetterOffered(user) : false;
  const appPathway = application?.pathway && application.pathway in PATHWAYS ? (application.pathway as Pathway) : undefined;

  return (
    <div className="arrival" data-step={step}>
      <ArrivalEnhance step={step} />
      <div className="arrival-sky" aria-hidden="true" />
      <header className="arrival-top">
        <Link href="/dashboard" className="arrival-brand"><AcademySeal size="xs" variant="gold" decorative className="h-7 w-7" /><span className="long">Academy of Natural Wellness</span><span className="short">ANW Academy</span></Link>
        <form action={skipArrival}><button type="submit" className="arrival-skip">Skip for now</button></form>
      </header>

      <nav className="arrival-rail" aria-label="Arrival steps">
        <ol className="rail-line">
          {STEPS.map((s, i) => (
            <li key={s.key} className={i < at ? "done" : i === at ? "now" : ""} aria-current={i === at ? "step" : undefined}>
              <span className="seg" aria-hidden="true"><i /></span>
              <span className="lbl">{i < at ? <span className="sr">Done: </span> : null}{s.label}</span>
            </li>
          ))}
        </ol>
        <p className="arrival-now"><span>{STEPS[at].label}</span><span className="of">{at + 1} of {STEPS.length}</span></p>
      </nav>

      <main className="arrival-main">
        {step === "arrive" ? (
          <>
            <div className="gate" aria-hidden="true"><span className="gate-door gate-l" /><span className="gate-door gate-r" /><span className="gate-light" /></div>
            <div className="fireflies" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ left: `${8 + i * 10.5}%`, top: `${18 + ((i * 37) % 60)}%`, animationDelay: `${(i * 0.9) % 6}s` }} />)}</div>
            <section className={`arrival-card arrival-welcome reveal${founderPhoto || founderVideo ? " has-portrait" : ""}`} aria-labelledby="a-h">
              {founderPhoto || founderVideo ? <FounderPortrait photo={founderPhoto} video={founderVideo} name={c("welcome.founderName")} /> : null}
              <div className="welcome-words">
                <div className="arrival-seal"><AcademySeal size="sm" variant="gold" decorative /></div>
                <p className="arrival-kicker">{application?.status === "ACCEPTED" ? "Your place is confirmed" : "Welcome to the Academy"}</p>
                <h1 id="a-h" className="arrival-h">{first}, the gate is open.</h1>
                <div className="arrival-founder">{paragraphs(c("welcome.founderNote")).map((p, i) => <p key={i}>{p}</p>)}
                  <p className="founder-sign"><span className="sig">{c("welcome.founderName")}</span><span className="role">Founder</span></p>
                </div>
                <ul className="arrival-promises">
                  <li><b>Every lesson is a letter</b>, written in full, with its lecture.</li>
                  <li><b>A mentor reads</b> everything you write back.</li>
                  <li><b>Your diploma</b> is entered in a public register under its own number.</li>
                </ul>
                <div className="arrival-actions arrival-actions--sticky arrival-actions--solo">
                  <Link className="btn btn--gold btn--begin" href="/dashboard/welcome?step=school">Begin</Link>
                  <span className="arrival-note">About two minutes to your first letter</span>
                </div>
              </div>
            </section>
          </>
        ) : null}

        {step === "school" ? (
          <form action={chooseSchool} className="arrival-card arrival-card--wide reveal" aria-labelledby="s-h">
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
                      <span className="sch-top"><SchoolSigil sigil={pres.sigil} size={28} color="#D9B565" /><span className="sch-no">School {s.numeral}</span>{s.isHeart ? <span className="sch-heart">The heart</span> : null}<span className="sch-tick" aria-hidden="true">✓</span></span>
                      <span className="sch-name">{s.shortName}</span>
                      <span className="sch-line">{s.tagline}</span>
                      <span className="sch-more">{s.courseCount} courses · {s.placeName}</span>
                    </span>
                  </label>
                );
              })}
            </fieldset>
            <div className="arrival-actions arrival-actions--sticky"><Link className="btn btn--ghost" href="/dashboard/welcome">Back</Link><button className="btn btn--gold" type="submit">This is my school</button></div>
          </form>
        ) : null}

        {step === "rhythm" ? (
          <form action={chooseRhythm} className="arrival-card arrival-card--wide reveal" aria-labelledby="r-h" data-quiz>
            <h1 id="r-h" className="arrival-h">How do you like to study?</h1>
            <p className="arrival-lede">Three quick answers and we&apos;ll build your plan. You can change them any time.</p>
            {sp.error ? <p role="alert" className="arrival-err">Please answer all three.</p> : null}

            <fieldset className="q q-pace" data-q data-pace={JSON.stringify(PACES.map((r) => ({ label: RHYTHMS[r].label, hours: RHYTHMS[r].hours, diploma: fmtShort(planFor(r).diplomaBy) })))}>
              <legend>Your pace</legend>
              <output className="pace-out" data-pace-out htmlFor="pace"><b>{RHYTHMS[o.rhythm ?? "steady"].label}</b><span>{RHYTHMS[o.rhythm ?? "steady"].hours} · your diploma by {fmtShort(planFor(o.rhythm ?? "steady").diplomaBy)}</span></output>
              <input id="pace" className="pace-range" type="range" name="pace" min={1} max={3} step={1} defaultValue={PACES.indexOf(o.rhythm ?? "steady") + 1} aria-label="Letters a week" />
              <div className="pace-ends" aria-hidden="true"><span>Unhurried</span><span>Steady</span><span>Devoted</span></div>
            </fieldset>

            <fieldset className="q q-sky" data-q>
              <legend>When will you read?</legend>
              <div className="sky">
                <div className="sky-scene" aria-hidden="true"><span className="sky-stars" /><span className="sky-sun" /><span className="sky-hill" /></div>
                <div className="sky-opts">
                  {Object.entries(HOURS).map(([k, v]) => (
                    <label key={k} className={`sky-opt sky-${k}`}>
                      <input type="radio" name="hour" value={k} defaultChecked={k === o.hour} required />
                      <span><b>{v.label}</b><small>{v.line}</small></span>
                    </label>
                  ))}
                </div>
              </div>
            </fieldset>

            <fieldset className="q q-path" data-q>
              <legend>What is it for?</legend>
              <div className="opts">
                {Object.entries(PATHWAYS).map(([k, v]) => (
                  <label key={k} className="opt">
                    <input type="radio" name="pathway" value={k} defaultChecked={k === (o.pathway ?? appPathway)} required />
                    <span><b>{v.label}</b><small>{v.line}</small></span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="arrival-actions arrival-actions--sticky"><Link className="btn btn--ghost" href="/dashboard/welcome?step=school">Back</Link><button className="btn btn--gold" type="submit" data-quiz-submit>Make my plan</button></div>
          </form>
        ) : null}

        {step === "plan" && course && o.rhythm ? (() => {
          const plan = planFor(o.rhythm);
          return (
            <section className="arrival-card arrival-card--wide reveal" aria-labelledby="p-h">
              <h1 id="p-h" className="arrival-h">Here&apos;s your path, {first}.</h1>
              <p className="arrival-lede">{RHYTHMS[o.rhythm].label}, {HOURS[o.hour ?? "day"].label.toLowerCase()}. {PATHWAYS[o.pathway ?? "personal"].line}</p>
              <ol className="arrival-plan plan-draw">
                <li><span className="when">This week</span><span className="what"><b>Letter 1:</b> {authoredLessonTitle(course.slug, 0, lessons[0]?.title ?? "").split(" — ")[0]}</span></li>
                <li><span className="when">{fmt(plan.firstSeal)}</span><span className="what"><b>Your first wax seal</b>, for finishing Module I</span></li>
                <li><span className="when">{fmt(plan.firstCourseDone)}</span><span className="what"><b>{course.title}</b> finished: {lessons.length} letters, {course.estimatedHours} hours</span></li>
                <li><span className="when">{fmt(plan.diplomaBy)}</span><span className="what"><b>Your {school?.shortName} diploma</b>, all {school?.courseCount ?? 8} courses at this pace</span></li>
              </ol>
              <p className="arrival-note">Dates follow the pace you chose. Go faster or slower whenever you like, and the plan moves with you.</p>
              <div className="arrival-actions arrival-actions--sticky"><Link className="btn btn--ghost" href="/dashboard/welcome?step=rhythm">Change</Link><Link className="btn btn--gold" href="/dashboard/welcome?step=letter">Open my first letter</Link></div>
            </section>
          );
        })() : null}

        {step === "letter" ? (
          course ? <FirstLetter course={course} lessonsCount={lessons.length} first={first} enrolled={enrolled} askedAt={asked?.createdAt ?? null} c={c} checkout={checkoutReady() && !!priceFor(course)} courseCount={school?.courseCount ?? 8} schoolName={school?.shortName ?? ""} free={free} /> : (
            <section className="arrival-card reveal"><h1 className="arrival-h">This school&apos;s first letter is still being written.</h1><p className="arrival-lede">Choose another school for now, or go to your Study.</p><div className="arrival-actions"><Link className="btn btn--ghost" href="/dashboard/welcome?step=school">Choose again</Link><Link className="btn btn--gold" href="/dashboard">My Study</Link></div></section>
          )
        ) : null}
      </main>
    </div>
  );
}

function FounderPortrait({ photo, video, name }: { photo: string; video: string; name: string }) {
  return (
    <figure className="founder-portrait">
      {video ? (
        <video className="portrait-media" src={video} poster={photo || undefined} controls playsInline preload="metadata" aria-label={`A welcome from ${name}`} />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img className="portrait-media" src={photo} alt={name} />
      )}
      <figcaption>{video ? "A welcome from " : ""}{name}, Founder</figcaption>
    </figure>
  );
}

const money = (v: string) => { const n = Number(v.replace(/[^0-9.]/g, "")); return Number.isFinite(n) && n > 0 ? n : null; };

/** Tuition, set out plainly. Opened on request rather than left at the foot of the letter. */
function Tuition({ c, courseCount, schoolName }: { c: Copy; courseCount: number; schoolName: string }) {
  const one = c("tuition.course"), all = c("tuition.school");
  const a = money(one), b = money(all);
  const saving = a && b && a * courseCount > b ? `$${(a * courseCount - b).toLocaleString("en-US")}` : null;
  return (
    <details className="tuition">
      <summary><span>See tuition</span><span className="tu-from">from {one} a course</span></summary>
      <div className="tu-body">
        <table className="tu-table">
          <thead><tr><th scope="col">Choose</th><th scope="col">Tuition</th></tr></thead>
          <tbody>
            <tr><th scope="row">One course<small>Begin with your first course and go on from there</small></th><td>{one}</td></tr>
            <tr className="tu-best"><th scope="row">The whole school<small>All {courseCount} courses of {schoolName || "your school"}{saving ? `, ${saving} less than one at a time` : ""}</small></th><td>{all}</td></tr>
          </tbody>
        </table>
        <p className="tu-inc"><b>Every course includes</b> each lesson letter in full, its lecture, the examination, a mentor who reads and answers what you write, and a place in the diploma register.</p>
        <p className="tu-pay">{c("tuition.pay")} {c("tuition.refunds")}</p>
      </div>
    </details>
  );
}

type FirstCourse = NonNullable<Awaited<ReturnType<typeof firstCourseOf>>>;
function FirstLetter({ course, lessonsCount, first, enrolled, askedAt, c, checkout, courseCount, schoolName, free }: { course: FirstCourse; lessonsCount: number; first: string; enrolled: boolean; askedAt: Date | null; c: Copy; checkout: boolean; courseCount: number; schoolName: string; free: boolean }) {
  const lesson = course.modules[0]?.lessons[0];
  const content = lesson ? parseLessonContent(authoredLessonContent(course.slug, 0, lesson.content)) : null;
  const title = lesson ? authoredLessonTitle(course.slug, 0, lesson.title) : course.title;
  return (
    <section className="arrival-letter reveal" aria-labelledby="l-h" data-envelope>
      <div className="env-stage" hidden>
        <div className="envelope" aria-hidden="true">
          <div className="env-back" />
          <div className="env-flap" />
          <div className="env-front"><span className="env-to">For {first}</span><span className="env-from">From the Academy of Natural Wellness · {course.title}</span></div>
        </div>
        <button type="button" className="env-seal" aria-label="Break the seal and open your first letter"><span className="wax-mark">A</span><span className="env-cta">Break the seal</span></button>
      </div>
      <Paper as="article" className="letter arrival-openletter" data-pager>
        <LetterHead left="Lesson letter No. 01" right={`${course.title}`} />
        <div data-pager-source>
          <h1 id="l-h">{title.split(" — ")[0]}</h1>
          {title.includes(" — ") ? <p className="sub">{title.split(" — ")[1]}</p> : null}
          {content ? (
            <LetterBody content={content} intro={lesson?.letterIntro} salutation={`Dear ${first},`} limit={2} />
          ) : (
            <div className="body"><p className="salute">Dear {first},</p>{(lesson?.letterIntro ?? "Your first letter is waiting for you inside the course.").split("\n").filter(Boolean).slice(0, 3).map((p, i) => <p key={i}>{p}</p>)}</div>
          )}
          <div className="task">
            <h2>THE REST OF THIS LETTER</h2>
            <p>{free ? <>The whole of this letter, its lecture and its three questions are open to you now, free. Your mentor&apos;s replies and Letters 2 to {lessonsCount} come with {course.title}.</> : <>The whole letter, its lecture in full, the examination and your mentor&apos;s reply are inside {course.title}: {lessonsCount} letters in all.</>}</p>
          </div>
        </div>
        <div data-pager-mount hidden />
      </Paper>

      <div className="arrival-card arrival-next">
        {enrolled ? (
          <>
            <h2 className="arrival-h2">Your course is open.</h2>
            <form action={openFirstCourse} className="arrival-actions"><button className="btn btn--gold" type="submit">Read the whole letter</button></form>
          </>
        ) : free ? (
          <>
            <h2 className="arrival-h2">The whole letter is yours, free.</h2>
            <p className="arrival-lede">Read all of Letter 1, hear its lecture and take its three questions now. Enrol in {course.title} whenever you&apos;re ready for Letter 2.</p>
            <form action={readFreeLetter} className="arrival-actions"><button className="btn btn--gold" type="submit">Read the whole letter</button></form>
            {askedAt ? <p className="arrival-note">You&apos;ve also asked the Registrar to open {course.title}.</p> : null}
            <Tuition c={c} courseCount={courseCount} schoolName={schoolName} />
          </>
        ) : askedAt ? (
          <>
            <h2 className="arrival-h2">Your first course is requested.</h2>
            <p className="arrival-lede">{c("welcome.registrarLine")}</p>
            <div className="arrival-actions"><Link className="btn btn--gold" href="/dashboard">Go to my Study</Link></div>
            <Tuition c={c} courseCount={courseCount} schoolName={schoolName} />
          </>
        ) : (
          <>
            <h2 className="arrival-h2">Ready for the whole letter?</h2>
            <p className="arrival-lede">{checkout ? `Enrol in ${course.title} and the rest of this letter opens at once.` : c("welcome.registrarLine")}</p>
            {checkout ? (
              <div className="arrival-actions"><Link className="btn btn--gold" href={`/dashboard/courses/${course.slug}`}>Enrol in {course.title}</Link></div>
            ) : (
              <form action={openFirstCourse} className="arrival-actions"><button className="btn btn--gold" type="submit">Ask the Registrar to open {course.title}</button><Link className="btn btn--ghost" href="/dashboard/courses">All courses</Link></form>
            )}
            <Tuition c={c} courseCount={courseCount} schoolName={schoolName} />
          </>
        )}
        <p className="arrival-scope">{c("lesson.scope")}</p>
      </div>
    </section>
  );
}
