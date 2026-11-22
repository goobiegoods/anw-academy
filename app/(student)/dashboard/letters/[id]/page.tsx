import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import AnnotatedLetter from "@/components/letters/AnnotatedLetter";
import { Paper, LetterHead, Signature } from "@/components/ds";

export default async function LetterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const s = await prisma.assignmentSubmission.findFirst({
    where: { id, userId: user.id },
    include: { assignment: { include: { course: { select: { title: true, slug: true } } } }, notes: { orderBy: { start: "asc" }, include: { author: { select: { name: true } } } } },
  });
  if (!s) notFound();
  const reviewer = s.reviewedById ? await prisma.user.findUnique({ where: { id: s.reviewedById }, select: { name: true } }) : null;
  const returned = ["approved", "rejected"].includes(s.status);
  return (
    <div style={{ display: "grid", gap: 24, maxWidth: 980 }}>
      <Link className="link-arrow" href="/dashboard/letters" style={{ alignSelf: "start" }}>All letters</Link>
      <Paper as="article" className="paper-pad" aria-labelledby="l-h">
        <LetterHead left={s.assignment.course.title} right={returned ? "Returned" : s.status === "draft" ? "Draft" : "With your mentor"} />
        <h1 id="l-h" className="h3" style={{ marginBottom: 18 }}>{s.assignment.title.replace(/: your letter back$/, "")}</h1>
        <AnnotatedLetter text={s.content} notes={s.notes.map((n) => ({ id: n.id, start: n.start, end: n.end, quote: n.quote, body: n.body, author: n.author.name }))} />
        {s.feedback && returned ? (
          <div style={{ marginTop: 30, paddingTop: 22, borderTop: "1px solid var(--paper-rule)" }}>
            <div className="typed" style={{ color: "var(--copper-deep)" }}>{s.status === "rejected" ? "Please revise and send again" : "Reply"}</div>
            <p className="hand" style={{ fontSize: "1.3rem", lineHeight: 1.45, marginTop: 10 }}>{s.feedback}</p>
            <p style={{ textAlign: "right", margin: 0 }}><Signature style={{ fontSize: "1.9rem" }}>{reviewer?.name ?? "your mentor"}</Signature></p>
          </div>
        ) : null}
        {s.status === "rejected" || s.status === "draft" ? <p style={{ marginTop: 20 }}><Link href={`/dashboard/courses/${s.assignment.course.slug}`}>Return to the course to {s.status === "draft" ? "finish and send it" : "revise it"}</Link></p> : null}
      </Paper>
    </div>
  );
}
