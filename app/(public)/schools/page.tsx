import Link from "next/link";
import { getSchools } from "@/lib/schools";
import { getCopy } from "@/lib/copy";
import { Eyebrow, GoldTitle, ButtonLink } from "@/components/ds";
import "../home.css";

export const metadata = { title: "The Schools · Academy of Natural Wellness" };

export default async function SchoolsPage() {
  const [schools, c] = await Promise.all([getSchools(), getCopy()]);
  const ordered = [...schools].sort((a, b) => Number(b.isHeart) - Number(a.isHeart) || a.order - b.order);
  return (
    <section className="section">
      <div className="wrap">
        <Eyebrow>The prospectus</Eyebrow>
        <GoldTitle as="h1" className="display" value={c("home.schools.title")} style={{ margin: "16px 0 18px" }} />
        <p className="lede">{c("home.schools.lede")}</p>
        <ol className="catalogue">
          {ordered.map((s) => (
            <li key={s.id} className={s.isHeart ? "heart-row" : ""}>
              <Link href={`/schools/${s.slug}`}>
                <span className="num">{s.numeral}</span>
                <span><span className="cat-name">{s.shortName}</span><span className="typed where">{s.placeName} · {s.courseCount} courses</span></span>
                <p>{s.tagline}</p>
                <span className="link-arrow go">Enter</span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="row" style={{ marginTop: 36 }}><ButtonLink href="/admissions">Apply for admission</ButtonLink><ButtonLink href="/garden" variant="ghost">See the garden</ButtonLink></div>
      </div>
    </section>
  );
}
