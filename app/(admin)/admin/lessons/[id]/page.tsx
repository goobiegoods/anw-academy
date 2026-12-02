import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { parseLessonContent, CARD_TYPE_LABELS, type LessonCard, type QuizQuestion } from "@/lib/lesson-types";
import { saveLesson, deleteLesson, saveAnwLesson } from "@/lib/office/actions";
import { parseAnwLesson } from "@/lib/anw-lesson/server";
import { PART_IDS } from "@/lib/anw-lesson/logic";
import { PageHead, Card, Flash, Field, Area, Select, Check, Save, Danger, GhostLink } from "@/components/office/ui";

const LABEL: Record<string, string> = { ...CARD_TYPE_LABELS, objectives: "In this letter", hook: "Opening", teaching: "Teaching", deeper: "Going further", quote: "A passage quoted", vocabulary: "Words to know", clinical: "A case to think about", quiz: "Questions along the way", reflection: "The examination" };

function Questions({ p, qs }: { p: string; qs: QuizQuestion[] }) {
  return (
    <>
      {qs.map((q, j) => (
        <div key={j} style={{ borderLeft: "3px solid #e2d6b8", paddingLeft: 14, marginBottom: 14 }}>
          <Area label={`Question ${j + 1}`} name={`${p}.q${j}.q`} defaultValue={q.q} rows={2} />
          <Area label="The four answers, one per line (A, B, C, D)" name={`${p}.q${j}.opts`} defaultValue={q.opts.join("\n")} rows={4} />
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <div style={{ width: 200 }}><Select label="Right answer" name={`${p}.q${j}.correct`} defaultValue={q.correct} options={["a", "b", "c", "d"].map((x) => ({ value: x, label: x.toUpperCase() }))} /></div>
            <div style={{ alignSelf: "end" }}><Check name={`${p}.q${j}.remove`} label="Remove this question" /></div>
          </div>
          <Area label="Why (shown after answering)" name={`${p}.q${j}.explanation`} defaultValue={q.explanation} rows={2} />
        </div>
      ))}
    </>
  );
}

function CardFields({ card, i }: { card: LessonCard; i: number }) {
  const p = `c${i}`;
  const t = (k: string) => (card as Record<string, unknown>)[k] as string | undefined;
  switch (card.type) {
    case "objectives": return <><Field label="Heading" name={`${p}.title`} defaultValue={card.title} /><Area label="What the student will be able to do (one per line)" name={`${p}.items`} defaultValue={card.items.join("\n")} rows={6} /></>;
    case "hook": return <><Field label="Heading" name={`${p}.title`} defaultValue={card.title} /><Field label="Subheading" name={`${p}.subtitle`} defaultValue={card.subtitle} /><Area label="Text (blank line between paragraphs)" name={`${p}.body`} defaultValue={card.body} rows={12} /></>;
    case "teaching": return <><Field label="Heading" name={`${p}.title`} defaultValue={card.title} /><input type="hidden" name={`${p}.part`} value={card.part} /><Area label="Text (blank line between paragraphs)" name={`${p}.body`} defaultValue={card.body} rows={14} /></>;
    case "deeper": return <><Field label="Heading" name={`${p}.title`} defaultValue={card.title} /><Area label="Text" name={`${p}.body`} defaultValue={card.body} rows={12} /></>;
    case "quote": return <><Field label="Heading" name={`${p}.title`} defaultValue={card.title} /><Area label="The passage" name={`${p}.quote`} defaultValue={card.quote} rows={3} /><Field label="Source" name={`${p}.source`} defaultValue={card.source} /><Area label="About the passage" name={`${p}.context`} defaultValue={card.context} rows={6} /></>;
    case "vocabulary": return <><Field label="Heading" name={`${p}.title`} defaultValue={card.title} /><Area label="Words, one per line as Word: meaning" name={`${p}.terms`} defaultValue={card.terms.map((x) => `${x.name}: ${x.definition}`).join("\n")} rows={8} /></>;
    case "clinical": return <><Field label="Heading" name={`${p}.title`} defaultValue={card.title} /><Area label="The case" name={`${p}.scenario`} defaultValue={card.scenario} rows={4} /><Area label="Thinking it through" name={`${p}.body`} defaultValue={card.body} rows={10} /></>;
    case "principle": return <Area label="The one line the letter turns on" name={`${p}.text`} defaultValue={card.text} rows={2} />;
    case "quiz": return <><Field label="Heading" name={`${p}.title`} defaultValue={t("title")} /><Questions p={p} qs={card.questions} /></>;
    case "reflection": return <><Area label="Something to reflect on" name={`${p}.prompt`} defaultValue={card.prompt} rows={3} /><p className="o-muted">Students answer three questions at a time, taken in turn from this list. Keep at least three.</p><Questions p={p} qs={card.quizQuestions} /></>;
  }
}

