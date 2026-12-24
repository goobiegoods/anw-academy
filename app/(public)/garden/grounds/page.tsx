import { notFound } from "next/navigation";
import SceneStage from "@/components/world/SceneStage";
import CampusExplorer, { type ExplorerPlace } from "@/components/world/CampusExplorer";
import HourLine from "@/components/site/HourLine";
import { getSchools } from "@/lib/schools";
import { getCopy } from "@/lib/copy";
import { isOn } from "@/lib/flags";
import { CAMERAS, campusPlaces, PLOTS } from "@/lib/world/scene";
import { Eyebrow, LinkArrow } from "@/components/ds";
import "@/components/world/campus.css";

export const metadata = { title: "The Grounds · Academy of Natural Wellness" };

/** The map of the grounds: the schools and the Reading Room. The walkable physic garden is /garden. */
export default async function GroundsPage() {
  if (!(await isOn("world.explore"))) notFound();
  const [schools, c] = await Promise.all([getSchools(), getCopy()]);
  const places = campusPlaces(schools);
  const bySlug = new Map(schools.map((s) => [s.slug, s]));
  const west = schools.some((s) => s.placeKey && PLOTS[s.placeKey]?.free);
  const explorer: ExplorerPlace[] = places.map((p) => {
    if (p.key === "reading-room") return { ...p, line: c("garden.readingRoom"), href: "/dashboard/reading-room", go: "Sign in and sit down" };
    if (p.key === "commons") return { ...p, line: c("garden.commons"), reserved: true };
    const s = bySlug.get(p.key)!;
    return { ...p, line: s.tagline, href: `/schools/${s.slug}`, go: `Read the course of study` };
  });
  const initial = schools.find((s) => s.isHeart)?.slug ?? "reading-room";
  return (
    <div>
      <header className="c-head">
        <div className="c-title"><div><Eyebrow>The grounds</Eyebrow><h1>{c("garden.title")}</h1></div></div>
        <LinkArrow href="/garden">Walk the physic garden</LinkArrow>
      </header>
      <div className="c-layout">
        <section className="c-stage" aria-label="The garden, with the schools and the Reading Room">
          <SceneStage scene="campus" fit="meet" camera={west ? CAMERAS.campusWide : CAMERAS.campusFull} schools={schools} pan={1100} label="The Academy garden: a library cottage under an old oak, a glasshouse, stone cottages, a walled herb garden, a pond with a timber shelter, gravel paths and lanterns." />
          <p className="c-hint" aria-hidden="true">← SLIDE TO LOOK AROUND →</p>
          <div className="c-now">
            <HourLine className="scene-caption" style={{ margin: 0 }} lines={{ dawn: c("garden.hour.dawn"), day: c("garden.hour.day"), dusk: c("garden.hour.dusk"), night: c("garden.hour.night") }} />
            <p className="typed faint legend" style={{ margin: 0 }}><span>Numerals · the schools</span><span>● the Reading Room</span><span>◌ kept for later</span></p>
          </div>
        </section>
        <aside className="c-side"><CampusExplorer places={explorer} initial={initial} /></aside>
      </div>
    </div>
  );
}
