import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCopy, paragraphs, lines } from "@/lib/copy";
import { getSchools } from "@/lib/schools";
import { catalogCourses } from "@/lib/catalog-view";
import { registerEntries } from "@/lib/credentials";
import SceneStage from "@/components/world/SceneStage";
import HourLine from "@/components/site/HourLine";
import TrustMarks from "@/components/site/TrustMarks";
import { CAMERAS } from "@/lib/world/scene";
import { GoldTitle, Eyebrow, Paper, LetterHead, Seal, Stamp, Signature, ButtonLink, LinkArrow, Placeholderish } from "@/components/ds";
import { formatDate } from "@/lib/utils";
import "./home.css";

export default async function HomePage() {
  const c = await getCopy();
  const schools = await getSchools();
  const heart = schools.find((s) => s.isHeart) ?? schools[0];
  const [heartCourses, register] = await Promise.all([
    heart && process.env.DATABASE_URL ? prisma.course.findMany({ where: { schoolId: heart.id, status: "published" }, orderBy: { order: "asc" }, select: { id: true, title: true, level: true, slug: true } }) : Promise.resolve(heart ? catalogCourses(heart.slug).map(({ id, title, level, slug }) => ({ id, title, level, slug })) : []),
    process.env.DATABASE_URL ? registerEntries(3) : Promise.resolve({ entries: [], next: null }),
  ]);
  const steps = lines(c("home.method.steps")).map((l) => { const i = l.indexOf(":"); return { t: l.slice(0, i), b: l.slice(i + 1).trim() }; });
  const ordered = [...schools].sort((a, b) => Number(b.isHeart) - Number(a.isHeart) || a.order - b.order);

  return (
    <>
      <div className="hero">
        <div className="hero-scene" aria-hidden="true">
          <SceneStage scene="campus" camera={CAMERAS.campusHero} align="xMaxYMid" schools={schools} interactive={false} label="The Academy garden" />
        </div>
        <section className="wrap hero-copy" aria-labelledby="hero-h">
          <Eyebrow>{c("home.eyebrow")}</Eyebrow>
          <GoldTitle as="h1" id="hero-h" className="display" value={c("home.headline")} style={{ margin: "18px 0 22px" }} />
          <p className="lede">{c("home.lede")}</p>
          <div className="row" style={{ marginTop: 30 }}>
            <ButtonLink href="/first-letter">{c("home.cta.primary")}</ButtonLink>
            <ButtonLink href="/schools" variant="ghost">{c("home.cta.secondary")}</ButtonLink>
          </div>
          <p className="facts">{lines(c("home.facts")).map((f) => <span key={f}>{f}</span>)}</p>
        </section>
        <HourLine className="hero-hour" lines={{ dawn: c("home.hour.dawn"), day: c("home.hour.day"), dusk: c("home.hour.dusk"), night: c("home.hour.night") }} />
      </div>

      {heart ? (
        <section className="section" aria-labelledby="homeo-h">
          <div className="wrap heart">
            <div>
              <Eyebrow>School {heart.numeral} · {heart.placeName}</Eyebrow>
              <GoldTitle id="homeo-h" className="h2" value={c("home.heart.title")} style={{ margin: "16px 0 20px" }} />
              <p className="lede">{c("home.heart.lede")}</p>
              <p className="muted" style={{ fontSize: "1.12rem" }}>{c("home.heart.honest")}</p>
              <LinkArrow href={`/schools/${heart.slug}`}>The full course of study</LinkArrow>
            </div>
            <Paper as="article" fold className="paper-pad" aria-label={`The course of study in ${heart.shortName}`}>
              <LetterHead left={`Course of study · School ${heart.numeral}`} right={`${heartCourses.length} courses`} />
              <h3 className="h3">{heart.shortName}</h3>
              <ol className="contents">
                {heartCourses.map((co, i) => (
                  <li key={co.id}><span className="no">{heart.catalogueNo}.{i + 1}</span><Link className="t" href={`/schools/${heart.slug}#${co.slug}`}>{co.title}</Link><span className="lv">LEVEL {co.level}</span></li>
                ))}
              </ol>
              <p className="hand" style={{ fontSize: "1.2rem", margin: "22px 0 0", paddingLeft: 18, borderLeft: "2px solid rgba(168,88,46,.45)" }}>{c("home.heart.margin")}</p>
            </Paper>
          </div>
        </section>
      ) : null}

      <section className="section rule-top" id="schools" aria-labelledby="schools-h">
        <div className="wrap">
          <div className="row between" style={{ alignItems: "end" }}>
            <div>
              <Eyebrow>The prospectus</Eyebrow>
              <GoldTitle id="schools-h" className="h2" value={c("home.schools.title")} style={{ marginTop: 16 }} />
            </div>
            <p className="muted" style={{ maxWidth: "26em", margin: 0 }}>{c("home.schools.lede")}</p>
          </div>
          <ol className="catalogue">
            {ordered.map((s) => (
              <li key={s.id} className={s.isHeart ? "heart-row" : ""}>
                <Link href={`/schools/${s.slug}`}>
                  <span className="num">{s.numeral}</span>
                  <span><span className="cat-name">{s.shortName}</span><span className="typed where">{s.placeName}</span></span>
                  <p>{s.tagline}</p>
                  <span className="link-arrow go">Enter</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section rule-top" id="method" aria-labelledby="method-h">
        <div className="wrap">
          <Eyebrow>How we teach</Eyebrow>
          <GoldTitle id="method-h" className="h2" value={c("home.method.title")} style={{ margin: "16px 0 18px", maxWidth: "16em" }} />
          <p className="lede">{c("home.method.lede")}</p>
          <ol className="post">
            {steps.map((s, i) => <li key={s.t}><span className="typed faint">{String(i + 1).padStart(2, "0")}</span><h3>{s.t}</h3><p>{s.b}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="mentor-h">
        <div className="wrap returned">
          <Paper as="figure" className="sheet" style={{ margin: 0 }}>
            <LetterHead left="An example letter" right="Returned" />
            {paragraphs(c("home.mentor.sample")).map((p, i) => <p key={i} className="typedtext">{p}</p>)}
            <p className="hand note">{c("home.mentor.note")}</p>
            <p style={{ margin: "26px 0 0", textAlign: "right" }}><Signature style={{ fontSize: "1.9rem" }}>your mentor</Signature></p>
            <figcaption className="sr">An example of returned coursework: a student&apos;s typed letter with the mentor&apos;s note in the margin.</figcaption>
          </Paper>
          <div>
            <Eyebrow>The mentor</Eyebrow>
            <GoldTitle id="mentor-h" className="h2" value={c("home.mentor.title")} style={{ margin: "16px 0 20px" }} />
            <p className="lede">{c("home.mentor.lede")}</p>
            <p className="faint" style={{ fontSize: "1rem" }}>The letter shown is an example written for this page.</p>
          </div>
        </div>
      </section>

      <section className="section rule-top" id="standing" aria-labelledby="standing-h">
        <div className="wrap">
          <div className="row between" style={{ alignItems: "end", marginBottom: 34 }}>
            <div>
              <Eyebrow>Before you trust us</Eyebrow>
              <GoldTitle id="standing-h" className="h2" value="Don't take our word.|Check it." style={{ marginTop: 16 }} />
            </div>
            <p className="muted" style={{ maxWidth: "26em", margin: 0 }}>Every mark below is something you can open and see for yourself. We don&apos;t show badges we haven&apos;t earned.</p>
          </div>
          <TrustMarks variant="band" />
        </div>
      </section>

      <section className="section rule-top" id="register" aria-labelledby="reg-h">
        <div className="wrap register">
          <div>
            <Eyebrow>The public register</Eyebrow>
            <GoldTitle id="reg-h" className="h2" value={c("home.register.title")} style={{ margin: "16px 0 20px" }} />
            <p className="lede">{c("home.register.lede")}</p>
            <form className="lookup on-night" action="/verify" method="get" role="search" aria-label="Look up a diploma">
              <label className="sr" htmlFor="cert">Certificate or student number</label>
              <input className="input" id="cert" name="code" placeholder="e.g. ANW-2026-00000-01" autoComplete="off" required />
              <button className="btn btn--ghost" type="submit">Look it up</button>
            </form>
          </div>
          <Paper className="paper-pad" style={{ position: "relative" }}>
            {register.entries.length ? null : <Stamp>SPECIMEN</Stamp>}
            <LetterHead left="Register of diplomas" right="Vol. I" />
            <div style={{ overflowX: "auto" }}>
              <table className="ledger">
                <caption className="sr">{register.entries.length ? "The latest entries in the register of diplomas" : "Specimen entries from the register of diplomas"}</caption>
                <thead><tr><th scope="col">ENTERED</th><th scope="col">GRADUATE</th><th scope="col">DIPLOMA</th><th scope="col">NUMBER</th></tr></thead>
                <tbody>
                  {register.entries.length
                    ? register.entries.map((e) => (
                        <tr key={e.number}><td className="mono">{e.conferredAt ? formatDate(e.conferredAt) : "—"}</td><td>{e.holderName}</td><td>{e.award}</td><td className="mono"><Link href={`/verify/${encodeURIComponent(e.number)}`} style={{ color: "var(--copper-deep)" }}>{e.number}</Link></td></tr>
                      ))
                    : [0, 1].map((i) => <tr key={i}><td className="mono">[Date]</td><td>[Graduate Name]</td><td>{i ? "Herbal Medicine" : "Homeopathic Studies"}</td><td className="mono">[Certificate No.]</td></tr>)}
                  <tr className="yours"><td className="mono">—</td><td>your name, one day</td><td>—</td><td className="mono">—</td></tr>
                </tbody>
              </table>
            </div>
          </Paper>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="letter-h">
        <Paper as="article" className="paper-pad founder" style={{ position: "relative" }}>
          {c("founder.status").trim() ? <Stamp>{c("founder.status")}</Stamp> : null}
          <LetterHead left="From the founder" right={<Placeholderish text={c("founder.date")} />} />
          <h2 id="letter-h" className="h3" style={{ marginBottom: 18 }}>{c("founder.title")}</h2>
          {paragraphs(c("founder.body")).map((p, i) => <p key={i}><Placeholderish text={p} /></p>)}
          <p style={{ margin: "24px 0 0" }}><Signature><Placeholderish text={c("founder.signature")} /></Signature></p>
        </Paper>
      </section>

      <section className="section rule-top" id="apply" aria-labelledby="apply-h">
        <div className="wrap close">
          <Seal size={220} orbit />
          <GoldTitle id="apply-h" className="h2" value={c("home.close.title")} />
          <p className="lede" style={{ textAlign: "center" }}>{c("home.close.lede")}</p>
          <div className="row" style={{ justifyContent: "center" }}>
            <ButtonLink href="/admissions">Apply for admission</ButtonLink>
            <ButtonLink href="/first-letter" variant="ghost">{c("home.cta.primary")}</ButtonLink>
          </div>
          <p className="faint" style={{ fontSize: "1rem" }}>Tuition: <Placeholderish text={c("tuition.summary")} /> {c("tuition.refunds")}</p>
        </div>
      </section>
    </>
  );
}
