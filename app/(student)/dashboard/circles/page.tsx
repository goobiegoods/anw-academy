import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { isOn } from "@/lib/flags";
import CircleButton from "@/components/study/CircleButton";
import { Eyebrow } from "@/components/ds";

export default async function CirclesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!(await isOn("community.circles", user))) notFound();
  const [circles, events] = await Promise.all([
    prisma.studyCircle.findMany({ orderBy: { createdAt: "asc" }, include: { school: { select: { name: true } }, _count: { select: { members: true } }, members: { where: { userId: user.id } } } }),
    prisma.event.findMany({ where: { kind: "circle", published: true, startsAt: { gte: new Date() } }, orderBy: { startsAt: "asc" }, take: 10 }),
  ]);
  return (
    <div style={{ display: "grid", gap: 28 }}>
      <div>
        <Eyebrow>Together</Eyebrow>
        <h1 className="h2" style={{ marginTop: 12 }}>Study circles</h1>
        <p className="lede" style={{ marginTop: 10 }}>Small groups that read together on a fixed evening. Join one, and come when you can.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 18 }}>
        {circles.map((c) => {
          const meeting = events.find((e) => e.circleId === c.id);
          return (
            <section key={c.id} className="panel panel-pad" aria-labelledby={`c-${c.id}`}>
              <div className="typed eyebrow">{c.school?.name ?? "All schools"}</div>
              <h2 id={`c-${c.id}`} style={{ fontSize: "1.45rem", margin: "8px 0" }}>{c.title}</h2>
              <p className="muted" style={{ fontSize: "1.04rem" }}>{c.description}</p>
              <p className="faint" style={{ fontSize: ".98rem" }}>
                {c.schedule} · {c._count.members} of {c.capacity} places taken
                {meeting ? ` · next: ${meeting.startsAt.toLocaleString("en-GB", { weekday: "long", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}` : ""}
              </p>
              {c.open ? <CircleButton circleId={c.id} member={c.members.length > 0} full={c._count.members >= c.capacity} /> : <p className="faint">Not taking new members.</p>}
            </section>
          );
        })}
      </div>
    </div>
  );
}
