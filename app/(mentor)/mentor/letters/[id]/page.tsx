import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getMentorUser, canHandle } from "@/lib/mentor";
import { isOn } from "@/lib/flags";
import MentorLetter from "@/components/mentor/MentorLetter";
import { Paper, LetterHead, Eyebrow } from "@/components/ds";

export default async function MentorLetterPage({ params }: { params: Promise<{ id: string }> }) {
  const m = await getMentorUser();
  if (!m) redirect("/login");
  const { id } = await params;
  const sub = await prisma.assignmentSubmission.findUnique({
    where: { id },
    include: { user: { select: { id: true, name: true, studentId: true } }, assignment: { include: { course: { select: { title: true } } } }, notes: { orderBy: { start: "asc" }, include: { author: { select: { name: true } } } }, claimedBy: { select: { name: true } } },
  });
  if (!sub) notFound();
  if (!(await canHandle(m, sub.userId))) return <p className="lede">This student has another mentor.</p>;
  const open = ["submitted", "under_review"].includes(sub.status);
  const claimedByOther = !!(sub.claimedById && sub.claimedById !== m.id && sub.claimedUntil && sub.claimedUntil > new Date());
  const [margin, earlier] = await Promise.all([
    isOn("mentor.margin", m),
    prisma.assignmentSubmission.findMany({ where: { userId: sub.userId, NOT: { id }, status: { in: ["approved", "rejected"] } }, orderBy: { reviewedAt: "desc" }, take: 3, include: { assignment: { select: { title: true } } } }),
  ]);
  const first = sub.user.name.split(" ")[0];
  return (
    <div style={{ display: "grid", gap: 22, maxWidth: 1080 }}>
      <Link className="link-arrow" href="/mentor" style={{ alignSelf: "start" }}>Letters waiting</Link>
      <div>
        <Eyebrow>{sub.user.name} · {sub.user.studentId} · {sub.assignment.course.title}</Eyebrow>
        <h1 className="h2" style={{ marginTop: 10 }}>{sub.assignment.title.replace(/: your letter back$/, "")}</h1>
        <p className="muted" style={{ marginTop: 8 }}>{sub.assignment.prompt}</p>
      </div>
      {claimedByOther ? <p role="status" className="muted">{sub.claimedBy?.name} is reading this letter right now. You can read it, but only they can send it back for the next half hour.</p> : null}
      <Paper className="paper-pad" as="article" aria-label={`${first}'s letter`}>
        <LetterHead left={`From ${sub.user.name}`} right={`Sent ${sub.submittedAt.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}${open ? "" : sub.status === "approved" ? " · returned" : " · asked to revise"}`} />
        <MentorLetter
          id={sub.id}
          text={sub.content}
          initialNotes={sub.notes.map((n) => ({ id: n.id, start: n.start, end: n.end, quote: n.quote, body: n.body, author: n.author.name }))}
          canNote={margin && open && !claimedByOther}
          canReturn={open && !claimedByOther}
          studentFirst={first}
          replyDraft={sub.feedback ?? ""}
        />
        {!open && sub.feedback ? <p className="hand" style={{ fontSize: "1.2rem", marginTop: 18 }}>{sub.feedback}</p> : null}
      </Paper>
      {earlier.length ? (
        <section aria-labelledby="earlier-h">
          <h2 id="earlier-h" className="h3" style={{ fontSize: "1.3rem" }}>Your earlier replies to {first}</h2>
          <ul style={{ lineHeight: 1.7 }}>{earlier.map((e) => <li key={e.id}><Link href={`/mentor/letters/${e.id}`}>{e.assignment.title.replace(/: your letter back$/, "")}</Link> <span className="faint">· {e.feedback?.slice(0, 90)}…</span></li>)}</ul>
        </section>
      ) : null}
    </div>
  );
}
