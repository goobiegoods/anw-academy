import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getCopy } from "@/lib/copy";
import { flagsFor } from "@/lib/flags";
import { studyPosition } from "@/lib/study";
import { placeholderPresence, look } from "@/lib/world/scene";
import SceneStage from "@/components/world/SceneStage";
import LivePresence from "@/components/world/LivePresence";
import { Eyebrow, Paper, Placeholderish } from "@/components/ds";
import "@/components/world/reading-room.css";

export default async function ReadingRoomPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const [c, flags, pos, events, circles] = await Promise.all([
    getCopy(), flagsFor(user), studyPosition(user.id),
    prisma.event.findMany({ where: { published: true, startsAt: { gte: new Date() } }, orderBy: { startsAt: "asc" }, take: 2 }),
    prisma.studyCircle.findMany({ where: { open: true }, take: 1, include: { _count: { select: { members: true } } } }),
  ]);
  const presence = placeholderPresence("reading-room");
  const seatName: Record<string, string> = { t1: "Table 1", t2: "Table 2" };
  const lecture = events.find((e) => e.kind === "lecture");
  const circle = circles[0];
  return (
    <div>
      <header className="rr-head">
        <div className="rr-title">
          <Link className="back" href="/dashboard" aria-label="Back to your Study">←</Link>
          <div><Eyebrow>The library cottage · open at all hours</Eyebrow><h1>The Reading Room</h1></div>
        </div>
        <div className="row">
          <span className="typed live"><span className="chip-text">{flags["presence.live"] ? "Live" : "Live presence opens soon"}</span></span>
          {pos?.next ? <Link className="btn btn--gold btn--small" href={`/dashboard/courses/${pos.course.slug}/lessons/${pos.next.id}`}>Take your seat</Link> : null}
        </div>
      </header>
      <main className="rr-layout">
        <section className="rr-stage" aria-label="The Reading Room scene">
          <SceneStage scene="readingRoom" pan={760} label="The Reading Room: long tables under green lamps, bookcases to the ceiling, a tall arched window, a cat asleep on the sill, and students reading and writing." discovery={{ note: c("discovery.note"), signed: c("discovery.signed"), where: "Tucked inside Kent's Lectures" }} />
          <div className="rr-cap">
            <p className="scene-caption">{c("readingRoom.caption")}</p>
            {!flags["presence.live"] ? <p className="typed typed--plain faint" style={{ fontSize: 12.5, margin: 0 }}>{c("readingRoom.drawn")}</p> : null}
          </div>
        </section>
        <aside className="rr-side">
          <section aria-labelledby="tables-h">
            <div className="row between" style={{ marginBottom: 6 }}>
              <h2 id="tables-h" className="h3" style={{ fontSize: "1.6rem" }}>At the tables</h2>
              {!flags["presence.live"] ? <span className="illus">ILLUSTRATIVE</span> : null}
            </div>
            {flags["presence.live"] ? (
              <LivePresence room="reading-room" me={{ name: user.name.split(" ")[0], doing: pos?.next?.title.split(" — ")[0] ?? "Reading" }} />
            ) : (
              <ul className="roster">
                {presence.people.map((p) => { const L = look(p.seed); return (
                  <li key={p.id}><span className="av" style={{ background: L.coat }} aria-hidden="true" /><span className="who">A student, {seatName[p.seat.slice(0, 2)]}<span className="doing">{p.doing}</span></span></li>
                ); })}
                <li><span className="av" style={{ background: "transparent", border: "1px solid rgba(217,181,101,.4)" }} aria-hidden="true" /><span className="who">On the ladder<span className="doing">Looking up a remedy in Boericke</span></span></li>
              </ul>
            )}
          </section>
          <section className="seat-card" aria-labelledby="seat-h">
            <Eyebrow>Your seat</Eyebrow>
            <h3 id="seat-h">Table 2, by the window</h3>
            {pos?.next ? (
              <>
                <p className="muted" style={{ fontSize: "1.05rem", marginBottom: 14 }}>Your lesson letter is waiting on it: <em>{pos.next.title.split(" — ")[0]}</em>. Take your time with it.</p>
                <Link className="btn btn--gold" href={`/dashboard/courses/${pos.course.slug}/lessons/${pos.next.id}`} style={{ width: "100%" }}>Sit down and study</Link>
              </>
            ) : <p className="muted" style={{ fontSize: "1.05rem" }}>Choose a course and your letter will be waiting here. <Link href="/dashboard/courses">Lesson letters</Link></p>}
          </section>
          <section aria-labelledby="board-h" className="notices">
            <h2 id="board-h" className="typed eyebrow" style={{ margin: 0 }}>On the noticeboard</h2>
            {flags["lectures.live"] ? (
              <Paper as="article" className="notice" style={{ ["--r" as string]: "-.6deg" }}>
                <span className="pin" aria-hidden="true" />
                <div className="typed">{lecture ? `Evening lecture · ${lecture.startsAt.toLocaleDateString("en-GB", { weekday: "long" })}` : "Evening lectures"}</div>
                <h4>{lecture ? lecture.title.replace(/^Evening lecture: /, "") : "None scheduled yet"}</h4>
                <p>{lecture ? <>Given in full at {lecture.startsAt.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" })}. If you can&apos;t be there, it goes into the archive the next morning.</> : <>Usually at <Placeholderish text={c("lecture.defaultTime")} />.</>}</p>
              </Paper>
            ) : null}
            {flags["community.circles"] && circle ? (
              <Paper as="article" className="notice" style={{ ["--r" as string]: ".5deg" }}>
                <span className="pin" aria-hidden="true" />
                <div className="typed">Study circle</div>
                <h4>{circle.title}</h4>
                <p>{circle.schedule}. {Math.max(0, circle.capacity - circle._count.members)} places left. <Link href="/dashboard/circles">Join</Link></p>
              </Paper>
            ) : null}
          </section>
        </aside>
      </main>
    </div>
  );
}
