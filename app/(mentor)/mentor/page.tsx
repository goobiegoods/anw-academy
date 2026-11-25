import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getMentorUser } from "@/lib/mentor";
import { isOn } from "@/lib/flags";
import { Eyebrow, Paper } from "@/components/ds";

const ago = (d: Date) => { const days = Math.floor((Date.now() - d.getTime()) / 86400000); return days <= 0 ? "today" : days === 1 ? "yesterday" : `${days} days ago`; };

export default async function MentorQueue({ searchParams }: { searchParams: Promise<{ show?: string; after?: string }> }) {
  const m = await getMentorUser();
  if (!m) redirect("/login");
  const sp = await searchParams;
  if (!(await isOn("mentor.queue", m))) return <div><Eyebrow>The Mentor&apos;s desk</Eyebrow><h1 className="h2" style={{ marginTop: 12 }}>Not open yet</h1><p className="lede">The Mentor&apos;s desk is switched off. Letters are reviewed in the Office for now.</p></div>;
  const returned = sp.show === "returned";
  const mine = (await prisma.mentorAssignment.findMany({ where: { mentorId: m.id, active: true }, select: { studentId: true } })).map((a) => a.studentId);
  const assignedAnywhere = (await prisma.mentorAssignment.findMany({ where: { active: true }, select: { studentId: true } })).map((a) => a.studentId);
  /* My students, plus students with no mentor yet (the shared queue). Administrators see everything. */
  const who = m.isAdmin ? {} : { OR: [{ userId: { in: mine } }, { userId: { notIn: assignedAnywhere } }] };
  const letters = await prisma.assignmentSubmission.findMany({
    where: { ...who, status: returned ? { in: ["approved", "rejected"] } : { in: ["submitted", "under_review"] }, ...(returned ? { reviewedById: m.isAdmin ? undefined : m.id } : {}) },
    orderBy: returned ? [{ reviewedAt: "desc" }, { id: "desc" }] : [{ submittedAt: "asc" }, { id: "asc" }],
    take: 31,
    ...(sp.after ? { cursor: { id: sp.after }, skip: 1 } : {}),
    include: { user: { select: { name: true, studentId: true } }, assignment: { include: { course: { select: { title: true } } } }, claimedBy: { select: { name: true } }, _count: { select: { notes: true } } },
  });
  const page = letters.slice(0, 30);
  const mineSet = new Set(mine);
  return (
    <div style={{ display: "grid", gap: 26 }}>
      <div>
        <Eyebrow>{returned ? "Sent back" : "Letters waiting"}</Eyebrow>
        <h1 className="h2" style={{ marginTop: 12 }}>{returned ? "Letters you've sent back" : page.length ? `${page.length}${letters.length > 30 ? "+" : ""} letter${page.length === 1 ? "" : "s"} to read` : "Nothing waiting"}</h1>
        <p className="lede" style={{ marginTop: 10 }}>{returned ? "The most recent first." : "The longest-waiting first. Open one, mark the passages that matter, write your reply, and send it back."}</p>
      </div>
      {page.length === 0 && !returned ? <p className="muted">Every letter has an answer. Thank you.</p> : null}
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
        {page.map((s) => {
          const claimed = s.claimedById && s.claimedById !== m.id && s.claimedUntil && s.claimedUntil > new Date();
          return (
            <li key={s.id}>
              <Link href={`/mentor/letters/${s.id}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                <Paper style={{ padding: "18px 22px", display: "grid", gridTemplateColumns: "1fr auto", gap: 14, alignItems: "center" }}>
                  <div>
                    <div className="typed" style={{ color: "var(--on-paper-faint)" }}>{s.user.name} · {s.user.studentId} · {s.assignment.course.title}{!mineSet.has(s.userId) && !returned ? " · no mentor yet" : ""}</div>
                    <div style={{ fontSize: "1.25rem", margin: "4px 0" }}>{s.assignment.title.replace(/: your letter back$/, "")}</div>
                    <div className="faint" style={{ fontSize: ".98rem" }}>{s.content.slice(0, 150)}{s.content.length > 150 ? "…" : ""}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="typed" style={{ color: "var(--copper-deep)" }}>{returned ? (s.status === "approved" ? "Returned" : "Asked to revise") : claimed ? `${s.claimedBy?.name} is reading` : s.status === "under_review" ? "Being read" : "Waiting"}</div>
                    <div className="faint" style={{ fontSize: ".95rem" }}>{returned ? (s.reviewedAt ? ago(s.reviewedAt) : "") : `sent ${ago(s.submittedAt)}`}{s._count.notes ? ` · ${s._count.notes} notes` : ""}</div>
                  </div>
                </Paper>
              </Link>
            </li>
          );
        })}
      </ul>
      {letters.length > 30 ? <Link className="link-arrow" href={`/mentor?${returned ? "show=returned&" : ""}after=${page[page.length - 1].id}`}>More</Link> : null}
    </div>
  );
}
