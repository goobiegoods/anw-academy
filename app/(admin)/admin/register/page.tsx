import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { canSign } from "@/lib/credentials";
import { revokeDiploma, restoreDiploma, issuePortableCopy } from "@/lib/office/actions";
import { PageHead, Card, Flash, Field, Pill, Table, GhostLink } from "@/components/office/ui";

export const metadata = { title: "The register · The Office" };

export default async function RegisterOffice({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string; q?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const entries = await prisma.studentCertification.findMany({
    where: { certificateNumber: { not: null }, ...(q ? { OR: [{ certificateNumber: { contains: q, mode: "insensitive" } }, { user: { name: { contains: q, mode: "insensitive" } } }, { user: { email: { contains: q, mode: "insensitive" } } }] } : {}) },
    orderBy: { awardedAt: "desc" },
    take: 100,
    include: { user: { select: { name: true, email: true } }, certification: { select: { title: true } }, issued: { where: { revokedAt: null }, select: { id: true, issuedAt: true } } },
  });
  const signing = canSign();
  return (
    <div>
      <PageHead eyebrow="Records" title="The register" lede={<>Every diploma conferred, under its own number. Diplomas are conferred in <Link className="o-office-link" href="/admin/certifications">Certifications</Link> once a student has met the requirements. Here you can revoke one, restore it, or issue a signed portable copy.</>} actions={<GhostLink href="/verify">The public register</GhostLink>} />
      <Flash sp={sp} />
      {!signing ? <p className="o-error">Portable copies can&apos;t be issued until the signing key (ANW_CREDENTIAL_SIGNING_KEY) is set on the live site.</p> : null}
      <form method="get" style={{ display: "flex", gap: 10, alignItems: "end", marginBottom: 10 }}>
        <div style={{ flex: 1, maxWidth: 420 }}><Field label="Find" name="q" defaultValue={q} placeholder="Name, email or certificate number" /></div>
        <div style={{ marginBottom: 16 }}><button className="o-btn o-btn--ghost" type="submit">Find</button></div>
      </form>
      <Card title={`Entries · ${entries.length}`}>
        {entries.length === 0 ? <p className="o-muted">No diplomas in the register yet.</p> : (
          <Table head={["Number", "Graduate", "Diploma", "Conferred", "Status", ""]}>
            {entries.map((e) => (
              <tr key={e.id}>
                <td style={{ fontFamily: "var(--f-typed)", fontSize: ".9rem" }}><Link href={`/verify/${encodeURIComponent(e.certificateNumber!)}`}>{e.certificateNumber}</Link></td>
                <td>{e.user.name}<br /><span className="o-muted">{e.user.email}</span></td>
                <td>{e.certification.title}</td>
                <td>{e.awardedAt?.toLocaleDateString("en-GB") ?? "—"}</td>
                <td>{e.revokedAt ? <><Pill tone="warn">Revoked</Pill><br /><span className="o-muted">{e.revokedReason}</span></> : <Pill tone="good">On the record</Pill>}{e.issued.length ? <><br /><Pill>Portable copy issued</Pill></> : null}</td>
                <td style={{ minWidth: 220 }}>
                  {e.revokedAt ? (
                    <form action={restoreDiploma}><input type="hidden" name="id" value={e.id} /><button className="o-btn o-btn--ghost" type="submit">Restore</button></form>
                  ) : (
                    <>
                      {signing && !e.issued.length ? <form action={issuePortableCopy} style={{ marginBottom: 8 }}><input type="hidden" name="id" value={e.id} /><button className="o-btn o-btn--ghost" type="submit">Issue portable copy</button></form> : null}
                      <details><summary className="o-office-link" style={{ cursor: "pointer" }}>Revoke…</summary>
                        <form action={revokeDiploma} style={{ marginTop: 8 }}><input type="hidden" name="id" value={e.id} /><Field label="Why (kept on the record)" name="reason" uid={e.id} /><button className="o-btn o-btn--danger" type="submit">Revoke</button></form>
                      </details>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
