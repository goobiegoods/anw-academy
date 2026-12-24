import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getCopy } from "@/lib/copy";
import { flagsFor } from "@/lib/flags";
import { getSchools } from "@/lib/schools";
import { parseLessonContent, type ReflectionCard } from "@/lib/lesson-types";
import { lectureSource } from "@/lib/lectures";
import { mentorOf } from "@/lib/study";
import { plateSvg } from "@/lib/world/botanical";
import LetterBody from "@/components/letters/LetterBody";
import LecturePlayer from "@/components/letters/LecturePlayer";
import WriteBack from "@/components/letters/WriteBack";
import LessonExam from "@/components/letters/LessonExam";
import { Paper, Placeholderish } from "@/components/ds";
import "@/components/letters/letter.css";
import { parseAnwLesson } from "@/lib/anw-lesson/server";
import { anwLessonContext } from "@/lib/anw-lesson/context";
import AnwLessonWorkspace from "@/components/anw-lesson/Workspace";
import { authoredLessonContent, authoredLessonTitle, authoredModuleTitle } from "@/lib/authored-overlay";
import { freeLetterOpen } from "@/lib/free-letter";

export default async function LessonLetterPage({ params }: { params: Promise<{ slug: string; lessonId: string }> }) {
  const { slug, lessonId } = await params;
  const [course, user] = await Promise.all([
    prisma.course.findUnique({ where: { slug }, include: { school: true, modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true, moduleId: true } } } } } }),
    getCurrentUser(),
  ]);
  if (!course) notFound();
  if (!user) redirect("/login");
  const ordered = course.modules.flatMap((m) => m.lessons);
  const idx = ordered.findIndex((l) => l.id === lessonId);
  if (idx === -1) notFound();
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: user.id, courseId: course.id } } });
  const enrolledHere = !!enrollment && ["active", "completed"].includes(enrollment.status);
  /* Letter 1 may be open free for an accepted student (switch: arrival.freeFirstLetter). */
  const freeLetter = !enrolledHere && idx === 0 && (await freeLetterOpen(user.id, lessonId));
  if (!enrolledHere && !freeLetter) redirect(`/dashboard/courses/${slug}`);
  const doneIds = new Set((await prisma.lessonProgress.findMany({ where: { userId: user.id, completed: true, lessonId: { in: ordered.map((l) => l.id) } }, select: { lessonId: true } })).map((p) => p.lessonId));
  const firstOpen = ordered.findIndex((l) => !doneIds.has(l.id));
  const reachable = firstOpen === -1 ? ordered.length - 1 : firstOpen;
  if (idx > reachable) redirect(`/dashboard/courses/${slug}/lessons/${ordered[reachable].id}`);

  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });

  /* Lessons written to the ANW lesson standard open in the lesson workspace. */
  const anwDoc = lesson ? parseAnwLesson(lesson.content) : null;
  if (lesson && anwDoc) {
    const school = (await getSchools()).find((s) => s.id === course.schoolId);
    const ctx = await anwLessonContext({
      userId: user.id, lessonId, doc: anwDoc, slug, studentName: user.name,
      courseTitle: course.title, courseLabel: `Course ${school?.catalogueNo ?? ""}.${course.order}`,
      ordered, doneIds, reachable,
    });
    return <AnwLessonWorkspace ctx={ctx} />;
  }

  /* Authored course prose (prisma/curriculum/authored) replaces generated cards. */
  const content = lesson ? parseLessonContent(authoredLessonContent(slug, idx, lesson.content)) : null;
  if (!lesson || !content) notFound();
  const mod = course.modules.find((m) => m.id === lesson.moduleId)!;
  const modIdx = course.modules.indexOf(mod);

  const [c, flags, schools, mentor, lecture, assignments, plate] = await Promise.all([
    getCopy(), flagsFor(user), getSchools(), mentorOf(user.id),
    prisma.lecture.findFirst({ where: { lessonId, published: true }, orderBy: { createdAt: "desc" }, include: { progress: { where: { userId: user.id } } } }),
    prisma.assignment.findMany({ where: { courseId: course.id } }),
    prisma.collectible.findFirst({ where: { sourceType: "lesson", sourceId: lessonId } }),
  ]);
  const school = schools.find((s) => s.id === course.schoolId);
  const assignment = assignments.find((a) => a.lessonId === lessonId) ?? assignments.find((a) => a.moduleId === mod.id) ?? assignments.find((a) => a.title.startsWith(mod.title)) ?? assignments[modIdx] ?? null;
  const submission = assignment ? await prisma.assignmentSubmission.findFirst({ where: { assignmentId: assignment.id, userId: user.id }, orderBy: { submittedAt: "desc" } }) : null;
  const mentorNote = flags["mentor.margin"]
    ? await prisma.marginNote.findFirst({ where: { submission: { userId: user.id, assignment: { courseId: course.id } } }, orderBy: { createdAt: "desc" }, include: { author: { select: { name: true } } } })
    : null;
  const pool = (content.cards.find((x) => x.type === "reflection") as ReflectionCard | undefined)?.quizQuestions ?? [];
  const done = doneIds.has(lessonId);
  const next = ordered[idx + 1];
  const nextHref = next ? `/dashboard/courses/${slug}/lessons/${next.id}` : null;
  const lessonTitle = authoredLessonTitle(slug, idx, lesson.title);
  const moduleTitle = authoredModuleTitle(slug, modIdx, mod.title);
  const titleMain = lessonTitle.split(" — ")[0];
  const titleSub = lessonTitle.includes(" — ") ? lessonTitle.split(" — ")[1] : `Module ${["I", "II", "III", "IV", "V", "VI"][modIdx] ?? modIdx + 1}, ${moduleTitle}`;
  const src = lectureSource(lecture, lesson.videoUrl);
  const firstName = user.name.split(" ")[0];

  return (
    <div className="lesson-page" style={{ minHeight: "100%", background: "radial-gradient(120% 60% at 50% 0%, #1a2b22 0%, var(--night) 60%)" }}>
      <header className="top">
        <Link className="back" href="/dashboard"><span aria-hidden="true">←</span> <span>Your Study</span></Link>
        <span className="crumbs">School {school?.numeral} · {course.title}</span>
        <span className="typed faint">{done ? "Finished" : "Open"}</span>
      </header>

      <div className="layout">
        <nav className="folder" aria-labelledby="folder-h">
          <div className="typed eyebrow">Your course folder</div>
          <h2 id="folder-h">{course.title}</h2>
          <ol className="tabs">
            {ordered.map((l, i) => {
              const state = l.id === lessonId ? "OPEN" : doneIds.has(l.id) ? "FINISHED" : i <= reachable ? "WAITING" : "SEALED";
              const sealed = state === "SEALED";
              return (
                <li key={l.id}>
                  {sealed ? (
                    <span className="sealed" style={{ display: "grid", gridTemplateColumns: "30px 1fr", gap: 8, padding: "10px 12px", minHeight: 44, background: "#2a3a30", color: "var(--on-night-muted)", fontSize: "1rem", lineHeight: 1.2 }}><span className="no">{String(i + 1).padStart(2, "0")}</span><span>{authoredLessonTitle(slug, i, l.title).split(" — ")[0]}<span className="st">SEALED</span></span></span>
                  ) : (
                    <Link href={`/dashboard/courses/${slug}/lessons/${l.id}`} aria-current={l.id === lessonId ? "page" : undefined}><span className="no">{String(i + 1).padStart(2, "0")}</span><span>{authoredLessonTitle(slug, i, l.title).split(" — ")[0]}<span className="st">{state}</span></span></Link>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="faint" style={{ fontSize: ".98rem", marginTop: 16 }}>Each letter opens when you&apos;ve finished the one before.</p>
        </nav>

        <main id="letter">
          <Paper as="article" className="letter" aria-labelledby="lt">
            <div className="lhead"><span>LESSON LETTER No. {String(idx + 1).padStart(2, "0")}</span><span>COURSE {school?.catalogueNo}.{course.order} · MODULE {["I", "II", "III", "IV", "V", "VI"][modIdx]}, {moduleTitle.toUpperCase()}</span></div>
            <div className="double-rule" style={{ marginTop: 14 }} />
            <h1 id="lt">{titleMain}</h1>
            <p className="sub">{titleSub}</p>
            <LecturePlayer lectureId={lecture?.id ?? null} title={lecture?.title ?? titleMain} meta={src.kind === "live" ? "Lecture · live" : "Lecture in full · recorded"} source={src} resumeAt={lecture?.progress[0]?.positionSec ?? 0} durationSec={lecture?.durationSec} />
            <LetterBody
              content={content}
              intro={lesson.letterIntro}
              salutation={`Dear ${firstName},`}
              printedNotes={lesson.printedNotes}
              mentorNote={mentorNote ? { who: `${mentorNote.author.name} · ${mentorNote.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`, body: mentorNote.body } : null}
            />
            <div className="body"><p className="scope">{c("lesson.scope")}</p></div>
          </Paper>

          <div className="after">
            {assignment && freeLetter ? (
              <section className="panel panel-pad" aria-labelledby="free-h">
                <div className="typed eyebrow">Letter 1 · free</div>
                <h2 id="free-h" className="h3" style={{ fontSize: "1.4rem", margin: "8px 0" }}>Your mentor reads your letters once you&apos;re enrolled</h2>
                <p className="muted" style={{ fontSize: "1.04rem" }}>Finish this letter and its three questions now. When you enrol in {course.title}, write back and your mentor will answer.</p>
                <a className="btn btn--ink btn--small" href={`/dashboard/courses/${slug}`}>Enrol in {course.title}</a>
              </section>
            ) : assignment ? (
              <WriteBack assignmentId={assignment.id} title={assignment.title} prompt={assignment.prompt} existing={submission ? { id: submission.id, status: submission.status, content: submission.content, feedback: submission.feedback } : null} replyDays={c("mentor.replyDays")} mentorName={mentor?.name ?? null} />
            ) : null}
            <div className="exam-finish">
              <section className="panel panel-pad" aria-labelledby="ex-h">
                <div className="typed eyebrow">Examination · this letter</div>
                <h2 id="ex-h" className="h3" style={{ fontSize: "1.5rem", margin: "8px 0" }}>{done ? "Passed" : "Three questions"}</h2>
                {!done ? <p className="muted" style={{ fontSize: "1.04rem" }}>Take them when you&apos;re ready. If it doesn&apos;t go well, read the letter again and try once more.</p> : null}
                {enrollment?.status === "active" || freeLetter || done ? (
                  <LessonExam lessonId={lessonId} pool={pool} done={done} nextHref={nextHref} plateSvgs={plate ? { [plate.artKey]: plateSvg(plate.artKey) } : {}} />
                ) : <p className="muted">This course is complete.</p>}
              </section>
              {flags["collection"] && plate ? (
                <section className="panel panel-pad sealed-plate" aria-labelledby="pl-h">
                  {done ? (
                    <figure className="plate" style={{ margin: 0 }}><span className="plate-no">No. {String(idx + 1).padStart(2, "0")}</span><span dangerouslySetInnerHTML={{ __html: plateSvg(plate.artKey) }} /><figcaption className="plate-name">{plate.latinName || plate.title}</figcaption></figure>
                  ) : (
                    <div className="plate" aria-hidden="true"><span className="plate-no">No. {String(idx + 1).padStart(2, "0")}</span><div style={{ display: "grid", placeItems: "center", color: "#a8987a", fontSize: "2rem", fontStyle: "italic" }}>?</div><span className="plate-name" style={{ color: "#8a7a5c" }}>pressed on finishing</span></div>
                  )}
                  <div>
                    <div className="typed eyebrow">{done ? "Pressed" : "When you finish"}</div>
                    <h2 id="pl-h" style={{ fontSize: "1.35rem", margin: "8px 0 6px" }}>{done ? (plate.latinName || plate.title) : "A plate is pressed"}</h2>
                    <p className="muted" style={{ fontSize: "1.02rem", margin: 0 }}>{done ? "It's on the shelf in your Study." : "It goes on the shelf in your Study. You'll see which plant when it's yours."}</p>
                  </div>
                </section>
              ) : null}
            </div>
            <p className="faint" style={{ fontSize: ".95rem" }}>Questions about this letter? <Link href={`/dashboard/ai-tutor?question=${encodeURIComponent(`About "${titleMain}": `)}`}>Ask Scholar</Link>, or write to {mentor?.name ?? "your mentor"} above. Mentors usually reply within <Placeholderish text={c("mentor.replyDays")} />.</p>
          </div>
        </main>
        <div className="spacer" aria-hidden="true" />
      </div>
    </div>
  );
}
