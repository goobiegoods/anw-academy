import { notFound } from "next/navigation";
import { isOn } from "@/lib/flags";
import { HERBS } from "@/lib/garden/herbs";
import { renderWalk } from "@/lib/garden/walk";
import { allHerbLessons } from "@/lib/garden/lessons";
import { CAFE_HREF, cafeFor } from "@/lib/garden/cafe";
import { plotFor } from "@/lib/garden/plot";
import { getCurrentUser } from "@/lib/auth";
import GardenWalkClient from "@/components/garden/GardenWalkClient";
import "@/components/garden/garden.css";

export const metadata = {
  title: "Walk the Garden · Academy of Natural Wellness",
  description: "Walk the Academy's physic garden: nine rooms of medicinal plants, from the kitchen bed to the glasshouse and the locked garden. Meet each herb, see how it is taken and what to watch for, and open the lessons where it is taught.",
};

/** The physic garden, walkable. The map of the schools lives at /garden/grounds. */
export default async function GardenPage() {
  if (!(await isOn("world.explore"))) notFound();
  const user = await getCurrentUser();
  const plot = await plotFor(user ? { id: user.id, name: user.name } : null).catch(() => ({ state: "guest" as const }));
  const html = renderWalk({
    plot,
    lessons: allHerbLessons(),
    cafe: Object.fromEntries(HERBS.map((h) => [h.key, cafeFor(h.key)])),
    cafeHref: CAFE_HREF,
  });
  return (
    <>
      <div id="garden-walk" dangerouslySetInnerHTML={{ __html: html }} />
      <GardenWalkClient rootId="garden-walk" />
    </>
  );
}
