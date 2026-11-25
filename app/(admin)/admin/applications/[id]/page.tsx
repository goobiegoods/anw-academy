import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { getCopy } from "@/lib/copy";
import { writeAcceptance } from "@/lib/office/actions";
import { PageHead, Card, Flash, Area, Save, GhostLink, Pill } from "@/components/office/ui";
import CopyButton from "@/components/office/CopyButton";

export default async function ApplicationPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;
  const app = await prisma.application.findUnique({ where: { id } });
  if (!app) notFound();
  const c = await getCopy();
  const h = await headers();
  const origin = process.env.ANW_PUBLIC_ORIGIN || `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
  const link = `${origin}/register?email=${encodeURIComponent(app.email)}&name=${encodeURIComponent(app.name)}`;
  const letter = app.acceptanceNote ?? c("admissions.accepted", { name: app.name.split(" ")[0], link });
  const user = await prisma.user.findUnique({ where: { email: app.email.toLowerCase() }, select: { id: true, _count: { select: { enrollments: true } } } });
  return (
    <div>
      <PageHead eyebrow="Admissions" title={app.name} actions={<GhostLink href="/admin/applications">All applications</GhostLink>} lede={<>{app.email} · applied {app.submittedAt.toLocaleDateString("en-GB")} · <Pill tone={app.status === "ACCEPTED" ? "good" : "plain"}>{app.status.toLowerCase().replace("_", " ")}</Pill></>} />
      <Flash sp={sp} />
      <Card title="Their application">
        <p><strong>School:</strong> {app.schoolInterest} · <strong>Path:</strong> {app.pathway} · <strong>Experience:</strong> {app.experienceLevel}</p>
        <p style={{ whiteSpace: "pre-wrap", fontSize: "1.1rem", lineHeight: 1.55 }}>{app.motivation}</p>
        {app.location || app.phone ? <p className="o-muted">{[app.location, app.phone].filter(Boolean).join(" · ")}</p> : null}
      </Card>
      <form action={writeAcceptance}>
        <input type="hidden" name="id" value={app.id} />
        <Card title="The acceptance letter" aside={user ? <Pill tone="good">Has an account{user._count.enrollments ? ", enrolled" : ""}</Pill> : <Pill>No account yet</Pill>}>
          <p className="o-muted" style={{ marginTop: 0 }}>Read it, change it if you like, then accept. Copy it into an email to {app.email}. When they follow the link and create their account, their Study confirms their place. (Sending it automatically needs an email service; see the build report.)</p>
          <Area label="Letter" name="note" defaultValue={letter} rows={12} />
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Save label={app.status === "ACCEPTED" ? "Save the letter" : "Accept and keep this letter"} />
            <CopyButton text={letter} label="Copy the letter" />
            <a className="o-btn o-btn--ghost" href={`mailto:${app.email}?subject=${encodeURIComponent("Your place at the Academy of Natural Wellness")}&body=${encodeURIComponent(letter)}`}>Open in my email</a>
          </div>
        </Card>
      </form>
      <p className="o-muted">To waitlist or decline, use the status buttons on the <Link className="o-office-link" href="/admin/applications">admissions list</Link>.</p>
    </div>
  );
}
