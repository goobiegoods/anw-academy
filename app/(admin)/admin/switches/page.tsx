import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { FLAG_DEFAULTS, FLAG_KEYS } from "@/lib/flags-registry";
import { saveFlag } from "@/lib/office/actions";
import { PageHead, Card, Flash, Check, Field, Row, Save, Pill } from "@/components/office/ui";

export const metadata = { title: "Switches · The Office" };

export default async function SwitchesPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const rows = new Map((await prisma.featureFlag.findMany()).map((r) => [r.key, r]));
  return (
    <div>
      <PageHead eyebrow="The Academy" title="Switches" lede="Each part of the Academy that can be turned on gradually has a switch. Turn it on for everyone, for some roles, for a share of students, or only for named people to try first." />
      <Flash sp={sp} />
      {FLAG_KEYS.map((key) => {
        const d = FLAG_DEFAULTS[key];
        const r = rows.get(key);
        const enabled = r ? r.enabled : d.default;
        return (
          <form key={key} action={saveFlag} id={key}>
            <input type="hidden" name="key" value={key} />
            <Card title={d.title} aside={<span style={{ display: "flex", gap: 8 }}>{enabled ? <Pill tone="good">On</Pill> : <Pill tone="off">Off</Pill>}{!d.ready ? <Pill tone="warn">Not built yet</Pill> : null}<Pill>Hinge {d.hinge}</Pill></span>}>
              <p className="o-muted" style={{ marginTop: 0 }}>{d.description}</p>
              <Check name="enabled" label="Switched on" defaultChecked={enabled} />
              <details>
                <summary className="o-office-link" style={{ cursor: "pointer", marginBottom: 12 }}>Who sees it</summary>
                <Row>
                  <Field label="Share of people (%)" name="rolloutPercent" type="number" defaultValue={r?.rolloutPercent ?? 100} hint="100 means everyone it applies to." width="200px" />
                  <Field label="Only these roles" name="roles" defaultValue={r?.roles.join(", ") ?? ""} placeholder="STUDENT, MENTOR" hint="Leave empty for everyone." />
                </Row>
                <Field label="Always on for these people (emails)" name="allowlist" defaultValue={r?.allowlist.join(", ") ?? ""} placeholder="you@example.com" hint="Useful for trying something before switching it on." />
              </details>
              <Save />
            </Card>
          </form>
        );
      })}
    </div>
  );
}
