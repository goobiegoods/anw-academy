import Link from "next/link";
import { notFound } from "next/navigation";
import { elixirsWithHerb, tempWord, moistWord } from "@/lib/cafe";
import { herbsByRoom, gardenSpot } from "@/lib/cafe/garden";
import { herbSvg } from "@/lib/cafe/art";
import { authoredLessonTitle } from "@/lib/authored-overlay";
import { isOn } from "@/lib/flags";
import { Eyebrow } from "@/components/ds";
import "@/components/cafe/cafe.css";

export const metadata = { title: "The pantry · The Café · Academy of Natural Wellness" };

export default async function PantryPage() {
  if (!(await isOn("cafe"))) notFound();
  const rooms = herbsByRoom();
  return (
    <div className="cafe cafe-pantry">
      <nav className="cafe-crumbs" aria-label="Where you are"><Link href="/cafe">The Café</Link><span aria-hidden="true">›</span><span>The pantry</span></nav>
      <header className="cafe-head cafe-head--plain">
        <div>
          <Eyebrow>Behind the counter</Eyebrow>
          <h1>The pantry</h1>
          <p className="cafe-lede">Every herb the Café pours, drawn and labelled, in the order you meet them on the garden walk, room by room, and then the spices kept in the larder.</p>
        </div>
        <nav className="cafe-head-nav" aria-label="Beds">
          {rooms.map((r) => <a key={r.key} href={`#room-${r.key}`}>{r.name.replace(/^The /, "")}</a>)}
        </nav>
      </header>

      {rooms.map((room) => {
        const herbs = room.herbs;
        return (
          <section key={room.key} id={`room-${room.key}`} className="cafe-bedsec" aria-labelledby={`room-h-${room.key}`}>
            <div className="cafe-bedsec-head">
              <h2 id={`room-h-${room.key}`}>{room.numeral ? <span className="cafe-room-n">{room.numeral}</span> : null}{room.name}</h2>
              <p>{room.line}{room.numeral ? <> <Link href="/garden" className="link-arrow">Walk there</Link></> : null}</p>
            </div>
            <div className="cafe-herbs">
              {herbs.map((h) => {
                const cups = elixirsWithHerb(h.key);
                return (
                  <article key={h.key} id={h.key} className="cafe-herb">
                    <div className="cafe-herb-plate" dangerouslySetInnerHTML={{ __html: herbSvg(h.art) }} />
                    <div className="cafe-herb-body">
                      <h3>{h.common}</h3>
                      <p className="cafe-herb-latin">{h.latin} · {h.family}</p>
                      <p className="typed typed--plain faint cafe-herb-part">{h.part}</p>
                      <div className="cafe-tastes">{h.taste.map((t) => <span key={t} className={`taste taste-${t}`}>{t}</span>)}<span className="taste taste-temp">{tempWord(h.temp)} · {moistWord(h.moisture)}</span></div>
                      <p className="cafe-herb-note">{h.note}</p>
                      <p className="cafe-herb-caution"><span className="typed">Before you use it</span> {h.caution}</p>
                      {(() => { const spot = gardenSpot(h); return <p className="cafe-herb-where"><span className="typed">In the garden</span> {spot ? <Link href={spot.href}>Room {spot.numeral}, {spot.room}</Link> : "Not grown here; kept in the larder"}</p>; })()}
                      <div className="cafe-herb-links">
                        {cups.length ? <div><span className="typed">In the cups</span> {cups.map((c, i) => <span key={c.slug}>{i ? ", " : ""}<Link href={`/cafe/${c.slug}`}>{c.name}</Link></span>)}</div> : null}
                        <div><span className="typed">In the lessons</span> {h.lessons.map((l, i) => <span key={`${l.course}-${l.n}`}>{i ? ", " : ""}<Link href={`/cafe/lesson/${l.course}/${l.n}`}>{authoredLessonTitle(l.course, l.n, l.why)}</Link></span>)}</div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
      <p className="cafe-key-note" style={{ padding: "0 clamp(16px,4vw,48px) 80px" }}>The pantry is education. Before using any herb regularly, talk it over with your naturopath, herbalist, or whoever you consider your medical provider, especially in pregnancy, with children, or alongside medicines.</p>
    </div>
  );
}
