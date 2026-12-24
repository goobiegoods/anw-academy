import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { STAGES, logEvent } from "@/lib/practice/core";
import { INTAKE_TEMPLATES, type IntakeQuestion } from "@/lib/practice/intake-templates";
import { ActionButton, ClientDetailsForm, MessageComposer, SendIntake, SessionComposer, StageSelect } from "@/components/practice/actions";

const TABS = [
  ["overview", "Overview"],
  ["intake", "Intake & consent"],
  ["sessions", "Sessions"],
  ["protocols", "Protocols"],
  ["messages", "Portal messages"],
  ["activity", "Activity"],
] as const;
const DATE = (d: Date | null | undefined) => (d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "");
const Yes = ({ on, label }: { on: boolean; label: string }) => (
  <span className={`border px-2 py-0.5 text-[12px] ${on ? "border-moss text-moss-deep" : "border-parchment-rule text-sepia"}`}>{on ? "✓" : "–"} {label}</span>
);

export default async function ClientChart({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ tab?: string }> }) {
  const { profile } = await requirePractitioner();
  const { id } = await params;
  const { tab = "overview" } = await searchParams;
  const client = await prisma.client.findFirst({
    where: { id, practitionerId: profile.id },
    include: {
      sessions: { orderBy: { sessionDate: "desc" } },
      intakes: { orderBy: { createdAt: "desc" } },
      protocols: { orderBy: { updatedAt: "desc" } },
      messages: { orderBy: { createdAt: "asc" } },
      events: { orderBy: { createdAt: "desc" }, take: 60 },
    },
  });
  if (!client) notFound();
  await logEvent(profile.id, client.id, "practitioner", `Opened the chart (${tab})`);
  const forms = await prisma.intakeForm.findMany({ where: { practitionerId: profile.id }, orderBy: { createdAt: "desc" } });
  const formOptions = [...forms.map((f) => ({ value: f.id, label: f.title })), ...INTAKE_TEMPLATES.map((t) => ({ value: `template:${t.key}`, label: `${t.title} (starter)` }))];
  const first = client.name.split(" ")[0];
  const latest = client.intakes.find((i) => i.status === "completed");
  const unread = client.messages.filter((m) => m.fromClient && !m.readAt).length;

  return (
    <div className="space-y-6">
      <Link href="/practitioner/clients" className="text-[14px] text-copper-deep">← Clients</Link>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-[36px] leading-tight">{client.name}</h1>
          <p className="mt-1 text-[14px] text-sepia">{[client.email, client.phone].filter(Boolean).join(" · ") || "No contact details yet"} · client since {DATE(client.createdAt)}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Yes on={client.aiConsent} label="Apprentice may read chart" />
            <Yes on={client.emailOptIn} label="Email notices" />
            <Yes on={client.smsOptIn} label="Text notices" />
            {client.tags.map((t) => <span key={t} className="border border-parchment-rule px-2 py-0.5 text-[12px]">{t}</span>)}
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <StageSelect clientId={client.id} stage={client.stage} stages={[...STAGES]} />
          <ActionButton endpoint={`/api/practitioner/clients/${client.id}/portal`} label={`${first}'s portal link`} then="link" />
        </div>
      </header>

      {latest && latest.redFlags.length > 0 && (
        <div role="alert" className="border-l-4 border-copper bg-copper/[0.08] p-4 text-[15px]">
          <strong>Read before the session:</strong> the intake mentions {latest.redFlags.join(", ").toLowerCase()}. Consider referring {first} to emergency or medical care, and keep their medical provider informed.
        </div>
      )}

      <nav className="flex gap-1 overflow-x-auto border-b border-parchment-rule" aria-label="Chart sections">
        {TABS.map(([k, label]) => (
          <Link key={k} href={`?tab=${k}`} aria-current={tab === k ? "page" : undefined} className={`whitespace-nowrap border-b-2 px-3 py-2 text-[14.5px] no-underline ${tab === k ? "border-copper-deep text-ink" : "border-transparent text-sepia hover:text-ink"}`}>
            {label}{k === "messages" && unread ? ` (${unread})` : ""}
          </Link>
        ))}
      </nav>

      {tab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <section className="paper p-5"><h2 className="mb-3 font-display text-[20px]">Details</h2><ClientDetailsForm client={client} /></section>
          <aside className="space-y-4">
            <div className="paper p-4 text-[14px]">
              <p className="font-mono text-[11px] uppercase tracking-[.2em] text-copper-deep">At a glance</p>
              <p className="mt-2">{client.sessions.length} sessions, last {DATE(client.sessions[0]?.sessionDate) || "none yet"}</p>
              <p>{client.protocols.filter((p) => p.status === "shared").length} protocols shared</p>
              <p>Latest intake: {latest ? `${latest.title}, ${DATE(latest.completedAt)}` : "none completed"}</p>
              {client.sessions[0]?.followUpDate && <p>Next follow-up: {DATE(client.sessions[0].followUpDate)}</p>}
            </div>
            {client.notes && <div className="paper p-4 text-[14px]"><p className="font-mono text-[11px] uppercase tracking-[.2em] text-copper-deep">Private notes</p><p className="mt-2 whitespace-pre-wrap">{client.notes}</p></div>}
          </aside>
        </div>
      )}

      {tab === "intake" && (
        <div className="space-y-5">
          <section className="paper p-5">
            <h2 className="font-display text-[20px]">Send an intake</h2>
            <p className="mb-3 mt-1 text-[14px] text-sepia">It appears in {first}&rsquo;s private portal with a consent they sign. They choose there whether you may text or email them and whether the Apprentice may read their chart.</p>
            <SendIntake clientId={client.id} forms={formOptions} />
          </section>
          {client.intakes.map((i) => {
            const qs = i.questions as unknown as IntakeQuestion[];
            const a = (i.answers ?? {}) as Record<string, string>;
            return (
              <article key={i.id} className="paper p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[20px]">{i.title}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-[.16em] text-sepia">{i.status === "completed" ? `Completed ${DATE(i.completedAt)}` : `Waiting since ${DATE(i.createdAt)}`}</span>
                </div>
                {i.status === "completed" ? (
                  <>
                    <dl className="mt-4 space-y-3">
                      {qs.filter((q) => a[q.id]).map((q) => (
                        <div key={q.id}><dt className="text-[13px] text-sepia">{q.label}</dt><dd className="whitespace-pre-wrap text-[15px]">{a[q.id]}</dd></div>
                      ))}
                    </dl>
                    <p className="mt-4 border-t border-parchment-rule pt-3 text-[13px] text-sepia">Consent signed by {i.consentSignedName} on {DATE(i.consentSignedAt)}. Assistant: {i.consentAi ? "yes" : "no"} · Texts: {i.consentSms ? "yes" : "no"} · Email: {i.consentEmail ? "yes" : "no"}</p>
                  </>
                ) : (
                  <p className="mt-3 text-[14px]">Waiting for {first}. It&rsquo;s in their portal.</p>
                )}
              </article>
            );
          })}
        </div>
      )}

      {tab === "sessions" && (
        <div className="space-y-5">
          <section className="paper p-5"><h2 className="mb-3 font-display text-[20px]">Log a session</h2><SessionComposer clientId={client.id} /></section>
          {client.sessions.map((s) => (
            <article key={s.id} className="paper p-5">
              <h3 className="font-display text-[19px]">{DATE(s.sessionDate)}</h3>
              {s.summary && <div className="mt-2 border-l-2 border-moss pl-3"><p className="font-mono text-[10.5px] uppercase tracking-[.16em] text-moss-deep">Summary</p><p className="whitespace-pre-wrap text-[14.5px]">{s.summary}</p></div>}
              {s.notes && <details className="mt-3"><summary className="cursor-pointer text-[13.5px] text-sepia">Full notes</summary><p className="mt-2 whitespace-pre-wrap text-[14.5px]">{s.notes}</p></details>}
              {s.followUpDate && <p className="mt-3 text-[13.5px] text-copper-deep">Follow-up: {DATE(s.followUpDate)}</p>}
            </article>
          ))}
          {!client.sessions.length && <p className="text-[14px] text-sepia">No sessions yet.</p>}
        </div>
      )}

      {tab === "protocols" && (
        <div className="space-y-4">
          <ActionButton endpoint={`/api/practitioner/clients/${client.id}/protocols`} body={{ title: `Protocol for ${first}` }} label="Start a protocol" then="go" variant="gold" />
          {client.protocols.map((p) => (
            <Link key={p.id} href={`/practitioner/clients/${client.id}/protocols/${p.id}`} className="paper flex items-center justify-between p-4 no-underline hover:border-copper-deep">
              <span><span className="font-display text-[19px]">{p.title}</span><span className="ml-3 text-[13px] text-sepia">{(p.items as unknown[]).length} items · updated {DATE(p.updatedAt)}</span></span>
              <span className={`font-mono text-[11px] uppercase tracking-[.16em] ${p.status === "shared" ? "text-moss-deep" : "text-sepia"}`}>{p.status === "shared" ? "In portal" : p.status}</span>
            </Link>
          ))}
          {!client.protocols.length && <p className="text-[14px] text-sepia">No protocols yet.</p>}
        </div>
      )}

      {tab === "messages" && (
        <div className="space-y-4">
          <ol className="space-y-3">
            {client.messages.map((m) => (
              <li key={m.id} className={`max-w-xl p-3 text-[14.5px] ${m.fromClient ? "bg-parchment-paper border border-parchment-rule" : "ml-auto bg-ink text-parchment"}`}>
                <p className="whitespace-pre-wrap">{m.body}</p>
                <p className={`mt-1 text-[11px] ${m.fromClient ? "text-sepia" : "text-parchment/60"}`}>{m.fromClient ? first : "You"} · {m.createdAt.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</p>
              </li>
            ))}
            {!client.messages.length && <li className="text-[14px] text-sepia">No messages yet.</li>}
          </ol>
          <section className="paper p-5"><MessageComposer clientId={client.id} firstName={first} /></section>
          <p className="text-[12.5px] text-sepia">Messages stay inside the private portal. Email and text notices switch on once a provider is connected, and only for clients who opted in.</p>
        </div>
      )}

      {tab === "activity" && (
        <section className="paper p-5">
          <h2 className="font-display text-[20px]">Activity log</h2>
          <p className="mt-1 text-[13px] text-sepia">Every view, change, share and Apprentice draft on this record.</p>
          <ul className="mt-4 divide-y divide-parchment-rule text-[14px]">
            {client.events.map((e) => (
              <li key={e.id} className="flex gap-3 py-2">
                <span className="w-36 shrink-0 text-sepia">{e.createdAt.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</span>
                <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[.14em] text-copper-deep">{e.actor}</span>
                <span>{e.action}{e.detail ? <span className="block text-[12.5px] text-sepia">{e.detail.slice(0, 240)}</span> : null}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
