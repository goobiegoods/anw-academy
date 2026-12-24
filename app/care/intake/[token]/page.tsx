import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { IntakeQuestion } from "@/lib/practice/intake-templates";
import IntakeFill from "@/components/practice/IntakeFill";

export const dynamic = "force-dynamic";

export default async function IntakePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) notFound();
  const intake = await prisma.intakeResponse.findUnique({ where: { token }, include: { client: { select: { name: true, portalToken: true, practitioner: { select: { displayName: true } } } } } });
  if (!intake) notFound();
  const back = intake.client.portalToken ? `/care/${intake.client.portalToken}` : null;
  const who = intake.client.practitioner.displayName;
  if (intake.status === "completed")
    return (
      <div className="paper p-8 text-center">
        <h1 className="font-display text-[28px]">Thank you, {intake.client.name.split(" ")[0]}.</h1>
        <p className="mt-2 text-[16px]">{who} has your answers.</p>
        {back && <Link href={back} className="mt-4 inline-block text-copper-deep">Back to your care page →</Link>}
      </div>
    );
  return (
    <div className="space-y-6">
      {back && <Link href={back} className="text-[14px] text-copper-deep">← Your care page</Link>}
      <header>
        <p className="font-mono text-[11px] uppercase tracking-[.24em] text-copper-deep">For {who}</p>
        <h1 className="mt-2 font-display text-[32px] leading-tight">{intake.title}</h1>
        <p className="mt-2 text-[15px] text-sepia">Answer in your own words. Only {who} reads this. Questions marked with a star are needed.</p>
      </header>
      <IntakeFill token={token} questions={intake.questions as unknown as IntakeQuestion[]} consentText={intake.consentText} practitioner={who} />
    </div>
  );
}
