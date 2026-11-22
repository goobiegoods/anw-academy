import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { flagsFor } from "@/lib/flags";
import { lectureSource } from "@/lib/lectures";
import LecturePlayer from "@/components/letters/LecturePlayer";
import { Eyebrow } from "@/components/ds";
import "@/components/letters/letter.css";

export default async function LecturesPage({ searchParams }: { searchParams: Promise<{ after?: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const flags = await flagsFor(user);
  if (!flags["lectures.archive"]) notFound();
  const { after } = await searchParams;
  const [upcoming, archive] = await Promise.all([
    flags["lectures.live"]
      ? prisma.lecture.findMany({ where: { published: true, kind: "live", status: { in: ["scheduled", "live"] } }, orderBy: { scheduledAt: "asc" }, take: 5, include: { school: { select: { name: true } } } })
      : Promise.resolve([]),
    prisma.lecture.findMany({
      where: { published: true, status: "archived" },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      take: 21,
      ...(after ? { cursor: { id: after }, skip: 1 } : {}),
      include: { school: { select: { name: true } }, lesson: { select: { title: true } }, progress: { where: { userId: user.id } } },
    }),
  ]);
  const page = archive.slice(0, 20);
  return (
    <div style={{ display: "grid", gap: 30 }}>
      <div>
        <Eyebrow>Correspondence</Eyebrow>
        <h1 className="h2" style={{ marginTop: 12 }}>Lectures</h1>
        <p className="lede" style={{ marginTop: 10 }}>Every lecture is given in full. Evening lectures are given live, and join the archive the next morning.</p>
      </div>
      {upcoming.length ? (
        <section aria-labelledby="up-h">
          <h2 id="up-h" className="h3" style={{ marginBottom: 12 }}>Coming up</h2>
          {upcoming.map((l) => (
            <LecturePlayer key={l.id} lectureId={l.id} title={l.title} meta={`Evening lecture · ${l.school?.name ?? "The Academy"}`} source={lectureSource(l)} />
          ))}
        </section>
      ) : null}
      <section aria-labelledby="ar-h">
        <h2 id="ar-h" className="h3" style={{ marginBottom: 12 }}>The archive</h2>
        {page.length === 0 ? <p className="muted">No lectures in the archive yet.</p> : null}
        {page.map((l) => (
          <LecturePlayer key={l.id} lectureId={l.id} title={l.title} meta={`${l.school?.name ?? "The Academy"}${l.lesson ? ` · ${l.lesson.title.split(" — ")[0]}` : ""}`} source={lectureSource(l)} resumeAt={l.progress[0]?.positionSec ?? 0} durationSec={l.durationSec} />
        ))}
        {archive.length > 20 ? <Link className="link-arrow" href={`/dashboard/lectures?after=${page[page.length - 1].id}`}>Earlier lectures</Link> : null}
      </section>
    </div>
  );
}
