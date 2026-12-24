import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getCopy } from "@/lib/copy";
import { flagsFor } from "@/lib/flags";
import { getSchools } from "@/lib/schools";
import { studyPosition, latestReturnedLetter, mentorOf } from "@/lib/study";
import { shelfFor } from "@/lib/collection";
import { CAMERAS, placeholderPresence, look } from "@/lib/world/scene";
import SceneStage from "@/components/world/SceneStage";
import HourLine from "@/components/site/HourLine";
import { Paper, Plate, WaxSeal, ButtonLink, LinkArrow, Placeholderish } from "@/components/ds";
import { getOnboarding, arrivalSteps, firstCourseOf, RHYTHMS } from "@/lib/onboarding";
import { freeLetterOpen } from "@/lib/free-letter";
import "@/components/study/study.css";
import "@/components/onboarding/arrival.css";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const fmtTime = (d: Date) => d.toLocaleString("en-GB", { weekday: "long", hour: "numeric", minute: "2-digit" });

export default async function StudyPage({ searchParams }: { searchParams: Promise<{ arrived?: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const [c, flags, schools, pos, letter, mentor, shelf, onboarding, lessonsDone, sp] = await Promise.all([
    getCopy(), flagsFor(user), getSchools(), studyPosition(user.id), latestReturnedLetter(user.id), mentorOf(user.id), shelfFor(user.id),
    getOnboarding(user.id), prisma.lessonProgress.count({ where: { userId: user.id, completed: true } }), searchParams,
  ]);
  /* A new student arrives through the welcome steps first (they can skip them). */
  if (!pos && !onboarding.completedAt && user.role === "STUDENT") redirect("/dashboard/welcome");
  /* Letter 1, free for an accepted student (switch arrival.freeFirstLetter), until they enrol. */
  const freeCourse = !pos && onboarding.schoolSlug ? await firstCourseOf(onboarding.schoolSlug) : null;
  const freeLesson = freeCourse?.modules[0]?.lessons[0] ?? null;
  const freeHref = freeCourse && freeLesson && (await freeLetterOpen(user.id, freeLesson.id)) ? `/dashboard/courses/${freeCourse.slug}/lessons/${freeLesson.id}` : null;
  const steps = arrivalSteps(onboarding, { enrolled: !!pos, firstLessonDone: lessonsDone > 0, firstLessonHref: pos?.next ? `/dashboard/courses/${pos.course.slug}/lessons/${pos.next.id}` : freeHref });
  const stepsDone = steps.filter((x) => x.done).length;
  const nextStep = steps.find((x) => !x.done);
  const arriving = lessonsDone === 0;
  const chosenSchool = schools.find((s) => s.slug === onboarding.schoolSlug);
  const first = user.name.split(" ")[0];
  const [lecture, nextEvent, circle, accepted] = await Promise.all([
    pos?.next ? prisma.lecture.findFirst({ where: { lessonId: pos.next.id, published: true }, include: { progress: { where: { userId: user.id } } } }) : null,
    flags["lectures.live"] ? prisma.event.findFirst({ where: { kind: "lecture", published: true, startsAt: { gte: new Date() } }, orderBy: { startsAt: "asc" } }) : null,
    flags["community.circles"] ? prisma.studyCircle.findFirst({ where: { open: true, ...(pos ? { schoolId: pos.school.id } : {}) }, include: { _count: { select: { members: true } }, members: { where: { userId: user.id } } } }) : null,
    pos ? null : prisma.application.findFirst({ where: { email: user.email, status: "ACCEPTED" } }),
  ]);
  const presence = placeholderPresence("reading-room");
  const school = pos ? schools.find((s) => s.id === pos.school.id) : null;
  const plates = shelf.filter((s) => s.kind === "plate");
  const seals = shelf.filter((s) => s.kind === "seal");
  const shelfShow = [...plates.slice(-4)];
  const lastSeal = seals.at(-1);
  const pct = lecture?.progress[0]?.positionSec && lecture.durationSec ? Math.min(100, Math.round((lecture.progress[0].positionSec / lecture.durationSec) * 100)) : 0;
  const hours = { dawn: "You're up early. The mist is still on the pond.", day: "The glasshouse doors are open. Your letter is where you left it.", dusk: "The lanterns are lit in the garden. A good hour for reading.", night: "It's late, and the Reading Room is still open. Don't stay up too long." };

  return (
    <div>
      <header className="window">
        <div aria-hidden="true">
          <SceneStage scene="campus" camera={CAMERAS.campusWindow} schools={schools} interactive={false} label="Your window on the garden" />
        </div>
        <div className="mullions" aria-hidden="true" />
        <div className="greet">
          <div className="typed eyebrow">Your Study{school ? ` · School ${school.numeral}, ${school.shortName}` : ""}</div>
          <h1 style={{ marginTop: 12 }}>{arriving ? "Welcome" : "Welcome back"}, <em>{first}.</em></h1>
          <HourLine lines={hours} />
        </div>
      </header>

      {sp.arrived ? (
        <div role="status" className="wrap" style={{ maxWidth: 1100, margin: "18px auto 0", padding: "12px 18px", border: "1px solid rgba(217,181,101,.4)", background: "rgba(217,181,101,.08)" }}>
          <strong style={{ fontWeight: 500 }}>You&apos;ve arrived, {first}.</strong> {user.studentId ? <>Your name is in the register as student <span style={{ fontFamily: "var(--f-typed)", letterSpacing: ".06em", color: "var(--gold-light)" }}>{user.studentId}</span>. </> : null}Your plan is saved and your first course is requested. {c("welcome.registrarLine")}
        </div>
      ) : null}
      <main className="desk" id="desk">
        <div className="col">
          {pos?.next ? (
            <section aria-labelledby="desk-h">
              <div className="label-row"><h2 id="desk-h">On your desk</h2><span className="typed faint">{pos.course.title} · Letter {pos.next.index + 1} of {pos.lessons.length}</span></div>
              <Paper as="article" className="lesson-letter">
                <div className="letter-head"><span>SCHOOL {school?.numeral} · {pos.course.title.toUpperCase()}</span><span>LESSON LETTER No. {String(pos.next.index + 1).padStart(2, "0")}</span></div>
                <div>
                  <h3>{pos.next.title.split(" — ")[0]}</h3>
                  {pos.next.title.includes(" — ") ? <p className="sub">{pos.next.title.split(" — ")[1]}</p> : <p className="sub">Module {ROMAN[pos.next.moduleIndex]} · {pos.next.moduleTitle}</p>}
                  <p style={{ fontSize: "1.1rem", color: "var(--on-paper-muted)" }}>{pos.next.letterIntro ? pos.next.letterIntro.split("\n")[0] : `Module ${ROMAN[pos.next.moduleIndex]}, ${pos.next.moduleTitle}. Read the letter, listen to the lecture, and write back when you're ready.`}</p>
                  <div className="row" style={{ marginTop: 20 }}>
                    <ButtonLink href={`/dashboard/courses/${pos.course.slug}/lessons/${pos.next.id}`} variant="ink">Open the letter</ButtonLink>
                    <span className="typed faint">{pos.doneInCourse} of {pos.lessons.length} finished</span>
                  </div>
                </div>
                <div className="deck" aria-label="The lecture for this letter">
                  <span className="typed" style={{ color: "var(--gold)", fontSize: 10 }}>Lecture in full</span>
                  <div className="reels" aria-hidden="true"><span className="reel" /><span className="reel" /></div>
                  <div className="meter"><i style={{ width: `${pct}%` }} /></div>
                  <span className="typed faint" style={{ fontSize: 10 }}>{lecture ? (lecture.mediaUrl ? (pct ? `${pct}% heard` : "Not started") : "Recording to follow") : "No lecture yet"}</span>
                </div>
              </Paper>
            </section>
          ) : pos ? (
            <section className="card"><div className="typed eyebrow">Your courses</div><h3>Every letter in your courses is finished.</h3><p>Choose your next course, or sit the examination.</p><LinkArrow href="/dashboard/courses">Lesson letters</LinkArrow></section>
          ) : freeHref && lessonsDone === 0 && freeCourse && freeLesson ? (
            <section aria-labelledby="desk-h">
              <div className="label-row"><h2 id="desk-h">On your desk</h2><span className="typed faint">{freeCourse.title} · Letter 1 · free</span></div>
              <Paper as="article" className="lesson-letter">
                <div className="letter-head"><span>{freeCourse.title.toUpperCase()}</span><span>LESSON LETTER No. 01</span></div>
                <div>
                  <h3>{freeLesson.title.split(" — ")[0]}</h3>
                  <p style={{ fontSize: "1.1rem", color: "var(--on-paper-muted)" }}>Your first letter is open to you, free: the whole letter, its lecture and its three questions. Enrol in {freeCourse.title} whenever you&apos;re ready for Letter 2.</p>
                  <div className="row" style={{ marginTop: 20 }}>
                    <ButtonLink href={freeHref} variant="ink">Open the letter</ButtonLink>
                  </div>
                </div>
              </Paper>
            </section>
          ) : (
            <Paper className="paper-pad">
              <div className="typed" style={{ color: "var(--copper-deep)" }}>{onboarding.enrolRequestedAt ? "Your first course is on its way" : accepted ? "Your place is confirmed" : "Welcome to the Academy"}</div>
              <h2 className="h3" style={{ margin: "10px 0" }}>{onboarding.enrolRequestedAt ? `The Registrar has your request, ${first}.` : accepted ? `We're glad you're here, ${first}.` : "Choose your first course"}</h2>
              <p className="muted">{onboarding.enrolRequestedAt ? c("welcome.registrarLine") : accepted ? `Your application to ${accepted.schoolInterest} was accepted. Choose your first course and your first lesson letter will be waiting on this desk.` : "When you're enrolled in a course, your lesson letter will be waiting here."}</p>
              {onboarding.enrolRequestedAt ? (
                <div className="row" style={{ gap: 12, flexWrap: "wrap" }}>
                  <ButtonLink href="/dashboard/welcome?step=letter" variant="ink">Read the opening again</ButtonLink>
                  <ButtonLink href="/dashboard/reading-room" variant="ghost" style={{ color: "var(--copper-deep)" }}>Visit the Reading Room</ButtonLink>
                </div>
              ) : (
                <ButtonLink href={onboarding.schoolSlug ? "/dashboard/welcome?step=letter" : "/dashboard/welcome?step=school"} variant="ink">{onboarding.schoolSlug ? "Open my first course" : "Choose my school"}</ButtonLink>
              )}
            </Paper>
          )}

          {letter ? (
            <section id="letters" aria-labelledby="letters-h">
              <div className="label-row"><h2 id="letters-h">A letter has come back</h2><LinkArrow href="/dashboard/letters">All letters</LinkArrow></div>
              <article className="envelope">
                <div className="flap" aria-hidden="true"><span className="wax">A</span></div>
                <div>
                  <div className="typed" style={{ color: "var(--on-paper-faint)" }}>From {letter.reviewedById && mentor ? mentor.name : "your mentor"} · on {letter.assignment.title.replace(/: your letter back$/, "")}</div>
                  <p style={{ margin: "8px 0 0" }}><q>{letter.feedback}</q></p>
                </div>
                <ButtonLink href={`/dashboard/letters/${letter.id}`} variant="ink" small>Read it</ButtonLink>
              </article>
            </section>
          ) : null}

          {flags["collection"] ? (
            <section id="collection" aria-labelledby="col-h">
              <div className="label-row"><h2 id="col-h">Your collection</h2><span className="typed faint">{plates.length} plates · {seals.length} seals</span></div>
              <div className="shelf">
                <div className="items">
                  {shelfShow.map((p) => <Plate key={p.key} artKey={p.artKey} latin={p.latinName} title={p.title} />)}
                  {lastSeal ? <div className="seal-slot"><WaxSeal mark={lastSeal.title.match(/Module (\w+)/)?.[1] ?? "I"} title={lastSeal.title} />{lastSeal.title.split(" · ")[0].toUpperCase()}<br />SEALED</div> : null}
                  <Plate earned={false} no={`No. ${String(plates.length + 1).padStart(2, "0")}`} />
                </div>
              </div>
              <p className="faint" style={{ fontSize: "1rem", margin: "12px 0 0" }}>A pressed plate for each lesson you finish, and a wax seal for each module. They are yours to keep. <Link href="/dashboard/collection">See them all</Link></p>
            </section>
          ) : null}
        </div>

        <div className="col">
          {arriving ? (
            <section className="card" aria-labelledby="arr-h">
              <div className="typed eyebrow">Your arrival · {stepsDone} of {steps.length}</div>
              <h3 id="arr-h">{nextStep ? `Next: ${nextStep.label.toLowerCase()}` : "You've arrived"}</h3>
              <div className="arrival-meter" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={stepsDone} aria-label="Arrival progress"><i style={{ width: `${(stepsDone / steps.length) * 100}%` }} /></div>
              <ol className="arrival-list">
                {steps.map((x) => (
                  <li key={x.key} className={x.done ? "done" : x === nextStep ? "next" : ""}>
                    <span className="tick" aria-hidden="true">{x.done ? "✓" : ""}</span>
                    <span className="t">{x.label}{x.done ? <span className="sr"> (done)</span> : null}</span>
                    {!x.done && x === nextStep && !(x.key === "enrol" && onboarding.enrolRequestedAt) ? <Link href={x.href}>{x.cta}</Link> : null}
                    {!x.done && x.key === "enrol" && onboarding.enrolRequestedAt ? <span className="typed faint" style={{ fontSize: 11 }}>Requested</span> : null}
                  </li>
                ))}
              </ol>
              {chosenSchool && onboarding.rhythm ? <p className="faint" style={{ fontSize: ".95rem", margin: "12px 0 0" }}>{chosenSchool.shortName} · {RHYTHMS[onboarding.rhythm].label.toLowerCase()}. <Link href="/dashboard/welcome?step=plan">Your plan</Link></p> : null}
            </section>
          ) : null}

          <section className="card" aria-labelledby="rr-h">
            <div className="typed eyebrow">In the Reading Room</div>
            <h3 id="rr-h">There&apos;s a seat by the window</h3>
            <div className="presence-room" aria-hidden="true">
              {presence.people.slice(0, 6).map((p) => <span key={p.id} style={{ background: look(p.seed).coat }} />)}
              <span style={{ background: "transparent", border: "1px dashed rgba(217,181,101,.5)" }} />
            </div>
            <p>{flags["presence.live"] ? "See who is studying now." : "Live presence opens soon. Then you'll see who is studying now, and where."}</p>
            <LinkArrow href="/dashboard/reading-room">Go and sit down</LinkArrow>
          </section>

          {flags["lectures.live"] ? (
            <section className="card" aria-labelledby="lec-h">
              <div className="typed eyebrow">{nextEvent ? `Evening lecture · ${nextEvent.startsAt.toLocaleDateString("en-GB", { weekday: "long" })}` : "Evening lectures"}</div>
              <h3 id="lec-h">{nextEvent ? nextEvent.title.replace(/^Evening lecture: /, "") : "None scheduled yet"}</h3>
              <p>{nextEvent ? <>Given live {nextEvent.placeKey === "reading-room" ? "in the Reading Room" : "in the garden"}, {fmtTime(nextEvent.startsAt)}. If you can&apos;t come, it will be in the archive the next morning.</> : <>The next lecture will be posted here. Usual time: <Placeholderish text={c("lecture.defaultTime")} />.</>}</p>
              <LinkArrow href="/dashboard/lectures">The archive</LinkArrow>
            </section>
          ) : null}

          {pos && school ? (
            <section className="card" aria-labelledby="dip-h">
              <div className="typed eyebrow">Toward your diploma</div>
              <h3 id="dip-h">{school.shortName}</h3>
              <div className="path" role="img" aria-label={`${pos.schoolDone} of ${pos.schoolCourses} courses complete`} style={{ gridTemplateColumns: `repeat(${Math.max(pos.schoolCourses, 1)}, 1fr)` }}>
                {Array.from({ length: pos.schoolCourses }, (_, i) => <i key={i} className={i < pos.schoolDone ? "done" : i === pos.schoolDone ? "now" : ""} />)}
              </div>
              <p>{pos.schoolDone} of {pos.schoolCourses} courses finished. When you pass the examination, your diploma is entered in the register under its own number.</p>
              <LinkArrow href="/dashboard/certifications">Diploma &amp; register</LinkArrow>
            </section>
          ) : null}

          {circle ? (
            <section className="card" aria-labelledby="circ-h">
              <div className="typed eyebrow">Study circle</div>
              <h3 id="circ-h">{circle.title}</h3>
              <p>{circle.description} {circle.schedule}. {Math.max(0, circle.capacity - circle._count.members)} places left.</p>
              <LinkArrow href="/dashboard/circles">{circle.members.length ? "You're in this circle" : "Ask to join"}</LinkArrow>
            </section>
          ) : null}

          <section className="card" aria-labelledby="sch-h">
            <div className="typed eyebrow">Scholar · study companion</div>
            <h3 id="sch-h" style={{ fontSize: "1.15rem" }}>A question while you read?</h3>
            <form className="ask" action="/dashboard/ai-tutor" method="get">
              <label className="sr" htmlFor="q">Your question</label>
              <input id="q" name="question" placeholder="What does this letter ask of me?" />
              <button className="btn btn--gold btn--small" type="submit">Ask</button>
            </form>
            <p className="faint" style={{ fontSize: ".92rem", margin: "10px 0 0" }}>Scholar answers from the course texts. {mentor ? `${mentor.name} answers` : "Your mentor answers"} everything else.</p>
          </section>
        </div>
      </main>
    </div>
  );
}
