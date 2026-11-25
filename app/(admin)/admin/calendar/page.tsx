import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { daysAgo } from "@/lib/utils-time";
import { saveEvent, deleteEvent } from "@/lib/office/actions";
import { PageHead, Card, Flash, Field, Area, Select, Check, Row, Save, Table, Pill, GhostLink } from "@/components/office/ui";

export const metadata = { title: "Lectures & calendar · The Office" };
const when = (d: Date) => d.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
const local = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

export default async function CalendarOffice({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string; edit?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const weekAgo = daysAgo(7);
  const [upcoming, archive, events, circles] = await Promise.all([
    prisma.lecture.findMany({ where: { kind: "live", status: { not: "archived" } }, orderBy: { scheduledAt: "asc" }, include: { school: { select: { name: true } } } }),
    prisma.lecture.findMany({ where: { status: "archived" }, orderBy: { createdAt: "desc" }, take: 60, include: { school: { select: { name: true } }, lesson: { select: { title: true } } } }),
    prisma.event.findMany({ orderBy: { startsAt: "asc" }, where: { startsAt: { gte: weekAgo } } }),
    prisma.studyCircle.findMany({ select: { id: true, title: true } }),
  ]);
  const editing = sp.edit ? events.find((e) => e.id === sp.edit) : null;
  return (
    <div>
      <PageHead eyebrow="The Academy" title="Lectures & calendar" lede="Evening lectures are scheduled here and appear on every student's noticeboard. When one has been given, mark it given and add the recording; it joins the archive." actions={<GhostLink href="/admin/calendar/lectures/new">Schedule or add a lecture</GhostLink>} />
      <Flash sp={sp} />
      <Card title="Evening lectures coming up">
        {upcoming.length === 0 ? <p className="o-muted">None scheduled. <Link className="o-office-link" href="/admin/calendar/lectures/new">Schedule one</Link>.</p> : (
          <Table head={["When", "Lecture", "School", ""]}>
            {upcoming.map((l) => <tr key={l.id}><td>{l.scheduledAt ? when(l.scheduledAt) : "—"}</td><td><Link href={`/admin/calendar/lectures/${l.id}`}>{l.title}</Link>{!l.published ? <> <Pill tone="off">Hidden</Pill></> : null}</td><td>{l.school?.name ?? "All"}</td><td><Pill tone={l.status === "live" ? "good" : "plain"}>{l.status}</Pill></td></tr>)}
          </Table>
        )}
      </Card>
      <Card title="The calendar">
        <Table head={["When", "What", "Kind", ""]}>
          {events.map((e) => (
            <tr key={e.id}>
              <td>{when(e.startsAt)}</td>
              <td>{e.title}{!e.published ? <> <Pill tone="off">Hidden</Pill></> : null}</td>
              <td>{e.kind}</td>
              <td style={{ display: "flex", gap: 10 }}>
                <Link href={`/admin/calendar?edit=${e.id}#event`}>Edit</Link>
                <form action={deleteEvent}><input type="hidden" name="id" value={e.id} /><button type="submit" className="o-office-link" style={{ background: "none", border: 0, cursor: "pointer", font: "inherit", padding: 0, textDecoration: "underline" }}>Remove</button></form>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
      <form action={saveEvent} id="event">
        <input type="hidden" name="id" value={editing?.id ?? ""} />
        <Card title={editing ? "Change this event" : "Add an event"}>
          <Row>
            <Select label="Kind" name="kind" defaultValue={editing?.kind ?? "circle"} options={[{ value: "circle", label: "Study circle meeting" }, { value: "lecture", label: "Lecture (prefer scheduling it as a lecture above)" }, { value: "commons", label: "Something in the Commons" }]} />
            <Field label="When" name="startsAt" type="datetime-local" defaultValue={editing ? local(editing.startsAt) : ""} required />
          </Row>
          <Field label="Title" name="title" defaultValue={editing?.title} required />
          <Area label="Description" name="description" defaultValue={editing?.description} rows={2} />
          <Row>
            <Select label="Which circle (for circle meetings)" name="circleId" defaultValue={editing?.circleId ?? ""} options={[{ value: "", label: "—" }, ...circles.map((c) => ({ value: c.id, label: c.title }))]} />
            <Select label="Where in the garden" name="placeKey" defaultValue={editing?.placeKey ?? "reading-room"} options={[{ value: "reading-room", label: "The Reading Room" }, { value: "glasshouse", label: "The glasshouse" }, { value: "commons", label: "The Commons" }]} />
          </Row>
          <Check name="published" label="Shown to students" defaultChecked={editing?.published ?? true} />
          <Save label={editing ? "Save" : "Add to the calendar"} />
        </Card>
      </form>
      <Card title={`The archive · ${archive.length}${archive.length === 60 ? "+" : ""}`}>
        <Table head={["Lecture", "School", "Letter", "Recording"]}>
          {archive.map((l) => <tr key={l.id}><td><Link href={`/admin/calendar/lectures/${l.id}`}>{l.title}</Link></td><td>{l.school?.name ?? "All"}</td><td>{l.lesson?.title.split(" — ")[0] ?? "—"}</td><td>{l.mediaUrl ? <Pill tone="good">Added</Pill> : <Pill tone="warn">To follow</Pill>}</td></tr>)}
        </Table>
      </Card>

    </div>
  );
}
