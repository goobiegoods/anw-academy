import Link from "next/link";
import { getCopy, paragraphs } from "@/lib/copy";
import { publishedStandards, parseMemberships, parseStudentWords } from "@/lib/standing";
import TrustMarks from "@/components/site/TrustMarks";
import { checkoutReady } from "@/lib/billing";
import { Eyebrow, GoldTitle, Paper, LetterHead, Seal, ButtonLink, LinkArrow, Placeholderish } from "@/components/ds";
import "./standing.css";

export const metadata = {
  title: "The Academy's standing · Academy of Natural Wellness",
  description: "What the Academy of Natural Wellness is and isn't, its published course of study, how to check a diploma, and how tuition is paid.",
};

const n = (v: number) => v.toLocaleString("en-US");

export default async function StandingPage() {
  const c = await getCopy();
  const standards = await publishedStandards();
  const total = standards.reduce(
    (t, s) => ({ courses: t.courses + s.courses, modules: t.modules + s.modules, lessons: t.lessons + s.lessons, hours: t.hours + s.hours, wu: t.wu + s.wu }),
    { courses: 0, modules: 0, lessons: 0, hours: 0, wu: 0 },
  );
  const memberships = parseMemberships(c("standing.memberships"));
  const words = parseStudentWords(c("standing.reviews"));
  const road = c("standing.road").trim();
  const online = checkoutReady();

  return (
    <div className="standing">
      <section className="section" style={{ paddingBottom: 48 }}>
        <div className="wrap st-hero">
          <div>
            <Eyebrow>The Academy&apos;s standing</Eyebrow>
            <GoldTitle as="h1" className="display" value="Everything here|you can check." style={{ margin: "16px 0 20px" }} />
            <p className="lede">{c("standing.intro")}</p>
            <nav aria-label="On this page" className="st-toc typed">
              <a href="#what-we-are">What we are</a>
              <a href="#standards">Course of study</a>
              <a href="#register">Checking a diploma</a>
              <a href="#memberships">Memberships</a>
              <a href="#words">Students</a>
              <a href="#payments">Tuition</a>
            </nav>
          </div>
          <Seal size={210} orbit />
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="marks-h" style={{ paddingBlock: 64 }}>
        <div className="wrap">
          <h2 id="marks-h" className="sr">What you can check for yourself</h2>
          <TrustMarks variant="band" heading="What you can check for yourself" />
        </div>
      </section>

      <section className="section rule-top" id="what-we-are" aria-labelledby="wwa-h">
        <div className="wrap--narrow">
          <Paper as="article" className="paper-pad" fold>
            <LetterHead left="A plain account" right="The Registrar" />
            <h2 id="wwa-h" className="h3" style={{ marginBottom: 16 }}>What the Academy is, and what it isn&apos;t</h2>
            {paragraphs(c("standing.whatWeAre")).map((p, i) => <p key={i}>{p}</p>)}
            <p className="st-small">{c("footer.disclaimer")}</p>
          </Paper>
        </div>
      </section>

      <section className="section rule-top" id="standards" aria-labelledby="std-h">
        <div className="wrap">
          <Eyebrow>Published standards</Eyebrow>
          <GoldTitle id="std-h" className="h2" value="The whole course of study,|before you apply." style={{ margin: "16px 0 18px", maxWidth: "18em" }} />
          <p className="lede" style={{ maxWidth: "36em" }}>Every school publishes all of its courses, modules and lesson titles. These figures are counted straight from that curriculum. Hours are the Academy&apos;s estimate of study time; Wellness Units are its own credit, earned one passed assessment at a time.</p>
          <Paper className="paper-pad" style={{ marginTop: 30 }}>
            <LetterHead left="Course of study" right={`${standards.length} schools`} />
            <div style={{ overflowX: "auto" }}>
              <table className="st-table">
                <caption className="sr">Courses, modules, lessons, study hours and Wellness Units in each school</caption>
                <thead>
                  <tr><th scope="col">SCHOOL</th><th scope="col">COURSES</th><th scope="col">MODULES</th><th scope="col">LESSONS</th><th scope="col">HOURS</th><th scope="col">WU</th></tr>
                </thead>
                <tbody>
                  {standards.map((s) => (
                    <tr key={s.slug}>
                      <th scope="row"><Link href={`/schools/${s.slug}`}>{s.name}</Link></th>
                      <td>{n(s.courses)}</td><td>{n(s.modules)}</td><td>{n(s.lessons)}</td><td>{n(s.hours)}</td><td>{n(s.wu)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr><th scope="row">The Academy</th><td>{n(total.courses)}</td><td>{n(total.modules)}</td><td>{n(total.lessons)}</td><td>{n(total.hours)}</td><td>{n(total.wu)}</td></tr>
                </tfoot>
              </table>
            </div>
            <p className="st-small" style={{ marginTop: 16 }}>Open any school to read its syllabus lesson by lesson. <Link href="/about/methodology">How lessons, examinations and Wellness Units work →</Link></p>
          </Paper>
        </div>
      </section>

      <section className="section rule-top" id="register" aria-labelledby="reg-h">
        <div className="wrap st-two">
          <div>
            <Eyebrow>The public register</Eyebrow>
            <GoldTitle id="reg-h" className="h2" value="How anyone can|check a diploma." style={{ margin: "16px 0 18px" }} />
            <p className="lede">A client, an employer or another school doesn&apos;t have to take a graduate&apos;s word for it, or ours.</p>
            <form className="lookup on-night st-lookup" action="/verify" method="get" role="search" aria-label="Look up a diploma">
              <label className="sr" htmlFor="st-code">Certificate or student number</label>
              <input className="input" id="st-code" name="code" placeholder="e.g. ANW-2026-00000-01" autoComplete="off" required />
              <button className="btn btn--ghost" type="submit">Look it up</button>
            </form>
          </div>
          <ol className="st-steps">
            <li><span className="typed">01</span><div><h3>The number</h3><p>Every diploma carries its own certificate number, printed on its face.</p></div></li>
            <li><span className="typed">02</span><div><h3>The code</h3><p>Scan the code on the diploma, or type the number into the register.</p></div></li>
            <li><span className="typed">03</span><div><h3>The entry</h3><p>The register shows the graduate&apos;s name, the diploma and the date it was conferred. If there is no entry, there is no diploma.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="section rule-top" id="memberships" aria-labelledby="mem-h">
        <div className="wrap--narrow">
          <Eyebrow>Memberships &amp; outside listings</Eyebrow>
          <h2 id="mem-h" className="h2" style={{ margin: "16px 0 18px" }}>Who else <em>vouches for us.</em></h2>
          {memberships.length ? (
            <ul className="st-members">
              {memberships.map((m) => (
                <li key={m.name}>
                  <Seal size={40} />
                  <div>
                    <p className="st-member-name">{m.name}</p>
                    {m.meaning ? <p className="muted" style={{ margin: 0 }}>{m.meaning}</p> : null}
                    {m.href ? <a href={m.href} rel="noopener" target="_blank" className="st-check">Check it on their site ↗</a> : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="lede">The Academy doesn&apos;t hold any outside memberships or listings yet. When it does, each one will be listed here with a link to that body&apos;s own page, so you can check it there and not just here.</p>
          )}
        </div>
      </section>

      <section className="section rule-top" id="words" aria-labelledby="words-h">
        <div className="wrap--narrow">
          <Eyebrow>In students&apos; own words</Eyebrow>
          <h2 id="words-h" className="h2" style={{ margin: "16px 0 18px" }}>What students <em>say.</em></h2>
          {words.length ? (
            <div className="st-words">
              {words.map((w, i) => (
                <Paper as="figure" key={i} className="paper-pad" style={{ margin: 0 }}>
                  <blockquote className="typedtext" style={{ margin: 0 }}>{w.words}</blockquote>
                  <figcaption className="st-small" style={{ marginTop: 12 }}>{w.who}{w.school ? ` · ${w.school}` : ""}</figcaption>
                </Paper>
              ))}
            </div>
          ) : (
            <p className="lede">Students&apos; words will appear here with their names and their permission, once they share them. None will ever be written by us, and we won&apos;t show a star rating we didn&apos;t earn.</p>
          )}
        </div>
      </section>

      <section className="section rule-top" id="payments" aria-labelledby="pay-h">
        <div className="wrap--narrow">
          <Eyebrow>Tuition</Eyebrow>
          <h2 id="pay-h" className="h2" style={{ margin: "16px 0 18px" }}>Paying, <em>plainly.</em></h2>
          <p className="lede">Tuition is <Placeholderish text={c("tuition.summary")} /></p>
          {online
            ? <p>When you pay online, you pay on Stripe&apos;s own checkout page. Your card number goes to Stripe, not to the Academy, and we never see or store it.</p>
            : <p>Online payment isn&apos;t open yet. For now, the Registrar enrols each student by hand.</p>}
          <p className="muted">{c("tuition.refunds")}</p>
        </div>
      </section>

      {road ? (
        <section className="section rule-top" aria-labelledby="road-h">
          <div className="wrap--narrow">
            <Eyebrow>Ahead</Eyebrow>
            <h2 id="road-h" className="h2" style={{ margin: "16px 0 18px" }}>What we&apos;re <em>working toward.</em></h2>
            {paragraphs(road).map((p, i) => <p key={i} className="lede">{p}</p>)}
          </div>
        </section>
      ) : null}

      <section className="section rule-top" aria-labelledby="close-h">
        <div className="wrap st-close">
          <h2 id="close-h" className="h3">Read the first lesson, then decide.</h2>
          <div className="row" style={{ justifyContent: "center" }}>
            <ButtonLink href="/first-letter">Read the first lesson</ButtonLink>
            <ButtonLink href="/admissions" variant="ghost">Apply for admission</ButtonLink>
          </div>
          <LinkArrow href="/about/founder">Why the school exists, from its founder</LinkArrow>
        </div>
      </section>
    </div>
  );
}
