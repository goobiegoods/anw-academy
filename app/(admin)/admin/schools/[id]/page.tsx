import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { PLOTS } from "@/lib/world/scene";
import { saveSchool, deleteSchool } from "@/lib/office/actions";
import { PageHead, Card, Flash, Field, Area, Select, Check, Row, Save, Danger, GhostLink } from "@/components/office/ui";

export default async function SchoolEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  const school = isNew ? null : await prisma.school.findUnique({ where: { id }, include: { _count: { select: { courses: true } } } });
  if (!isNew && !school) notFound();
  const others = await prisma.school.findMany({ where: isNew ? {} : { NOT: { id } }, select: { name: true, placeKey: true } });
  const takenBy = new Map(others.filter((o) => o.placeKey).map((o) => [o.placeKey!, o.name]));
  const plotOptions = [{ value: "", label: "Not in the garden yet" }, ...Object.entries(PLOTS).map(([k, p]) => ({ value: k, label: `${p.name}${p.free ? " (free plot)" : ""}${takenBy.has(k) ? ` · taken by ${takenBy.get(k)}` : ""}`, disabled: takenBy.has(k) }))];
  return (
    <div>
      <PageHead eyebrow="Schools & the garden" title={school?.name ?? "A new school"} actions={<GhostLink href="/admin/schools">All schools</GhostLink>} />
      <Flash sp={sp} />
      <form action={saveSchool}>
        <input type="hidden" name="id" value={school?.id ?? ""} />
        <Card title="The school">
          <Field label="Name" name="name" defaultValue={school?.name} required placeholder="School of …" />
          {isNew ? <Field label="Web address" name="slug" hint="Lower case, with dashes. Leave empty to make one from the name." placeholder="school-of-…" /> : <p className="o-muted">Web address: /schools/{school!.slug}</p>}
          <Area label="One-line description (shown in the prospectus)" name="tagline" defaultValue={school?.tagline} rows={2} />
          <Area label="Full description" name="description" defaultValue={school?.description} rows={5} />
          <Row>
            <Field label="Numeral" name="numeral" defaultValue={school?.numeral} placeholder="VII" width="160px" />
            <Field label="Catalogue number" name="catalogueNo" defaultValue={school?.catalogueNo} placeholder="701" width="200px" />
            <Field label="Order" name="order" type="number" defaultValue={school?.order ?? 7} width="140px" />
          </Row>
          <Check name="isHeart" label="At the heart of the Academy (listed first; only one school)" defaultChecked={school?.isHeart} />
          <Check name="published" label="Shown on the site" defaultChecked={school?.published ?? true} />
        </Card>
        <Card title="Its place in the garden">
          <Select label="Plot" name="placeKey" options={plotOptions} defaultValue={school?.placeKey ?? ""} hint="A free plot gets a stone cottage of its own on the west side of the garden." />
          <Field label="What the place is called" name="placeName" defaultValue={school?.placeName} placeholder="The west cottage" />
          <Save label={isNew ? "Add the school" : "Save"} />
        </Card>
      </form>
      {school && school._count.courses === 0 ? (
        <form action={deleteSchool}><input type="hidden" name="id" value={school.id} /><Card title="Remove this school"><p className="o-muted">It has no courses, so it can be removed.</p><Danger label="Remove the school" /></Card></form>
      ) : null}
    </div>
  );
}
