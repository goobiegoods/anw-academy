import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { RUNGS, byRung, measureSlots, ALL_SLOTS, MEASURE_PREFIX } from "@/lib/cafe";
import { saveCafeMeasures } from "@/lib/cafe/actions";
import { PageHead, Card, Flash, Save, Pill } from "@/components/office/ui";

export const metadata = { title: "The Café · The Office" };

export default async function AdminCafePage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const rows = await prisma.siteCopy.findMany({ where: { key: { startsWith: MEASURE_PREFIX } } });
  const values = new Map(rows.map((r) => [r.key, r.value]));
  const filled = ALL_SLOTS.filter((s) => values.get(s.key)?.trim()).length;

  return (
    <div>
      <PageHead
        eyebrow="The Academy"
        title="The Café"
        lede={<>Every amount, ratio, time and temperature in the Café&apos;s {ALL_SLOTS.length} measure spots, cup by cup. Until you write one, the Café shows its label in brackets as a visible gap. Type a time with its unit (&quot;10 minutes&quot;, &quot;1 hour&quot;) and the cup&apos;s step-by-step brewing gets a timer. Clear a box to put the gap back. <Link className="o-office-link" href="/cafe">Open the Café</Link></>}
      />
      <Flash sp={sp} />
      <Card title={`Written so far · ${filled} of ${ALL_SLOTS.length}`}>
        <p className="o-muted" style={{ margin: 0 }}>Jump to a cup:</p>
        <p style={{ lineHeight: 2, margin: "6px 0 0" }}>
          {RUNGS.flatMap((r) => byRung(r.key)).map((e) => {
            const slots = measureSlots(e);
            const done = slots.filter((s) => values.get(s.key)?.trim()).length;
            return <a key={e.slug} href={`#${e.slug}`} className="o-office-link" style={{ marginRight: 14, whiteSpace: "nowrap" }}>{e.name} <Pill tone={done === slots.length ? "good" : done ? "warn" : "off"}>{done}/{slots.length}</Pill></a>;
          })}
        </p>
      </Card>
      {RUNGS.map((r) => (
        <section key={r.key}>
          <h2 style={{ fontFamily: "var(--f-print)", fontSize: "1.6rem", margin: "34px 0 10px" }}>Rung {r.numeral} · {r.title} <span style={{ fontSize: "1rem", opacity: 0.7 }}>({r.method})</span></h2>
          {byRung(r.key).map((e) => {
            const slots = measureSlots(e);
            return (
              <form key={e.slug} action={saveCafeMeasures} id={e.slug}>
                <input type="hidden" name="_cup" value={e.slug} />
                <Card title={<>{e.name} <Link className="o-office-link" href={`/cafe/${e.slug}`} style={{ fontSize: "0.85rem", marginLeft: 8 }}>See the cup</Link></>} aside={<Save label="Save this cup" />}>
                  <ol style={{ margin: "0 0 14px", paddingLeft: "1.2em", lineHeight: 1.6, opacity: 0.85 }}>
                    {e.method.map((m, i) => <li key={i}>{m}</li>)}
                  </ol>
                  {slots.map((s) => {
                    const id = `f-${s.key}`;
                    return (
                      <div key={s.key} className="o-field">
                        <label htmlFor={id}>{s.label}{s.where !== "method" ? ` · ${s.where === "serve" ? "to serve" : "how it keeps"}` : ""}{values.get(s.key) ? " · written" : ""}</label>
                        <input id={id} name={`m:${s.key}`} defaultValue={values.get(s.key) ?? ""} placeholder="Your measure" maxLength={300} />
                      </div>
                    );
                  })}
                  <Save label="Save this cup" />
                </Card>
              </form>
            );
          })}
        </section>
      ))}
    </div>
  );
}
