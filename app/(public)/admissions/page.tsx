import { getSchools } from "@/lib/schools";
import { getCopy } from "@/lib/copy";
import { Placeholderish } from "@/components/ds";
import { Eyebrow, PageHero, toRoman } from "@/components/anw";
import AdmissionsForm from "@/components/public/AdmissionsForm";
import TrustMarks from "@/components/site/TrustMarks";

const STEPS = [
  { title: "You write to us", body: "A short application: who you are, what you have studied, and the school that calls to you." },
  { title: "A person reads it", body: "Every application is read personally by our admissions team. Expect a reply within five business days." },
  { title: "Your first lesson arrives", body: "Once you are admitted, your first lesson letter and lecture are waiting in your study." },
];

export default async function AdmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { school } = await searchParams;
  const slug = typeof school === "string" ? school : "";
  const [all, c] = await Promise.all([getSchools(), getCopy()]);
  const names = [...all.map((s) => s.name), "Multiple Schools / Undecided"];
  const schoolName = all.find((s) => s.slug === slug || s.name === slug)?.name ?? "";
  const initialSchool = names.includes(schoolName) ? schoolName : "";

  return (
    <div className="w-full">
      <PageHero
        eyebrow="Admissions · Office of the Registrar"
        title="Apply to"
        accent="the Academy."
        lede={
          <p className="m-0"><Placeholderish text={c("admissions.intro")} /></p>
        }
      >
        <ol className="m-0 grid max-w-[640px] list-none gap-px border border-gold/20 bg-gold/20 p-0 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2 bg-night px-5 py-5">
              <span className="font-mono text-[12px] tracking-[0.2em] text-gold">{toRoman(i + 1)}.</span>
              <span className="font-display text-[19px] leading-tight text-parchment">{s.title}</span>
              <span className="text-[13px] leading-[1.6] text-parchment/70">{s.body}</span>
            </li>
          ))}
        </ol>
      </PageHero>

      <div className="wrap" style={{ paddingBlock: 44 }}>
        <TrustMarks only={["reader", "sample", "syllabus", "register", "stripe", "scope"]} heading="Before you apply" />
      </div>

      <section className="anw-desk">
        <div className="mx-auto max-w-campus px-5 py-20 sm:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <Eyebrow tone="copper">Form A-1</Eyebrow>
            <p className="m-0 mt-3 font-display text-[20px] italic text-sepia-deep">
              Tuition: <Placeholderish text={c("tuition.summary")} /> {c("tuition.refunds")}
            </p>
          </div>
          <AdmissionsForm initialSchool={initialSchool} schools={names} thanks={c("admissions.thanks")} />
        </div>
      </section>
    </div>
  );
}