export default async function LessonEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;
  const lesson = await prisma.lesson.findUnique({ where: { id }, include: { module: { include: { course: { include: { school: true } } } }, lectures: { select: { id: true, title: true } }, _count: { select: { lessonProgress: true } } } });
  if (!lesson) notFound();
  const anw = parseAnwLesson(lesson.content);
  const content = parseLessonContent(lesson.content) ?? { cards: [] };
  const plate = await prisma.collectible.findFirst({ where: { sourceType: "lesson", sourceId: id } });
  const course = lesson.module.course;
  if (anw) {
    const PART_LABEL: Record<string, string> = { letter: "The Professor's Letter", objectives: "Learning Objectives", lecture: "The Lecture", archives: "Academy Archives", laboratory: "Study Laboratory", seminar: "Case Seminar", notebook: "Student's Notebook", examination: "The Examination (frame)" };
    return (
      <div>
        <PageHead eyebrow={`${course.school.name} · ${course.title} · ${lesson.module.title}`} title={lesson.title} actions={<GhostLink href={`/admin/courses/${course.id}#modules`}>The course</GhostLink>}
          lede={`A lesson written to the ANW lesson standard.${lesson._count.lessonProgress ? ` ${lesson._count.lessonProgress} students have studied it; changes reach everyone at once.` : ""}`} />
        <Flash sp={sp} />
        <form action={saveAnwLesson}>
          <input type="hidden" name="id" value={lesson.id} />
          <Card title="The lesson" aside={<Save />}>
            <Field label="Title in the course list" name="title" defaultValue={lesson.title} />
            <Field label="Title on the lesson page" name="meta.title" defaultValue={anw.meta.title} />
            <Field label="Subtitle" name="meta.subtitle" defaultValue={anw.meta.subtitle} />
            <p className="o-muted">In the text below, <code>[[D:2]]</code> places an evidence mark (D, R, T, I or C) that opens reference 2; <code>{"{{proving|provings}}"}</code> places a vocabulary term; <code>«dose|text»</code> marks an annotated phrase. Every claim needs its mark and its line in the lesson&apos;s dossier. See the ANW Lesson Standard.</p>
          </Card>
          {PART_IDS.map((part) => (
            <Card key={part} title={PART_LABEL[part]} aside={<Save />}>
              <Area label="Text (HTML with marks)" name={`section.${part}`} defaultValue={anw.sections[part]} rows={part === "lecture" || part === "archives" ? 28 : 12} mono />
            </Card>
          ))}
          <Card title="Lesson data: timeline, vocabulary, references, exercises, seminar, Scholar notes, written answer" aside={<Save />}>
            <Area label="JSON" name="data" defaultValue={JSON.stringify(anw.data, null, 2)} rows={30} mono hint="Checked before saving: the pass mark, question count and minimum words must agree with the examination." />
          </Card>
          <Card title="The examination: question pool, blueprint and objectives (never sent to students)" aside={<Save />}>
            <Area label="JSON" name="exam" defaultValue={JSON.stringify(anw.exam, null, 2)} rows={30} mono hint="Each question lists its correct option first; the order is shuffled for every paper. Every blueprint slot must name questions in the pool, and every question must list its objectives." />
          </Card>
        </form>
      </div>
    );
  }
  return (
    <div>
      <PageHead eyebrow={`${course.school.name} · ${course.title} · ${lesson.module.title}`} title={lesson.title} actions={<><GhostLink href={`/admin/courses/${course.id}#modules`}>The course</GhostLink></>} lede={lesson._count.lessonProgress ? `${lesson._count.lessonProgress} students have studied this letter. Changes reach everyone at once.` : undefined} />
      <Flash sp={sp} />
      <form action={saveLesson}>
        <input type="hidden" name="id" value={lesson.id} />
        <Card title="The letter" aside={<Save />}>
          <Field label="Title" name="title" defaultValue={lesson.title} hint="Use “Title — subtitle” to show a subtitle under it." />
          <Field label="Order in the module" name="order" type="number" defaultValue={lesson.order} width="200px" />
          <Area label="Opening of the letter (in the school's voice)" name="letterIntro" defaultValue={lesson.letterIntro} rows={6} hint="Shown after “Dear …,”. Blank line between paragraphs." />
          <Area label="Printed notes in the margin (one per line)" name="printedNotes" defaultValue={lesson.printedNotes.join("\n")} rows={3} />
          <Field label="Recording for this letter (YouTube, Vimeo, or an .mp4 / .webm link)" name="videoUrl" defaultValue={lesson.videoUrl} mono hint={<>Or attach a lecture in <Link className="o-office-link" href="/admin/calendar">Lectures &amp; calendar</Link>{lesson.lectures.length ? ` (attached: ${lesson.lectures.map((l) => l.title).join(", ")})` : ""}.</>} />
        </Card>
        {content.cards.map((card, i) => (
          <Card key={i} title={LABEL[card.type] ?? card.type}>
            <input type="hidden" name={`c${i}.type`} value={card.type} />
            <CardFields card={card} i={i} />
            {card.type !== "reflection" ? <Check name={`c${i}.remove`} label="Remove this section" /> : null}
          </Card>
        ))}
        <Card title="Add">
          <Select label="Add to the letter when saving" name="addCard" options={[{ value: "", label: "Nothing" }, { value: "teaching", label: "A new teaching section" }, { value: "question", label: "A new examination question" }]} />
          <Save label="Save the letter" />
        </Card>
      </form>
      <Card title="Its plate">
        {plate ? <p style={{ margin: 0 }}>Finishing this letter presses <em>{plate.latinName ?? plate.title}</em>. <Link className="o-office-link" href={`/admin/collection?course=${course.id}#${plate.key}`}>Change the plate</Link></p> : <p className="o-muted">No plate.</p>}
      </Card>
      {!lesson._count.lessonProgress ? (
        <form action={deleteLesson}><input type="hidden" name="id" value={lesson.id} /><Card title="Remove this letter"><p className="o-muted">No student has studied it yet, so it can be removed.</p><Danger label="Remove the letter" /></Card></form>
      ) : null}
    </div>
  );
}
