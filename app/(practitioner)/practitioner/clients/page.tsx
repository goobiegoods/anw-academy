import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { STAGES } from "@/lib/practice/core";
import PersistedForm from "@/components/shared/PersistedForm";

const WHEN = (d: Date | null) => (d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "No contact yet");

export default async function ClientsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { profile } = await requirePractitioner();
  const { q = "" } = await searchParams;
  const query = q.trim().slice(0, 80);
  const clients = await prisma.client.findMany({
    where: { practitionerId: profile.id, ...(query ? { OR: [{ name: { contains: query, mode: "insensitive" } }, { tags: { has: query.toLowerCase() } }, { goals: { contains: query, mode: "insensitive" } }] } : {}) },
    include: {
      _count: { select: { sessions: true, protocols: true } },
      messages: { where: { fromClient: true, readAt: null }, select: { id: true } },
      intakes: { where: { status: "completed", NOT: { redFlags: { isEmpty: true } } }, select: { id: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="space-y-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.24em] text-copper-deep">Practice</p>
          <h1 className="mt-2 font-display text-[34px]">Clients</h1>
          <p className="text-[14px] text-sepia">{clients.length} private record{clients.length === 1 ? "" : "s"}, from first enquiry to past client.</p>
        </div>
        <form className="flex gap-2" action="/practitioner/clients">
          <input name="q" defaultValue={query} placeholder="Search name, goal or tag" className="border border-parchment-rule bg-parchment-paper px-3 py-2 text-[14px]" />
          <button className="border border-parchment-rule px-3 text-[14px]">Search</button>
        </form>
      </header>

      <div className="flex gap-4 overflow-x-auto pb-3">
        {STAGES.map((s) => {
          const col = clients.filter((c) => c.stage === s.key);
          return (
            <section key={s.key} id={s.key} className="w-64 shrink-0 bg-parchment-aged/60 p-3">
              <h2 className="flex items-baseline justify-between font-display text-[18px]">{s.label}<span className="font-mono text-[12px] text-sepia">{col.length}</span></h2>
              <ul className="mt-3 space-y-2">
                {col.map((c) => (
                  <li key={c.id}>
                    <Link href={`/practitioner/clients/${c.id}`} className="paper block p-3 no-underline hover:border-copper-deep">
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-display text-[17px]">{c.name}</span>
                        {!!c.messages.length && <span className="bg-gold px-1.5 font-mono text-[10px] text-ink" title="Unread message">NEW</span>}
                        {!!c.intakes.length && <span className="bg-copper px-1.5 font-mono text-[10px] text-parchment" title="Intake needs a look">LOOK</span>}
                      </span>
                      {c.goals && <span className="mt-1 line-clamp-2 block text-[13px] text-sepia">{c.goals}</span>}
                      <span className="mt-2 block font-mono text-[10.5px] uppercase tracking-[.14em] text-sepia">{c._count.sessions} sessions · {c._count.protocols} protocols · {WHEN(c.lastContactAt)}</span>
                      {!!c.tags.length && <span className="mt-1 flex flex-wrap gap-1">{c.tags.map((t) => <span key={t} className="border border-parchment-rule px-1.5 text-[11px]">{t}</span>)}</span>}
                    </Link>
                  </li>
                ))}
                {!col.length && <li className="px-1 text-[13px] text-sepia">None</li>}
              </ul>
            </section>
          );
        })}
      </div>

      <details className="paper p-6" open={!clients.length}>
        <summary className="cursor-pointer font-display text-[20px]">Add a client</summary>
        <div className="mt-5 max-w-xl">
          <PersistedForm
            endpoint="/api/practitioner/clients"
            label="Add client"
            destination="$client"
            fields={[
              { name: "name", label: "Full name", required: true, maxLength: 120 },
              { name: "email", label: "Email", type: "email" },
              { name: "phone", label: "Phone" },
              { name: "goals", label: "What they'd like help with", type: "textarea" },
            ]}
          />
        </div>
      </details>
    </div>
  );
}
