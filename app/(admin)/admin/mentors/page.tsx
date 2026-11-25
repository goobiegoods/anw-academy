import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { makeMentor, assignStudent, unassignStudent, retireMentor } from "@/lib/office/actions";
import { PageHead, Card, Flash, Field, Save, Pill, Table } from "@/components/office/ui";

export const metadata = { title: "Mentors · The Office" };

export default async function MentorsOffice({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const [mentors, unassigned] = await Promise.all([
    prisma.user.findMany({
      where: { role: "MENTOR" },
      orderBy: { name: "asc" },
      include: { mentorOf: { where: { active: true }, include: { student: { select: { id: true, name: true, email: true, studentId: true, submissions: { where: { status: { in: ["submitted", "under_review"] } }, select: { id: true } } } } } } },
    }),
    prisma.user.findMany({ where: { role: "STUDENT", enrollments: { some: {} }, mentoredBy: { none: { active: true } } }, select: { id: true, name: true, email: true, studentId: true }, take: 50 }),
  ]);
  return (
    <div>
      <PageHead eyebrow="People" title="Mentors" lede="Each student has one mentor, who reads their letters at the Mentor's desk. Give someone the mentor role, then assign students to them." />
      <Flash sp={sp} />
      {mentors.map((m) => {
        const waiting = m.mentorOf.reduce((n, a) => n + a.student.submissions.length, 0);
        return (
          <Card key={m.id} title={m.name} aside={<span style={{ display: "flex", gap: 8 }}><Pill>{m.mentorOf.length} students</Pill>{waiting ? <Pill tone="warn">{waiting} letters waiting</Pill> : <Pill tone="good">Up to date</Pill>}</span>}>
            <p className="o-muted" style={{ marginTop: 0 }}>{m.email}</p>
            {m.mentorOf.length ? (
              <Table head={["Student", "Number", "Waiting", ""]}>
                {m.mentorOf.map((a) => (
                  <tr key={a.id}>
                    <td>{a.student.name} <span className="o-muted">· {a.student.email}</span></td>
                    <td>{a.student.studentId}</td>
                    <td>{a.student.submissions.length || "—"}</td>
                    <td><form action={unassignStudent}><input type="hidden" name="id" value={a.id} /><button className="o-btn o-btn--ghost" type="submit">Unassign</button></form></td>
                  </tr>
                ))}
              </Table>
            ) : <p className="o-muted">No students yet.</p>}
            <form action={assignStudent} style={{ display: "flex", gap: 10, alignItems: "end", marginTop: 12, flexWrap: "wrap" }}>
              <input type="hidden" name="mentorId" value={m.id} />
              <div style={{ minWidth: 300, flex: 1 }}><Field label="Assign a student (email or student number)" name="student" uid={m.id} /></div>
              <div style={{ marginBottom: 16 }}><Save label="Assign" /></div>
            </form>
            <form action={retireMentor}><input type="hidden" name="id" value={m.id} /><button className="o-btn o-btn--danger" type="submit">No longer a mentor</button></form>
          </Card>
        );
      })}
      {unassigned.length ? (
        <Card title={`Students without a mentor · ${unassigned.length}`}>
          <p className="o-muted" style={{ marginTop: 0 }}>Their letters wait in the shared queue on the Mentor&apos;s desk until they are assigned.</p>
          <ul style={{ margin: 0, paddingLeft: "1.2em", lineHeight: 1.8 }}>{unassigned.map((u) => <li key={u.id}>{u.name} <span className="o-muted">· {u.email} · {u.studentId}</span></li>)}</ul>
        </Card>
      ) : null}
      <form action={makeMentor}>
        <Card title="Make someone a mentor">
          <Field label="Their email" name="email" type="email" required hint="They need an account first (they create one at Sign in)." />
          <Save label="Make a mentor" />
        </Card>
      </form>
    </div>
  );
}
