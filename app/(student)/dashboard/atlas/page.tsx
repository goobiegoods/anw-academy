import Link from "next/link";
import { ArrowRight, BookOpenCheck, Compass, Network, ShieldCheck } from "lucide-react";
import { EVIDENCE_LEVELS } from "@/lib/academy-2.0/evidence-standard";
import { HUMAN_BODY_SPINE, LYMPHATIC_SYSTEM } from "@/lib/academy-2.0/knowledge-atlas";

const FOREST = "#1C3327";
const GOLD = "#D4A94A";

export default function AtlasPage() {
  return (
    <div className="space-y-10 pb-12">
      <header className="overflow-hidden rounded-[28px] border border-gold/50 px-6 py-8 text-white sm:px-9 sm:py-10" style={{ background: `linear-gradient(135deg, ${FOREST}, #2d5240)` }}>
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em]" style={{ color: GOLD }}>Academy 2.0 · Common Core</p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">The Human Body Atlas</h1>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/75">
              Learn the body as one connected system. Begin with clear anatomy and physiology, then follow each idea into evidence, traditions, preparations, safety, labs, and the six schools.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center sm:min-w-[340px]">
            {[
              ["01", "System open"],
              ["06", "Claim records"],
              ["05", "Cross-links"],
            ].map(([value, label]) => (
              <div key={label} className="border border-white/15 bg-white/[0.06] px-3 py-4">
                <p className="font-display text-2xl font-medium" style={{ color: GOLD }}>{value}</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-white/55">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section aria-labelledby="atlas-open-title">
        <div className="mb-5 flex items-end justify-between gap-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Atlas plate 001</p>
            <h2 id="atlas-open-title" className="mt-1 font-display text-2xl font-medium text-parchment">Now open for study</h2>
          </div>
          <span className="hidden rounded-full border border-gold/20 bg-parchment/[0.05] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-parchment sm:inline-flex">Reviewed prototype</span>
        </div>

        <Link href={`/dashboard/atlas/${LYMPHATIC_SYSTEM.slug}`} className="group block">
          <article className="relative overflow-hidden rounded-[26px] border border-gold/20 bg-night-raised transition-transform duration-200 group-hover:-translate-y-0.5">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
              <div className="flex min-h-[250px] items-center justify-center p-8" style={{ background: "radial-gradient(circle at 50% 50%, #e4efe7 0%, #f4f0e7 68%)" }}>
                <div className="relative h-44 w-44 rounded-full border border-gold/20">
                  <div className="absolute left-1/2 top-1/2 h-[132px] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-[#789984]" />
                  {["18% 25%", "72% 28%", "28% 58%", "70% 65%", "46% 78%"].map((position) => {
                    const [left, top] = position.split(" ");
                    return <span key={position} className="absolute h-3 w-3 rounded-full border-2 border-gold/20 bg-[#4f7b5c]" style={{ left, top }} aria-hidden="true" />;
                  })}
                  <span className="absolute inset-6 rounded-full border border-dashed border-gold/50" aria-hidden="true" />
                  <Network className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-parchment" size={34} aria-hidden="true" />
                </div>
              </div>
              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-parchment/60">
                  <span>{LYMPHATIC_SYSTEM.catalogCode}</span><span aria-hidden="true">·</span><span>{LYMPHATIC_SYSTEM.level}</span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-medium text-parchment">{LYMPHATIC_SYSTEM.title}</h3>
                <p className="font-display text-lg italic text-gold">{LYMPHATIC_SYSTEM.subtitle}</p>
                <p className="mt-4 max-w-2xl text-[14px] leading-7 text-parchment/80">{LYMPHATIC_SYSTEM.orient}</p>
                <div className="mt-6 flex flex-wrap gap-3 text-[11px] text-parchment/75">
                  <span className="rounded-full bg-parchment/[0.05] px-3 py-1.5">Anatomy + physiology</span>
                  <span className="rounded-full bg-parchment/[0.05] px-3 py-1.5">Claim-level evidence</span>
                  <span className="rounded-full bg-parchment/[0.05] px-3 py-1.5">Tier 0 practical lab</span>
                </div>
                <span className="mt-7 inline-flex min-h-11 items-center gap-2 px-5 py-3 text-[13px] font-bold text-white" style={{ backgroundColor: FOREST }}>
                  Enter the system <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </div>
          </article>
        </Link>
      </section>

      <section aria-labelledby="spine-title" className="rounded-[24px] border border-gold/20 bg-parchment/[0.05] p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-gold"><Compass size={19} aria-hidden="true" /></div>
            <h2 id="spine-title" className="mt-4 font-display text-2xl font-medium text-parchment">The shared Human Body spine</h2>
            <p className="mt-3 text-[13px] leading-6 text-parchment/75">Not a seventh school. This common foundation sits beneath every school so anatomy, evidence, and safety remain coherent as students move between traditions.</p>
          </div>
          <ol className="grid gap-2 sm:grid-cols-2">
            {HUMAN_BODY_SPINE.map((unit) => (
              <li key={unit.code} className="border border-gold/20 bg-night-raised px-4 py-3">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold">{unit.code}</p>
                <p className="mt-1 text-[13px] font-bold text-parchment">{unit.title}</p>
                <p className="mt-1 text-[11px] leading-5 text-parchment/80">{unit.focus}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="atlas-principles-title">
        <h2 id="atlas-principles-title" className="font-display text-2xl font-medium text-parchment">How to read the Atlas</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            { icon: BookOpenCheck, title: "Progressive depth", body: "Orient quickly, study mechanism, connect systems, compare frameworks, practice safely, then demonstrate understanding." },
            { icon: ShieldCheck, title: "Claims—not concepts—carry evidence", body: "A body system can contain established physiology, emerging questions, historical interpretations, and speculative claims at once." },
            { icon: Network, title: "Curated relationships", body: "Every connection should help you explain something, find the next lesson, or recognize a safety boundary—not decorate a graph." },
          ].map(({ icon: Icon, title, body }) => (
            <article key={title} className="border border-gold/20 bg-night-raised p-5">
              <Icon size={19} className="text-gold" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-medium text-parchment">{title}</h3>
              <p className="mt-2 text-[12px] leading-6 text-parchment/75">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="evidence-key-title" className="border-t border-gold/20 pt-8">
        <h2 id="evidence-key-title" className="font-display text-xl font-medium text-parchment">ANW Evidence Standard</h2>
        <p className="mt-2 text-[12px] text-parchment/75">Each claim in an Atlas plate is labeled by the kind and strength of support behind that specific statement.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {EVIDENCE_LEVELS.map((level) => (
            <span key={level.id} className="inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-bold" style={{ color: level.color, borderColor: `${level.color}55`, backgroundColor: `${level.color}0d` }} title={level.description}>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: level.color }} aria-hidden="true" />{level.label}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
