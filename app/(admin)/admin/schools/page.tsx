import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { getSchools } from "@/lib/schools";
import { PLOTS, CAMERAS } from "@/lib/world/scene";
import SceneStage from "@/components/world/SceneStage";
import { PageHead, Card, Flash, Table, Pill, GhostLink } from "@/components/office/ui";

export const metadata = { title: "Schools · The Office" };

export default async function SchoolsOffice({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const [schools, counts] = await Promise.all([
    getSchools({ includeHidden: true }),
    prisma.school.findMany({ select: { id: true, published: true, _count: { select: { courses: true } } } }),
  ]);
  const byId = new Map(counts.map((c) => [c.id, c]));
  const freePlots = Object.entries(PLOTS).filter(([k]) => !schools.some((s) => s.placeKey === k));
  return (
    <div>
      <PageHead eyebrow="The Academy" title="Schools & the garden" lede="Each school has a place in the garden. Add a school here and it appears on the homepage, in the prospectus and in the garden, on the plot you choose." actions={<GhostLink href="/admin/schools/new">Add a school</GhostLink>} />
      <Flash sp={sp} />
      <Card title="The garden as it stands">
        <div style={{ background: "#0b1510" }} data-tod="dusk" className="ds-root">
          <SceneStage scene="campus" fit="meet" camera={schools.some((s) => s.placeKey && PLOTS[s.placeKey]?.free) ? CAMERAS.campusWide : CAMERAS.campusFull} schools={schools.filter((s) => byId.get(s.id)?.published)} interactive={false} label="The garden" />
        </div>
        <p className="o-muted" style={{ marginBottom: 0 }}>Free plots for new schools: {freePlots.map(([, p]) => p.name).join(", ") || "none"}.</p>
      </Card>
      <Card title="Schools">
        <Table head={["", "School", "Place in the garden", "Courses", ""]}>
          {schools.map((s) => (
            <tr key={s.id}>
              <td style={{ fontStyle: "italic", fontSize: "1.3rem", color: "#a8873f" }}>{s.numeral}</td>
              <td><Link href={`/admin/schools/${s.id}`}>{s.name}</Link>{s.isHeart ? <> <Pill tone="good">At the heart</Pill></> : null}{!byId.get(s.id)?.published ? <> <Pill tone="off">Hidden</Pill></> : null}</td>
              <td>{s.placeKey && PLOTS[s.placeKey] ? s.placeName : <Pill tone="warn">No place yet</Pill>}</td>
              <td>{byId.get(s.id)?._count.courses ?? 0}</td>
              <td><Link href={`/admin/courses?school=${s.id}`}>Courses</Link></td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
