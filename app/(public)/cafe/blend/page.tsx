import Link from "next/link";
import { notFound } from "next/navigation";
import { HERBS, ELIXIRS, AVOID_IN_PREGNANCY, AVOID_FOR_CHILDREN, STRONG_WITH_MEDICINES, COLD_WATER, HARD } from "@/lib/cafe";
import { herbSvg } from "@/lib/cafe/art";
import { isOn } from "@/lib/flags";
import BlendingTable, { type BlendHerb } from "@/components/cafe/BlendingTable";
import { Eyebrow } from "@/components/ds";
import "@/components/cafe/cafe.css";

export const metadata = { title: "The blending table · The Café · Academy of Natural Wellness" };

export default async function BlendPage() {
  if (!(await isOn("cafe"))) notFound();
  const herbs: BlendHerb[] = HERBS.map((h) => ({
    key: h.key, common: h.common, latin: h.latin, part: h.part, svg: herbSvg(h.art),
    taste: h.taste, temp: h.temp, moisture: h.moisture, caution: h.caution,
    hard: HARD(h.part, h.key), cold: COLD_WATER.has(h.key),
    preg: AVOID_IN_PREGNANCY.has(h.key), kids: AVOID_FOR_CHILDREN.has(h.key), meds: STRONG_WITH_MEDICINES.has(h.key),
  }));
  const cups = ELIXIRS.map((e) => ({ slug: e.slug, name: e.name, herbs: e.herbs }));
  return (
    <div className="cafe cafe-blendpage">
      <nav className="cafe-crumbs" aria-label="Where you are"><Link href="/cafe">The Café</Link><span aria-hidden="true">›</span><span>The blending table</span></nav>
      <header className="cafe-head cafe-head--plain">
        <div>
          <Eyebrow>The long table by the window</Eyebrow>
          <h1>The blending table</h1>
          <p className="cafe-lede">A blend is built the way a cook builds a sauce: a main herb, a supporting one, and something that ties them together. Take jars down from the shelf and the table will read your blend the way an herbalist would, cautions and all.</p>
        </div>
      </header>
      <BlendingTable herbs={herbs} cups={cups} />
    </div>
  );
}
