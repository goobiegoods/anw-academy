import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { remindersFor } from "@/lib/practice/apprentice";
import { STAGES } from "@/lib/practice/core";
import { libraryStats } from "@/lib/practice/library";
import AcademySeal from "@/components/ui/academy-seal";

const TONE: Record<string, string> = { urgent: "border-copper bg-copper/[0.07]", due: "border-gold-deep bg-gold/[0.08]", gentle: "border-parchment-rule" };
const WHEN = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

function weekAgo() {
  return new Date(Date.now() - 7 * 86_400_000);
}

export default async function TodayPage() {
  const { user, profile } = await requirePractitioner();
  const since = weekAgo();
  const [clients, reminders, recent, newIntakes, credentials] = await Promise.all([
    prisma.client.groupBy({ by: ["stage"], where: { practitionerId: profile.id }, _count: true }),
    remindersFor(profile.id),
    prisma.practiceEvent.findMany({ where: { practitionerId: profile.id, NOT: { action: { startsWith: "Opened" } } }, include: { client: { select: { id: true, name: true } } }, orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.intakeResponse.count({ where: { practitionerId: profile.id, status: "completed", completedAt: { gte: since } } }),
    prisma.studentCertification.count({ where: { userId: user.id, status: "awarded" } }),
  ]);
  const count = (k: string) => clients.find((c) => c.stage === k)?._count ?? 0;
  const lib = libraryStats();
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  return (
    <div className="space-y-8">
      <header className="relative overflow-hidden bg-ink p-7 text-parchment">
        <div className="flex items-center gap-5">
          <AcademySeal size="md" variant="gold" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.24em] text-gold">The Practitioner&rsquo;s Desk · Today</p>
            <h1 className="mt-2 font-display text-[34px] leading-tight">{greet}, {profile.displayName.split(" ")[0]}.</h1>
            <p className="mt-1 text-[15px] text-parchment/75">
              {reminders.length ? `The Apprentice has ${reminders.length} thing${reminders.length === 1 ? "" : "s"} for you.` : "Nothing is waiting on you. A quiet desk."}
              {profile.verifiedGraduate && <span className="ml-3 border border-gold/40 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[.18em] text-gold">Verified ANW graduate</span>}
            </p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {STAGES.map((s) => (
          <Link key={s.key} href={`/practitioner/clients#${s.key}`} className="paper p-4 no-underline hover:border-copper-deep">
            <p className="font-display text-[30px] leading-none">{count(s.key)}</p>
            <p className="mt-2 text-[13px] text-sepia">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="space-y-3">
          <h2 className="font-display text-[24px]"><span aria-hidden className="text-gold-deep">✦</span> From the Apprentice</h2>
          {reminders.map((r, i) => (
            <Link key={i} href={r.href} className={`block border-l-4 p-4 text-[15px] no-underline hover:bg-parchment-paper ${TONE[r.tone]}`}>{r.text}</Link>
          ))}
          {!reminders.length && <p className="paper p-5 text-[15px]">No follow-ups due, no unread messages, no intakes waiting. When something needs you, it shows here first.</p>}
        </section>
        <aside className="space-y-4">
          <div className="paper p-4">
            <p className="font-mono text-[11px] uppercase tracking-[.2em] text-copper-deep">This week</p>
            <p className="mt-2 text-[15px]">{newIntakes} intake{newIntakes === 1 ? "" : "s"} completed</p>
            <p className="text-[15px]">{credentials} Academy credential{credentials === 1 ? "" : "s"} on your profile</p>
          </div>
          <div className="paper p-4">
            <p className="font-mono text-[11px] uppercase tracking-[.2em] text-copper-deep">Academy library</p>
            <p className="mt-2 text-[15px]">{lib.lessons} lessons from {lib.courses} courses, searchable in session.</p>
            <Link href="/practitioner/library" className="mt-2 inline-block text-[14px] text-copper-deep">Open the library →</Link>
          </div>
          <div className="paper p-4">
            <p className="font-mono text-[11px] uppercase tracking-[.2em] text-copper-deep">Recent activity</p>
            <ul className="mt-2 space-y-2 text-[13.5px]">
              {recent.map((e) => (
                <li key={e.id}><span className="text-sepia">{WHEN(e.createdAt)}</span> {e.client ? <Link href={`/practitioner/clients/${e.client.id}`}>{e.client.name}</Link> : null}: {e.action}</li>
              ))}
              {!recent.length && <li>Nothing yet.</li>}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
