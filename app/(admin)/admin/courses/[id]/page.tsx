import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { saveCourse, addModule, saveModule, deleteModule, addLesson, saveAssignment } from "@/lib/office/actions";
import { PageHead, Card, Flash, Field, Area, Select, Row, Save, Danger, GhostLink, Pill } from "@/components/office/ui";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export default async function CourseEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ school?: string; saved?: string; error?: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  const [course, schools] = await Promise.all([
    isNew ? null : prisma.course.findUnique({
      where: { id },
      include: {
        school: true,
        modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true, videoUrl: true, _count: { select: { lessonProgress: true } } } } } },
        assignments: { orderBy: { title: "asc" }, include: { _count: { select: { submissions: true } } } },
        _count: { select: { enrollments: true } },
      },
    }),
    prisma.school.findMany({ orderBy: { order: "asc" }, select: { id: true, name: true } }),
  ]);
  if (!isNew && !course) notFound();
  return (
    <div>
      <PageHead eyebrow={course ? course.school.name : "Courses"} title={course?.title ?? "A new course"} actions={<><GhostLink href="/admin/courses">All courses</GhostLink>{course ? <GhostLink href={`/schools/${course.school.slug}#${course.slug}`}>See it on the site</GhostLink> : null}</>} />
      <Flash sp={sp} />
      <form action={saveCourse}>
        <input type="hidden" name="id" value={course?.id ?? ""} />
        <Card title="The course">
          <Field label="Title" name="title" defaultValue={course?.title} required />
          {isNew ? <Field label="Web address" name="slug" hint="Leave empty to make one from the title." /> : null}
          <Select label="School" name="schoolId" options={schools.map((s) => ({ value: s.id, label: s.name }))} defaultValue={course?.schoolId ?? sp.school ?? schools[0]?.id} />
          <Area label="Description" name="description" defaultValue={course?.description} rows={4} />
          <Row>
            <Field label="Level" name="level" type="number" defaultValue={course?.level ?? 1} width="140px" />
            <Field label="Hours of study" name="estimatedHours" type="number" defaultValue={course?.estimatedHours ?? 20} width="160px" />
            <Field label="Wellness units" name="wuValue" type="number" defaultValue={course?.wuValue ?? 30} width="160px" />
            <Field label="Order" name="order" type="number" defaultValue={course?.order ?? 1} width="120px" />
          </Row>
          <Select label="Shown to students" name="status" options={[{ value: "published", label: "Published" }, { value: "draft", label: "Draft (hidden)" }]} defaultValue={course?.status ?? "draft"} />
        </Card>
        <Card title="Tuition">
          <Field label="What the prospectus says" name="tuitionLabel" defaultValue={course?.tuitionLabel} placeholder="[PLACEHOLDER: tuition]" hint="Shown on the course of study and when a student enrols." />
          <Field label="Stripe price (for online payment)" name="stripePriceId" defaultValue={course?.stripePriceId} placeholder="price_…" mono hint="From your Stripe dashboard. Leave empty and students ask the Registrar to enrol them instead." />
          <Save label={isNew ? "Add the course" : "Save the course"} />
        </Card>
      </form>

      {course ? (
        <>
          <Card title="Modules and lesson letters" id="modules">
            <ol className="o-tree">
              {course.modules.map((m, mi) => (
                <li key={m.id}>
                  <form action={saveModule} style={{ display: "flex", gap: 10, alignItems: "end", flexWrap: "wrap" }}>
                    <input type="hidden" name="id" value={m.id} />
                    <span style={{ fontStyle: "italic", color: "#a8873f", fontSize: "1.3rem", minWidth: 30 }}>{ROMAN[mi]}</span>
                    <div style={{ flex: 1, minWidth: 220 }}><Field label="Module title" name="title" defaultValue={m.title} uid={m.id} /></div>
                    <div style={{ width: 100 }}><Field label="Order" name="order" type="number" defaultValue={m.order} uid={m.id} /></div>
                    <div style={{ marginBottom: 16 }}><Save /></div>
                  </form>
                  <ol style={{ margin: "0 0 10px 40px", lineHeight: 1.9 }}>
                    {m.lessons.map((l) => (
                      <li key={l.id}><Link className="o-office-link" href={`/admin/lessons/${l.id}`}>{l.title}</Link> {l._count.lessonProgress ? <span className="o-muted">· {l._count.lessonProgress} studied</span> : null}</li>
                    ))}
                  </ol>
                  <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginLeft: 40 }}>
                    <form action={addLesson} style={{ display: "flex", gap: 8, alignItems: "end" }}>
                      <input type="hidden" name="moduleId" value={m.id} />
                      <div style={{ minWidth: 260 }}><Field label="New lesson letter" name="title" placeholder="Title of the letter" uid={`new-${m.id}`} /></div>
                      <div style={{ marginBottom: 16 }}><button className="o-btn o-btn--ghost" type="submit">Add</button></div>
                    </form>
                    {m.lessons.length === 0 ? <form action={deleteModule} style={{ alignSelf: "end", marginBottom: 16 }}><input type="hidden" name="id" value={m.id} /><Danger label="Remove module" /></form> : null}
                  </div>
                </li>
              ))}
            </ol>
            <form action={addModule} style={{ display: "flex", gap: 10, alignItems: "end", borderTop: "1px solid #e2d6b8", paddingTop: 14 }}>
              <input type="hidden" name="courseId" value={course.id} />
              <div style={{ flex: 1 }}><Field label="Add a module" name="title" placeholder="Module title" /></div>
              <div style={{ marginBottom: 16 }}><button className="o-btn o-btn--ink" type="submit">Add module</button></div>
            </form>
            <p className="o-muted" style={{ margin: 0 }}>A new module comes with its own letter back to the mentor and its own wax seal. A new lesson comes with its own plate and examination, which you then write.</p>
          </Card>

          <Card title="Letters students write back" id="letters">
            {course.assignments.map((a) => (
              <form key={a.id} action={saveAssignment} style={{ borderTop: "1px solid #e2d6b8", paddingTop: 12 }}>
                <input type="hidden" name="id" value={a.id} />
                <Field label="Title" name="title" defaultValue={a.title} uid={a.id} />
                <Area label="What to write about" name="prompt" defaultValue={a.prompt} rows={3} uid={a.id} />
                <div style={{ display: "flex", gap: 12, alignItems: "end" }}>
                  <div style={{ width: 160 }}><Field label="Wellness units" name="wuValue" type="number" defaultValue={a.wuValue} uid={a.id} /></div>
                  <div style={{ marginBottom: 16, display: "flex", gap: 10, alignItems: "center" }}><Save />{a._count.submissions ? <Pill>{a._count.submissions} letters received</Pill> : null}</div>
                </div>
              </form>
            ))}
          </Card>
        </>
      ) : null}
    </div>
  );
}
