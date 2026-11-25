import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { PageHead, Card, Flash, Table, Pill, GhostLink } from "@/components/office/ui";

export const metadata = { title: "Courses · The Office" };

export default async function CoursesOffice({ searchParams }: { searchParams: Promise<{ school?: string; saved?: string; error?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const schools = await prisma.school.findMany({
    orderBy: { order: "asc" },
    include: { courses: { orderBy: { order: "asc" }, include: { _count: { select: { enrollments: true, modules: true } }, modules: { select: { _count: { select: { lessons: true } } } } } } },
  });
  const shown = sp.school ? schools.filter((s) => s.id === sp.school) : schools;
  return (
    <div>
      <PageHead eyebrow="The Academy" title="Courses, letters & lessons" lede="Open a course to change its description and tuition, its modules, the letters students write back, and each lesson letter." actions={<GhostLink href={`/admin/courses/new${sp.school ? `?school=${sp.school}` : ""}`}>Add a course</GhostLink>} />
      <Flash sp={sp} />
      {sp.school ? <p><Link className="o-office-link" href="/admin/courses">Show every school</Link></p> : null}
      {shown.map((s) => (
        <Card key={s.id} title={s.name} aside={<Link className="o-office-link" href={`/admin/courses/new?school=${s.id}`}>Add a course here</Link>}>
          {s.courses.length === 0 ? <p className="o-muted">No courses yet.</p> : (
            <Table head={["", "Course", "Lessons", "Students", "Tuition", ""]}>
              {s.courses.map((c) => (
                <tr key={c.id}>
                  <td className="o-muted">{s.catalogueNo ?? ""}.{c.order}</td>
                  <td><Link href={`/admin/courses/${c.id}`}>{c.title}</Link>{c.status !== "published" ? <> <Pill tone="off">Draft</Pill></> : null}</td>
                  <td>{c.modules.reduce((n, m) => n + m._count.lessons, 0)}</td>
                  <td>{c._count.enrollments}</td>
                  <td>{c.stripePriceId ? <Pill tone="good">Online payment</Pill> : <Pill tone="off">By the Registrar</Pill>}</td>
                  <td><Link href={`/schools/${s.slug}#${c.slug}`}>On the site</Link></td>
                </tr>
              ))}
            </Table>
          )}
        </Card>
      ))}
    </div>
  );
}
