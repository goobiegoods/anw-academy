import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { COPY } from "@/lib/copy-registry";
import { saveCopy, resetCopy } from "@/lib/office/actions";
import { PageHead, Card, Flash, Save } from "@/components/office/ui";

export const metadata = { title: "Words on the site · The Office" };

export default async function SiteCopyPage({ searchParams }: { searchParams: Promise<{ group?: string; saved?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const groups = [...new Set(Object.values(COPY).map((e) => e.group))];
  const group = groups.includes(sp.group ?? "") ? sp.group! : groups[0];
  const rows = await prisma.siteCopy.findMany();
  const edited = new Map(rows.map((r) => [r.key, r]));
  const entries = Object.entries(COPY).filter(([, e]) => e.group === group);
  const placeholders = Object.entries(COPY).filter(([k, e]) => (edited.get(k)?.value ?? e.default).includes("[PLACEHOLDER") || /\[[A-Z][^\]]*\]/.test(edited.get(k)?.value ?? e.default));

  return (
    <div>
      <PageHead eyebrow="The Academy" title="Words on the site" lede="Every passage visitors and students read: the homepage, the founder's letter, tuition, and the facts still marked [PLACEHOLDER]. Change the words and save; the site updates at once. Clear a box to go back to the original wording." />
      <Flash sp={sp} />
      {placeholders.length ? (
        <Card title={`Still to fill in · ${placeholders.length}`}>
          <p className="o-muted" style={{ marginTop: 0 }}>These still show a visible [PLACEHOLDER] on the site.</p>
          <ul style={{ margin: 0, paddingLeft: "1.2em", lineHeight: 1.8 }}>
            {placeholders.map(([k, e]) => <li key={k}><Link className="o-office-link" href={`/admin/site?group=${encodeURIComponent(e.group)}#${k}`}>{e.group} · {e.label}</Link></li>)}
          </ul>
        </Card>
      ) : null}
      <nav className="o-tabs" aria-label="Groups">
        {groups.map((g) => <Link key={g} href={`/admin/site?group=${encodeURIComponent(g)}`} aria-current={g === group ? "page" : undefined}>{g}</Link>)}
      </nav>
      <form action={saveCopy}>
        <input type="hidden" name="_group" value={group} />
        <Card title={group} aside={<Save label="Save these words" />}>
          {entries.map(([key, e]) => {
            const row = edited.get(key);
            const value = row?.value ?? e.default;
            const id = `f-copy:${key}`;
            return (
              <div key={key} className="o-field" id={key}>
                <label htmlFor={id}>{e.label}{row ? " · edited" : ""}{e.kind === "placeholder" ? " · a fact to supply" : ""}</label>
                {e.kind === "line" || (e.kind === "placeholder" && !value.includes("\n") && value.length < 90)
                  ? <input id={id} name={`copy:${key}`} defaultValue={value} />
                  : <textarea id={id} name={`copy:${key}`} defaultValue={value} rows={Math.min(14, Math.max(3, Math.ceil(value.length / 90) + value.split("\n").length))} />}
                {row ? <details className="o-default"><summary>The original wording</summary>{e.default}</details> : null}
              </div>
            );
          })}
          <Save label="Save these words" />
        </Card>
      </form>
      {entries.some(([k]) => edited.has(k)) ? (
        <Card title="Go back to the original wording">
          {entries.filter(([k]) => edited.has(k)).map(([k, e]) => (
            <form key={k} action={resetCopy} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
              <input type="hidden" name="key" value={k} /><input type="hidden" name="_group" value={group} />
              <span style={{ flex: 1 }}>{e.label}</span>
              <button className="o-btn o-btn--ghost" type="submit">Restore</button>
            </form>
          ))}
        </Card>
      ) : null}
    </div>
  );
}
