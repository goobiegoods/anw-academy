import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { saveCircle, deleteCircle, removeMember } from "@/lib/office/actions";
import { PageHead, Card, Flash, Field, Area, Select, Check, Row, Save, Danger, Pill } from "@/components/office/ui";

export const metadata = { title: "Study circles · The Office" };

export default async function CirclesOffice({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const [circles, schools] = await Promise.all([
    prisma.studyCircle.findMany({ orderBy: { createdAt: "asc" }, include: { members: { include: { user: { select: { name: true, email: true } } } } } }),
    prisma.school.findMany({ orderBy: { order: "asc" }, select: { id: true, name: true } }),
  ]);
  const schoolOptions = [{ value: "", label: "All schools" }, ...schools.map((s) => ({ value: s.id, label: s.name }))];
  return (
    <div>
      <PageHead eyebrow="People" title="Study circles" lede={<>Small groups that meet on a fixed evening. Students join from their Study. Put each meeting on the <Link className="o-office-link" href="/admin/calendar#event">calendar</Link>.</>} />
      <Flash sp={sp} />
      {circles.map((c) => (
        <Card key={c.id} title={c.title} aside={<span style={{ display: "flex", gap: 8 }}><Pill>{c.members.length} of {c.capacity}</Pill>{c.open ? <Pill tone="good">Open</Pill> : <Pill tone="off">Closed</Pill>}</span>}>
          <form action={saveCircle}>
            <input type="hidden" name="id" value={c.id} />
            <Field label="Name" name="title" defaultValue={c.title} uid={c.id} />
            <Area label="About it" name="description" defaultValue={c.description} rows={2} uid={c.id} />
            <Row>
              <Field label="When it meets" name="schedule" defaultValue={c.schedule} uid={c.id} />
              <Field label="Places" name="capacity" type="number" defaultValue={c.capacity} uid={c.id} />
              <Select label="School" name="schoolId" defaultValue={c.schoolId ?? ""} options={schoolOptions} uid={c.id} />
            </Row>
            <Check name="open" label="Taking new members" defaultChecked={c.open} />
            <Save />
          </form>
          {c.members.length ? (
            <>
              <h3>Members</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {c.members.map((m) => (
                  <li key={m.id} style={{ display: "flex", gap: 12, alignItems: "center", minHeight: 40 }}>
                    <span style={{ flex: 1 }}>{m.user.name} <span className="o-muted">· {m.user.email}</span></span>
                    <form action={removeMember}><input type="hidden" name="id" value={m.id} /><button type="submit" className="o-btn o-btn--ghost">Remove</button></form>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <form action={deleteCircle} style={{ marginTop: 14 }}><input type="hidden" name="id" value={c.id} /><Danger label="Close and remove this circle" /></form>
        </Card>
      ))}
      <form action={saveCircle}>
        <Card title="Start a new circle">
          <Field label="Name" name="title" required uid="new" />
          <Area label="About it" name="description" rows={2} uid="new" />
          <Row>
            <Field label="When it meets" name="schedule" placeholder="Tuesdays, 7 pm" uid="new" />
            <Field label="Places" name="capacity" type="number" defaultValue={12} uid="new" />
            <Select label="School" name="schoolId" options={schoolOptions} uid="new" />
          </Row>
          <Check name="open" label="Taking new members" defaultChecked />
          <Save label="Start the circle" />
        </Card>
      </form>
    </div>
  );
}
