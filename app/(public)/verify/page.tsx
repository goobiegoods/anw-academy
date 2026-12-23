import Link from "next/link";
import { redirect } from "next/navigation";
import { registerEntries } from "@/lib/credentials";
import { Eyebrow, Paper, LetterHead, Seal } from "@/components/ds";
import { formatDate } from "@/lib/utils";
import TrustMarks from "@/components/site/TrustMarks";

export const metadata = { title: "The Register · Academy of Natural Wellness" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ code?: string; after?: string }> }) {
  const { code, after } = await searchParams;
  if (code && code.trim()) redirect(`/verify/${encodeURIComponent(code.trim())}`);
  const { entries, next } = process.env.DATABASE_URL ? await registerEntries(25, after) : { entries: [], next: null };
  return (
    <div>
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: 40, alignItems: "center" }}>
          <div>
            <Eyebrow>The public register</Eyebrow>
            <h1 className="display" style={{ margin: "16px 0 18px" }}>Look up a <em>diploma.</em></h1>
            <p className="lede">Every diploma the Academy confers is entered here under its own number. Enter a certificate number, or a student number, to see the entry.</p>
            <form className="lookup on-night" action="/verify" method="get" role="search" aria-label="Look up a diploma" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22, maxWidth: 560 }}>
              <label className="sr" htmlFor="code">Certificate or student number</label>
              <input className="input" id="code" name="code" placeholder="e.g. ANW-2026-00000-01" autoComplete="off" required style={{ flex: "1 1 240px" }} />
              <button className="btn btn--gold" type="submit">Look it up</button>
            </form>
          </div>
          <Seal size={200} orbit />
        </div>
      </section>
      <div className="wrap" style={{ paddingBottom: 40 }}>
        <TrustMarks only={["register", "scan", "scope", "syllabus"]} heading="What an entry means" />
      </div>
      <section className="section rule-top" aria-labelledby="reg-h">
        <div className="wrap">
          <Paper className="paper-pad">
            <LetterHead left="Register of diplomas" right="Vol. I" />
            <h2 id="reg-h" className="h3" style={{ marginBottom: 12 }}>Entries</h2>
            {entries.length === 0 ? <p className="muted">No diplomas have been entered yet.</p> : (
              <div style={{ overflowX: "auto" }}>
                <table className="ledger" style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead><tr><th scope="col">ENTERED</th><th scope="col">GRADUATE</th><th scope="col">DIPLOMA</th><th scope="col">NUMBER</th></tr></thead>
                  <tbody>
                    {entries.map((e) => (
                      <tr key={e.number}><td className="mono">{e.conferredAt ? formatDate(e.conferredAt) : "—"}</td><td>{e.holderName}</td><td>{e.award}</td><td className="mono"><Link href={`/verify/${encodeURIComponent(e.number)}`} style={{ color: "var(--copper-deep)" }}>{e.number}</Link></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {next ? <p style={{ marginTop: 18 }}><Link href={`/verify?after=${next}`} style={{ color: "var(--copper-deep)" }}>Earlier entries →</Link></p> : null}
          </Paper>
        </div>
      </section>
      <style>{`.ledger th{text-align:left;font-family:var(--f-typed);font-size:10.5px;letter-spacing:.14em;color:var(--on-paper-faint);font-weight:500;padding:10px 12px;border-bottom:2px solid var(--sepia)}.ledger td{padding:14px 12px;border-bottom:1px solid var(--paper-rule)}.ledger td.mono{font-family:var(--f-typed);font-size:12.5px}`}</style>
    </div>
  );
}
