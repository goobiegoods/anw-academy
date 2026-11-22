import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { mentorOf } from "@/lib/study";
import { Eyebrow, Paper } from "@/components/ds";

const LABEL: Record<string, string> = { draft: "Draft", submitted: "With your mentor", under_review: "Being read", approved: "Returned", rejected: "Please revise" };

export default async function LettersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const [subs, mentor, waiting] = await Promise.all([
    prisma.assignmentSubmission.findMany({ where: { userId: user.id }, orderBy: { submittedAt: "desc" }, take: 50, include: { assignment: { include: { course: { select: { title: true, slug: true } } } }, _count: { select: { notes: true } } } }),
    mentorOf(user.id),
    prisma.assignment.findMany({ where: { course: { enrollments: { some: { userId: user.id, status: "active" } } }, submissions: { none: { userId: user.id } } }, take: 6, include: { course: { select: { title: true, slug: true } } } }),
  ]);
  return (
    <div style={{ display: "grid", gap: 30 }}>
      <div>
        <Eyebrow>Correspondence</Eyebrow>
        <h1 className="h2" style={{ marginTop: 12 }}>Letters</h1>
        <p className="lede" style={{ marginTop: 10 }}>{mentor ? <>Your mentor is {mentor.name}. Every letter you send is read and comes back with notes.</> : "Every letter you send is read by a mentor and comes back with notes."}</p>
      </div>
      <section aria-labelledby="sent-h">
        <h2 id="sent-h" className="h3" style={{ marginBottom: 14 }}>Your letters</h2>
        {subs.length === 0 ? <p className="muted">You haven&apos;t written back yet. Each lesson letter ends with a place to write.</p> : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
            {subs.map((s) => (
              <li key={s.id}>
                <Link href={`/dashboard/letters/${s.id}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                  <Paper style={{ padding: "18px 22px", display: "grid", gridTemplateColumns: "1fr auto", gap: 12, alignItems: "center" }}>
                    <div>
                      <div className="typed" style={{ color: "var(--on-paper-faint)" }}>{s.assignment.course.title}</div>
                      <div style={{ fontSize: "1.25rem", margin: "4px 0" }}>{s.assignment.title.replace(/: your letter back$/, "")}</div>
                      <div className="faint" style={{ fontSize: ".98rem" }}>{s.submittedAt.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}{s._count.notes ? ` · ${s._count.notes} notes in the margin` : ""}</div>
                    </div>
                    <span className="typed" style={{ color: ["approved", "rejected"].includes(s.status) ? "var(--copper-deep)" : "var(--on-paper-faint)" }}>{LABEL[s.status] ?? s.status}</span>
                  </Paper>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      {waiting.length ? (
        <section aria-labelledby="w-h">
          <h2 id="w-h" className="h3" style={{ marginBottom: 14 }}>Letters still to write</h2>
          <ul style={{ margin: 0, paddingLeft: "1.2em", lineHeight: 1.8 }}>
            {waiting.map((a) => <li key={a.id}><Link href={`/dashboard/courses/${a.course.slug}`}>{a.title.replace(/: your letter back$/, "")}</Link> <span className="faint">· {a.course.title}</span></li>)}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
