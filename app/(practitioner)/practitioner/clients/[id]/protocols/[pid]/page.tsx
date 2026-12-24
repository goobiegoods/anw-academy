import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { libraryPicks } from "@/lib/practice/library";
import ProtocolBuilder from "@/components/practice/ProtocolBuilder";

export default async function ProtocolPage({ params }: { params: Promise<{ id: string; pid: string }> }) {
  const { profile } = await requirePractitioner();
  const { id, pid } = await params;
  const protocol = await prisma.protocol.findFirst({ where: { id: pid, clientId: id, practitionerId: profile.id }, include: { client: true } });
  if (!protocol) notFound();
  return (
    <div className="space-y-5">
      <Link href={`/practitioner/clients/${id}?tab=protocols`} className="text-[14px] text-copper-deep">← {protocol.client.name}</Link>
      <header>
        <p className="font-mono text-[11px] uppercase tracking-[.24em] text-copper-deep">Protocol for {protocol.client.name}</p>
        <p className="mt-1 text-[14px] text-sepia">You set every dose. Sharing puts it in {protocol.client.name.split(" ")[0]}&rsquo;s private portal; nothing is emailed or texted.</p>
      </header>
      <ProtocolBuilder
        protocol={{ id: protocol.id, title: protocol.title, intro: protocol.intro, items: protocol.items as never, status: protocol.status, reviewDate: protocol.reviewDate ? protocol.reviewDate.toISOString().slice(0, 10) : null }}
        clientId={id}
        clientName={protocol.client.name}
        picks={libraryPicks()}
        aiConsent={protocol.client.aiConsent}
      />
    </div>
  );
}
