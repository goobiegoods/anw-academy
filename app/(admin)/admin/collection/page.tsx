import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { PLANTS } from "@/lib/world/plants";
import { plateSvg } from "@/lib/world/botanical";
import { saveCollectible } from "@/lib/office/actions";
import { PageHead, Card, Flash, Field, Select, Save } from "@/components/office/ui";

export const metadata = { title: "Plates & seals · The Office" };

export default async function CollectionOffice({ searchParams }: { searchParams: Promise<{ course?: string; saved?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const courses = await prisma.course.findMany({ orderBy: [{ school: { order: "asc" } }, { order: "asc" }], select: { id: true, title: true, school: { select: { name: true } }, modules: { orderBy: { order: "asc" }, select: { id: true, title: true, lessons: { orderBy: { order: "asc" }, select: { id: true, title: true } } } } } });
  const course = courses.find((c) => c.id === sp.course) ?? courses[0];
  const lessonIds = course?.modules.flatMap((m) => m.lessons.map((l) => l.id)) ?? [];
  const moduleIds = course?.modules.map((m) => m.id) ?? [];
  const items = course ? await prisma.collectible.findMany({ where: { OR: [{ sourceType: "lesson", sourceId: { in: lessonIds } }, { sourceType: "module", sourceId: { in: moduleIds } }] }, include: { _count: { select: { earned: true } } } }) : [];
  const bySource = new Map(items.map((i) => [i.sourceId, i]));
  const plantOptions = [...PLANTS.map((p) => ({ value: p.art, label: `${p.common} (${p.latin})` }))];
  return (
    <div>
      <PageHead eyebrow="The Academy" title="Plates & seals" lede="Each lesson letter presses a herbarium plate when a student finishes it; each module strikes a wax seal. Choose the plant for each plate and how it's named." />
      <Flash sp={sp} />
      <form method="get" style={{ marginBottom: 18, display: "flex", gap: 10, alignItems: "end", flexWrap: "wrap" }}>
        <div style={{ minWidth: 320 }}><Select label="Course" name="course" defaultValue={course?.id} options={courses.map((c) => ({ value: c.id, label: `${c.school.name} · ${c.title}` }))} /></div>
        <div style={{ marginBottom: 16 }}><button className="o-btn o-btn--ghost" type="submit">Show</button></div>
      </form>
      {course?.modules.map((m) => {
        const seal = bySource.get(m.id);
        return (
          <Card key={m.id} title={m.title} aside={seal ? <span className="o-muted">Seal: {seal.title} · struck {seal._count.earned} times</span> : null}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: 18 }}>
              {m.lessons.map((l) => {
                const p = bySource.get(l.id);
                if (!p) return <p key={l.id} className="o-muted">{l.title}: no plate.</p>;
                const known = PLANTS.some((x) => x.art === p.artKey);
                return (
                  <form key={l.id} action={saveCollectible} id={p.key} style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: 14, borderTop: "1px solid #e2d6b8", paddingTop: 12 }}>
                    <input type="hidden" name="key" value={p.key} /><input type="hidden" name="_course" value={course.id} />
                    <figure className="plate ds-root" style={{ margin: 0, background: "#f4ecd8", padding: 8, border: "1px solid #d8cba9" }}>
                      <span style={{ display: "block" }} dangerouslySetInnerHTML={{ __html: plateSvg(p.artKey) }} />
                      <figcaption style={{ fontStyle: "italic", fontSize: ".8rem", textAlign: "center" }}>{p.latinName ?? p.title}</figcaption>
                    </figure>
                    <div>
                      <p style={{ margin: "0 0 8px" }}><Link className="o-office-link" href={`/admin/lessons/${l.id}`}>{l.title.split(" — ")[0]}</Link> <span className="o-muted">· pressed {p._count.earned} times</span></p>
                      <Select label="Drawing" name="artKey" defaultValue={p.artKey} uid={p.key} options={known ? plantOptions : [{ value: p.artKey, label: `Custom (${p.artKey})` }, ...plantOptions]} />
                      <Field label="Name" name="title" defaultValue={p.title} uid={p.key} />
                      <Field label="Latin name" name="latinName" defaultValue={p.latinName} uid={p.key} />
                      <Save />
                    </div>
                  </form>
                );
              })}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
