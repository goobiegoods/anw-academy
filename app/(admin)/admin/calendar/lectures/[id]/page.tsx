import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { saveLecture, archiveLecture, deleteLecture } from "@/lib/office/actions";
import { PageHead, Card, Flash, Field, Area, Select, Check, Row, Save, Danger, GhostLink } from "@/components/office/ui";

const local = (d: Date | null) => (d ? new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "");

export default async function LectureEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  const [lecture, schools, courses] = await Promise.all([
    isNew ? null : prisma.lecture.findUnique({ where: { id }, include: { _count: { select: { progress: true } } } }),
    prisma.school.findMany({ orderBy: { order: "asc" }, select: { id: true, name: true } }),
    prisma.course.findMany({ orderBy: [{ school: { order: "asc" } }, { order: "asc" }], select: { title: true, modules: { orderBy: { order: "asc" }, select: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true } } } } } }),
  ]);
  if (!isNew && !lecture) notFound();
  const lessonOptions = [{ value: "", label: "Not attached to a letter" }, ...courses.flatMap((c) => c.modules.flatMap((m) => m.lessons.map((l) => ({ value: l.id, label: `${c.title} · ${l.title.split(" — ")[0]}` }))))];
  return (
    <div>
      <PageHead eyebrow="Lectures & calendar" title={lecture?.title ?? "A lecture"} actions={<GhostLink href="/admin/calendar">The calendar</GhostLink>} />
      <Flash sp={sp} />
      <form action={saveLecture}>
        <input type="hidden" name="id" value={lecture?.id ?? ""} />
        <Card title="The lecture">
          <Field label="Title" name="title" defaultValue={lecture?.title} required />
          <Field label="Given by" name="lecturer" defaultValue={lecture?.lecturer} placeholder="[PLACEHOLDER: lecturer]" />
          <Row>
            <Select label="Kind" name="kind" defaultValue={lecture?.kind ?? "live"} options={[{ value: "live", label: "An evening lecture, given live" }, { value: "recorded", label: "A recording (goes straight to the archive)" }]} />
            <Field label="When (for a live lecture)" name="scheduledAt" type="datetime-local" defaultValue={local(lecture?.scheduledAt ?? null)} />
          </Row>
          <Row>
            <Select label="School" name="schoolId" defaultValue={lecture?.schoolId ?? ""} options={[{ value: "", label: "All schools" }, ...schools.map((s) => ({ value: s.id, label: s.name }))]} />
            <Select label="Status of a live lecture" name="status" defaultValue={lecture?.status ?? "scheduled"} options={[{ value: "scheduled", label: "Scheduled" }, { value: "live", label: "Live now" }]} />
          </Row>
          <Select label="Shown with this lesson letter" name="lessonId" defaultValue={lecture?.lessonId ?? ""} options={lessonOptions} />
          <Field label="Live stream link (YouTube or Vimeo)" name="streamUrl" defaultValue={lecture?.streamUrl} mono />
          <Field label="Recording (YouTube, Vimeo, or an .mp4 / .webm link)" name="mediaUrl" defaultValue={lecture?.mediaUrl} mono hint="Students' place in a recording is saved when it's a video file." />
          <Area label="A line about it" name="summary" defaultValue={lecture?.summary} rows={2} />
          <Check name="published" label="Shown to students" defaultChecked={lecture?.published ?? true} />
          <Save label={isNew ? "Add the lecture" : "Save"} />
        </Card>
      </form>
      {lecture && lecture.kind === "live" && lecture.status !== "archived" ? (
        <form action={archiveLecture}><input type="hidden" name="id" value={lecture.id} /><Card title="After the lecture"><p className="o-muted">Add the recording above, then mark it given. It moves to the archive.</p><button className="o-btn o-btn--ghost" type="submit">Mark it given</button></Card></form>
      ) : null}
      {lecture ? <form action={deleteLecture}><input type="hidden" name="id" value={lecture.id} /><Card title="Remove"><p className="o-muted">{lecture._count.progress ? `${lecture._count.progress} students have listened.` : "No one has listened yet."}</p><Danger label="Remove the lecture" /></Card></form> : null}
    </div>
  );
}
