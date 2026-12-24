import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { INTAKE_TEMPLATES, type IntakeQuestion } from "@/lib/practice/intake-templates";
import { ActionButton } from "@/components/practice/actions";
import IntakeFormEditor from "@/components/practice/IntakeFormEditor";

export default async function IntakeFormsPage() {
  const { profile } = await requirePractitioner();
  const forms = await prisma.intakeForm.findMany({ where: { practitionerId: profile.id }, include: { _count: { select: { responses: true } } }, orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-8">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-[.24em] text-copper-deep">Practice</p>
        <h1 className="mt-2 font-display text-[34px]">Intake forms</h1>
        <p className="text-[14.5px] text-sepia">Start from an Academy template for your school, then make it yours. Every form ends with a consent the client signs.</p>
      </header>
      <section>
        <h2 className="font-display text-[22px]">Academy templates</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {INTAKE_TEMPLATES.map((t) => (
            <div key={t.key} className="paper p-4">
              <p className="font-mono text-[11px] uppercase tracking-[.16em] text-copper-deep">{t.modality}</p>
              <h3 className="mt-1 font-display text-[19px]">{t.title}</h3>
              <p className="mt-1 text-[13.5px] text-sepia">{t.blurb} {t.questions.length} questions.</p>
              <div className="mt-3"><ActionButton endpoint="/api/practitioner/intake-forms" body={{ template: t.key }} label="Copy to my forms" /></div>
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="font-display text-[22px]">My forms</h2>
        {forms.map((f) => (
          <details key={f.id} className="paper p-5">
            <summary className="cursor-pointer font-display text-[19px]">{f.title} <span className="text-[13px] text-sepia">· sent {f._count.responses} time{f._count.responses === 1 ? "" : "s"}</span></summary>
            <div className="mt-4"><IntakeFormEditor form={{ id: f.id, title: f.title, consentText: f.consentText, questions: f.questions as unknown as IntakeQuestion[] }} /></div>
          </details>
        ))}
        {!forms.length && <p className="text-[14px] text-sepia">None yet. Copy a template above, or send a template straight from a client&rsquo;s chart.</p>}
      </section>
    </div>
  );
}
