import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getCopy } from "@/lib/copy";
import { isOn } from "@/lib/flags";
import { getSchools } from "@/lib/schools";
import { CAMERAS, campusPlaces, PLOTS } from "@/lib/world/scene";
import SceneStage from "@/components/world/SceneStage";
import CampusExplorer, { type ExplorerPlace } from "@/components/world/CampusExplorer";
import HourLine from "@/components/site/HourLine";
import { Eyebrow } from "@/components/ds";
import "@/components/world/campus.css";

/** The garden, with a lamp lit in each school's windows for the lessons this student has finished. */
export default async function CampusPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!(await isOn("world.explore", user))) notFound();
  const [c, schools, enrollments] = await Promise.all([
    getCopy(), getSchools(),
    prisma.enrollment.findMany({ where: { userId: user.id }, include: { course: { select: { schoolId: true, slug: true, modules: { select: { lessons: { select: { id: true } } } } } } } }),
  ]);
  const lessonIds = enrollments.flatMap((e) => e.course.modules.flatMap((m) => m.lessons.map((l) => l.id)));
  const done = new Set((await prisma.lessonProgress.findMany({ where: { userId: user.id, completed: true, lessonId: { in: lessonIds } }, select: { lessonId: true } })).map((p) => p.lessonId));
  const bySchool = new Map<string, { done: number; total: number; slug: string }>();
  for (const e of enrollments) {
    const ids = e.course.modules.flatMap((m) => m.lessons.map((l) => l.id));
    const cur = bySchool.get(e.course.schoolId) ?? { done: 0, total: 0, slug: e.course.slug };
    cur.done += ids.filter((i) => done.has(i)).length;
    cur.total += ids.length;
    bySchool.set(e.course.schoolId, cur);
  }
  const lit: Record<string, number> = {};
  for (const s of schools) { const p = bySchool.get(s.id); lit[s.slug] = p ? Math.min(2, Math.ceil((p.done / Math.max(p.total, 1)) * 2)) : 0; }
  const places = campusPlaces(schools);
  const bySlug = new Map(schools.map((s) => [s.slug, s]));
  const explorer: ExplorerPlace[] = places.map((p) => {
    if (p.key === "reading-room") return { ...p, line: c("garden.readingRoom"), href: "/dashboard/reading-room", go: "Go in and sit down" };
    if (p.key === "commons") return { ...p, line: c("garden.commons"), reserved: true };
    const s = bySlug.get(p.key)!;
    const prog = bySchool.get(s.id);
    return { ...p, line: s.tagline, lamps: prog ? [prog.done, prog.total] : null, href: prog ? "/dashboard/courses" : `/schools/${s.slug}`, go: prog ? "Your letters in this school" : "Read the course of study" };
  });
  const mine = schools.find((s) => bySchool.has(s.id));
  const west = schools.some((s) => s.placeKey && PLOTS[s.placeKey]?.free);
  return (
    <div>
      <header className="c-head">
        <div className="c-title"><Link className="back" href="/dashboard" aria-label="Back to your Study">←</Link><div><Eyebrow>The grounds</Eyebrow><h1>{c("garden.title")}</h1></div></div>
        <span className="typed live">Presence opens soon</span>
      </header>
      <main className="c-layout">
        <section className="c-stage" aria-label="The garden, with the schools and the Reading Room">
          <SceneStage scene="campus" fit="meet" camera={west ? CAMERAS.campusWide : CAMERAS.campusFull} schools={schools} lit={lit} pan={1100} label="The Academy garden, with lamps lit in the windows of your school." />
          <p className="c-hint" aria-hidden="true">← SLIDE TO LOOK AROUND →</p>
          <div className="c-now">
            <HourLine className="scene-caption" style={{ margin: 0 }} lines={{ dawn: c("garden.hour.dawn"), day: c("garden.hour.day"), dusk: c("garden.hour.dusk"), night: c("garden.hour.night") }} />
            <p className="typed faint legend" style={{ margin: 0 }}><span>Numerals · the schools</span><span>● the Reading Room</span><span>◌ kept for later</span></p>
          </div>
        </section>
        <aside className="c-side"><CampusExplorer places={explorer} initial={mine?.slug ?? "reading-room"} /></aside>
      </main>
      <footer className="c-foot"><p className="scene-caption" style={{ margin: 0, maxWidth: "40em" }}>{c("garden.caption")}</p></footer>
    </div>
  );
}
