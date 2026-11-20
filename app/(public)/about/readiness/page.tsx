import AcademySeal from "@/components/ui/academy-seal";
import { ButtonLink, Eyebrow } from "@/components/anw";
export const dynamic = "force-dynamic";
export default function Readiness() {
  const db = !!process.env.DATABASE_URL,
    auth = !!(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
  const rows = [
    ["Academic catalog", "Available · six schools and 48 courses"],
    ["Student records", db ? "Configured" : "Awaiting isolated database"],
    ["Sign-in and registration", auth ? "Configured" : "Awaiting isolated authentication"],
    [
      "Scholar AI",
      process.env.ANTHROPIC_API_KEY
        ? "Configured · usage requires authorization"
        : "Awaiting authorized AI configuration",
    ],
    [
      "Tuition and payments",
      process.env.STRIPE_SECRET_KEY
        ? "Configured · test payment verification required"
        : "Not enabled · tuition and test checkout configuration required",
    ],
  ];
  return (
    <div className="anw-starfield">
      <div className="mx-auto flex max-w-3xl flex-col gap-7 px-6 py-20">
        <AcademySeal size="md" variant="gold" />
        <Eyebrow>Office of the Registrar</Eyebrow>
        <h1 className="m-0 font-display text-[clamp(36px,4vw,52px)] font-normal leading-tight text-parchment">
          Academy service status
        </h1>
        <p className="m-0 text-[16px] leading-[1.7] text-parchment/75">
          The academic catalog can be explored independently of student services. This page reports configured
          integrations; configuration alone does not establish successful end-to-end verification.
        </p>
        <dl className="m-0 border border-gold/25 bg-night-raised">
          {rows.map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-3 border-b border-gold/15 p-5 last:border-0">
              <dt className="font-display text-[19px] text-parchment">{label}</dt>
              <dd className="m-0 font-mono text-[13px] text-parchment/70">{value}</dd>
            </div>
          ))}
        </dl>
        <div>
          <ButtonLink href="/schools">Explore the schools</ButtonLink>
        </div>
      </div>
    </div>
  );
}
