import Link from "next/link";
import { notFound } from "next/navigation";
import { isOn } from "@/lib/flags";
import { HERBS, HERB_BY_KEY, ROOM_BY_KEY } from "@/lib/garden/herbs";
import { lessonsFor } from "@/lib/garden/lessons";
import { cafeFor } from "@/lib/garden/cafe";
import { renderHerbCard } from "@/lib/garden/walk";
import { Paper, ButtonLink } from "@/components/ds";
import "@/components/garden/garden.css";

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }) {
  const h = HERB_BY_KEY.get((await params).key);
  if (!h) return {};
  return { title: `${h.common} (${h.latin}) · The Herbarium · Academy of Natural Wellness`, description: `${h.meet} ${h.care}` };
}

/** One herb, on paper: the same card the garden walk opens, with a way back into the garden. */
export default async function HerbPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const h = HERB_BY_KEY.get(key);
  if (!h || !(await isOn("world.explore"))) notFound();
  const i = HERBS.indexOf(h);
  const prev = HERBS[(i - 1 + HERBS.length) % HERBS.length];
  const next = HERBS[(i + 1) % HERBS.length];
  const room = ROOM_BY_KEY.get(h.room)!;
  return (
    <div className="hp">
      <nav className="hp-crumbs" aria-label="Breadcrumb"><Link href="/garden">The garden</Link><span aria-hidden="true">/</span><Link href="/garden/herbarium">Herbarium</Link><span aria-hidden="true">/</span><span>{room.name}</span></nav>
      <Paper as="article" className="hp-paper">
        <div dangerouslySetInnerHTML={{ __html: renderHerbCard(h, lessonsFor(h.key), cafeFor(h.key), { headingLevel: 1 }) }} />
      </Paper>
      <div className="hp-walk">
        <ButtonLink href={`/garden#${h.key}`}>See it growing in the garden</ButtonLink>
        <ButtonLink href="/garden/herbarium" variant="ghost">Every herb</ButtonLink>
      </div>
      <nav className="hp-next" aria-label="More herbs">
        <Link href={`/garden/herbs/${prev.key}`} rel="prev">← {prev.common}</Link>
        <Link href={`/garden/herbs/${next.key}`} rel="next">{next.common} →</Link>
      </nav>
    </div>
  );
}
