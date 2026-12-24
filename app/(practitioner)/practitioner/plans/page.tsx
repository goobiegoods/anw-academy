import { requirePractitioner } from "@/lib/practitioner";

const TIERS = [
  { name: "Seedling", price: "Free", note: "For students and new practitioners", items: ["3 clients", "Intake forms with signed consent", "Session notes and protocols", "Private client portal", "Verified-graduate badge"] },
  { name: "Practice", price: "$49 a month", note: "$39 a month paid yearly", items: ["Unlimited clients", "Everything in Seedling", "Academy library lite", "Scheduling and payments (coming)", "100 Apprentice drafts a month"] },
  { name: "Practice Pro", price: "$99 a month", note: "$79 a month paid yearly", featured: true, items: ["Everything in Practice", "Full Academy library for your school", "Apprentice summaries, ideas and messages", "Email and text notices (coming)", "Landing page and custom domain (coming)"] },
  { name: "Clinic", price: "$199 a month", note: "plus $49 for each extra practitioner", items: ["Everything in Pro", "Team roles and shared clients", "Client app in your own brand (coming)", "Practice reports"] },
];

export default async function PlansPage() {
  const { profile } = await requirePractitioner();
  return (
    <div className="space-y-7">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-[.24em] text-copper-deep">Plans</p>
        <h1 className="mt-2 font-display text-[34px]">One desk for the whole practice</h1>
        <p className="text-[14.5px] text-sepia">
          {profile.verifiedGraduate ? "As a verified ANW graduate, you have Practice Pro free for your first 12 months." : "ANW students use Practice Pro free while enrolled, and graduates get their first 12 months free."} Nothing is charged from this page.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {TIERS.map((t) => (
          <section key={t.name} className={`paper flex flex-col p-5 ${t.featured ? "outline outline-2 outline-gold-deep" : ""}`}>
            {t.featured && <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[.2em] text-gold-deep">Graduates start here</p>}
            <h2 className="font-display text-[24px]">{t.name}</h2>
            <p className="mt-1 font-display text-[22px]">{t.price}</p>
            <p className="text-[12.5px] text-sepia">{t.note}</p>
            <ul className="mt-4 space-y-1.5 text-[14px]">{t.items.map((i) => <li key={i}>· {i}</li>)}</ul>
          </section>
        ))}
      </div>
    </div>
  );
}
