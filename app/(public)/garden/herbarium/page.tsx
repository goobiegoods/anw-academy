import { notFound } from "next/navigation";
import { isOn } from "@/lib/flags";
import { allHerbLessons } from "@/lib/garden/lessons";
import { renderHerbarium } from "@/lib/garden/herbarium";
import "@/components/garden/garden.css";

export const metadata = {
  title: "The Herbarium · Academy of Natural Wellness",
  description: "Every plant in the Academy's physic garden as a plain list: how each herb is taken, what to watch for, and where it is taught.",
};

export default async function HerbariumPage() {
  if (!(await isOn("world.explore"))) notFound();
  const month = Number(new Intl.DateTimeFormat("en-US", { month: "numeric", timeZone: "America/Los_Angeles" }).format(new Date()));
  return <div dangerouslySetInnerHTML={{ __html: renderHerbarium(allHerbLessons(), month) }} />;
}
