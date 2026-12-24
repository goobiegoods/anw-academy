import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { logEvent, type ProtocolItem } from "@/lib/practice/core";
import PortalComposer from "@/components/practice/PortalComposer";
import AcademySeal from "@/components/ui/academy-seal";

export const dynamic = "force-dynamic";
const DATE = (d: Date | null) => (d ? d.toLocaleDateString("en-US", { month: "long", day: "numeric" }) : "");

export default async function ClientPortal({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) notFound();
  const client = await prisma.client.findUnique({
    where: { portalToken: token },
    include: {
      practitioner: { select: { displayName: true, bookingUrl: true, verifiedGraduate: true } },
      protocols: { where: { status: "shared" }, orderBy: { sharedAt: "desc" } },
      intakes: { where: { status: "sent" }, orderBy: { createdAt: "desc" } },
      messages: { orderBy: { createdAt: "asc" }, take: 100 },
    },
  });
  if (!client) notFound();
  await logEvent(client.practitionerId, client.id, "client", "Opened their portal");
  const p = client.practitioner;
  const first = client.name.split(" ")[0];
  return (
    <div className="space-y-8">
      <header className="text-center">
        <AcademySeal size="sm" variant="gold" className="mx-auto" />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[.24em] text-copper-deep">Your care with {p.displayName}</p>
        <h1 className="mt-2 font-display text-[36px]">Hello, {first}.</h1>
        {p.verifiedGraduate && <p className="mt-1 text-[13px] text-sepia">{p.displayName} is a verified graduate of the Academy of Natural Wellness.</p>}
      </header>

      {client.intakes.map((i) => (
        <Link key={i.id} href={`/care/intake/${i.token}`} className="block border-l-4 border-gold-deep bg-gold/[0.1] p-5 no-underline">
          <p className="font-display text-[20px]">Please fill in: {i.title}</p>
          <p className="mt-1 text-[14px] text-sepia">About 10 minutes. {p.displayName} reads it before you meet.</p>
        </Link>
      ))}

      {client.protocols.map((pr) => {
        const items = pr.items as unknown as ProtocolItem[];
        return (
          <article key={pr.id} className="paper p-6">
            <p className="font-mono text-[11px] uppercase tracking-[.2em] text-copper-deep">Shared {DATE(pr.sharedAt)}</p>
            <h2 className="mt-1 font-display text-[26px]">{pr.title}</h2>
            {pr.intro && <p className="mt-3 whitespace-pre-wrap text-[16px] leading-relaxed">{pr.intro}</p>}
            <ol className="mt-5 space-y-4">
              {items.map((it, i) => (
                <li key={i} className="border-t border-parchment-rule pt-4">
                  <p className="font-display text-[20px]">{it.name}</p>
                  <dl className="mt-1 grid grid-cols-[7rem_minmax(0,1fr)] gap-x-3 gap-y-1 text-[15px]">
                    {it.preparation && <><dt className="text-sepia">How</dt><dd>{it.preparation}</dd></>}
                    {it.dose && <><dt className="text-sepia">How much</dt><dd>{it.dose}</dd></>}
                    {it.timing && <><dt className="text-sepia">When</dt><dd>{it.timing}</dd></>}
                    {it.duration && <><dt className="text-sepia">For how long</dt><dd>{it.duration}</dd></>}
                  </dl>
                  {it.notes && <p className="mt-2 whitespace-pre-wrap text-[15px]">{it.notes}</p>}
                </li>
              ))}
            </ol>
            {pr.reviewDate && <p className="mt-5 text-[14px] text-copper-deep">You&rsquo;ll review this together around {DATE(pr.reviewDate)}.</p>}
            <p className="mt-5 text-[12.5px] text-sepia">This is traditional wellness guidance from {p.displayName}. Keep your medical provider informed, and don&rsquo;t stop or change any prescribed medicine without speaking to them. If something feels wrong, stop and tell {p.displayName}. In an emergency, call your local emergency number.</p>
          </article>
        );
      })}
      {!client.protocols.length && !client.intakes.length && <p className="paper p-5 text-center text-[15px]">Nothing here yet. {p.displayName} will add your plan after you meet.</p>}

      <section className="paper p-6">
        <h2 className="font-display text-[22px]">Messages</h2>
        <ol className="mt-4 space-y-3">
          {client.messages.map((m) => (
            <li key={m.id} className={`max-w-md p-3 text-[15px] ${m.fromClient ? "ml-auto bg-ink text-parchment" : "border border-parchment-rule bg-parchment-paper"}`}>
              <p className="whitespace-pre-wrap">{m.body}</p>
              <p className={`mt-1 text-[11px] ${m.fromClient ? "text-parchment/60" : "text-sepia"}`}>{m.fromClient ? "You" : p.displayName} · {DATE(m.createdAt)}</p>
            </li>
          ))}
        </ol>
        <PortalComposer token={token} name={p.displayName} />
        <p className="mt-3 text-[12.5px] text-sepia">Messages aren&rsquo;t watched around the clock. For anything urgent, call your doctor or emergency services.</p>
      </section>
      {p.bookingUrl && <p className="text-center"><a href={p.bookingUrl} rel="noopener noreferrer" className="border border-gold-deep bg-gold px-5 py-3 text-[15px] text-ink no-underline">Book your next visit</a></p>}
    </div>
  );
}
