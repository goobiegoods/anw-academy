import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { findCredential } from "@/lib/credentials";
import { Eyebrow, Paper, LetterHead, Seal, Stamp } from "@/components/ds";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Register entry · Academy of Natural Wellness" };

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 16, padding: "12px 0", borderBottom: "1px dashed var(--paper-rule)" }}>
      <dt className="typed" style={{ color: "var(--on-paper-faint)" }}>{label}</dt>
      <dd style={{ margin: 0, fontFamily: mono ? "var(--f-typed)" : undefined, fontSize: mono ? 14 : 19 }}>{value}</dd>
    </div>
  );
}

export default async function EntryPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const number = decodeURIComponent(code).trim();
  const record = await findCredential(number);
  const student = record ? null : await prisma.user.findUnique({ where: { studentId: number }, select: { name: true, studentId: true, createdAt: true, certifications: { where: { certificateNumber: { not: null }, revokedAt: null, status: { in: ["awarded", "conferred"] } }, select: { certificateNumber: true, certification: { select: { title: true } } } } } });

  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 22 }}>
          <Seal size={70} />
          <div><Eyebrow>The public register · entry</Eyebrow><h1 className="h2" style={{ marginTop: 8 }}>{record ? record.award : student ? "A student of the Academy" : "No entry found"}</h1></div>
        </div>
        <Paper className="paper-pad" style={{ position: "relative" }}>
          {record?.status === "revoked" ? <Stamp>REVOKED</Stamp> : record?.status === "conferred" ? <Stamp style={{ borderColor: "rgba(62,110,70,.7)", color: "rgba(62,110,70,.9)" }}>ON THE RECORD</Stamp> : null}
          <LetterHead left="Register of diplomas" right={number} />
          {record ? (
            <dl style={{ margin: 0 }}>
              <Row label="Holder" value={record.holderName} />
              <Row label="Award" value={record.award} />
              {record.school ? <Row label="School" value={record.school} /> : null}
              <Row label="Conferred" value={record.conferredAt ? formatDate(record.conferredAt) : "Not yet conferred"} />
              <Row label="Number" value={record.number} mono />
              <Row label="Status" value={record.status === "conferred" ? "Conferred and on the record" : record.status === "revoked" ? "Revoked by the Registrar" : "In progress"} />
              <Row label="Issued by" value={record.issuer} />
            </dl>
          ) : student ? (
            <dl style={{ margin: 0 }}>
              <Row label="Student" value={student.name} />
              <Row label="Student no." value={student.studentId ?? number} mono />
              <Row label="Enrolled since" value={formatDate(student.createdAt)} />
              <Row label="Diplomas" value={student.certifications.length ? student.certifications.map((x) => `${x.certification.title} (${x.certificateNumber})`).join("; ") : "None conferred yet"} />
            </dl>
          ) : (
            <p className="muted" style={{ margin: 0 }}>There is no diploma or student with the number <strong>{number}</strong> in the register. Check the number and try again.</p>
          )}
          {record?.portable ? <p style={{ marginTop: 20 }}><a href={record.portable.url} style={{ color: "var(--copper-deep)" }}>The signed, portable copy of this diploma</a> <span className="faint">(issued {formatDate(record.portable.issuedAt)})</span></p> : null}
        </Paper>
        <p style={{ marginTop: 22 }}><Link className="link-arrow" href="/verify">Look up another</Link></p>
      </div>
    </section>
  );
}
