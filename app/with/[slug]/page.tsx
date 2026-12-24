import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PAGE_THEMES, isTheme, type PageService } from "@/lib/practice/page-themes";
import EnquiryForm from "@/components/practice/EnquiryForm";
import AcademySeal from "@/components/ui/academy-seal";

export const dynamic = "force-dynamic";

async function load(slug: string) {
  if (!/^[a-z0-9-]{3,40}$/.test(slug)) return null;
  return prisma.practitionerProfile.findFirst({ where: { pageSlug: slug, pagePublished: true } });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await load((await params).slug);
  return p ? { title: `${p.displayName} · ${p.pageHeadline ?? "Natural wellness practice"}`, description: (p.pageAbout ?? p.bio ?? "").slice(0, 160) } : { title: "Not found" };
}

export default async function PractitionerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await load(slug);
  if (!p) notFound();
  const t = PAGE_THEMES[isTheme(p.pageTheme) ? p.pageTheme : "garden"];
  const services = ((p.pageServices as PageService[] | null) ?? []).filter((s) => s.name);
  const first = p.displayName.split(" ")[0];
  return (
    <div style={{ background: t.bg, color: t.ink }} className="min-h-screen font-sans">
      <section style={{ background: t.band, color: t.bandInk }} className="relative overflow-hidden px-6 pb-16 pt-14 sm:px-10">
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-16 select-none font-display text-[320px] leading-none opacity-[0.07]">{t.mark}</span>
        <div className="relative mx-auto max-w-5xl">
          <p className="text-[15px] opacity-80">{[p.location, p.virtualAvailable && "online", p.inPersonAvailable && "in person"].filter(Boolean).join(" · ")}</p>
          <h1 className="mt-3 font-display text-[44px] leading-[1.05] sm:text-[60px]">{p.displayName}</h1>
          {p.pageHeadline && <p className="mt-4 max-w-2xl font-display text-[22px] leading-snug sm:text-[26px]" style={{ fontStyle: "italic" }}>{p.pageHeadline}</p>}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {p.pageEnquiries && <a href="#enquire" style={{ background: t.bandInk, color: t.band }} className="px-6 py-3 text-[16px] no-underline">Ask to work with {first}</a>}
            {p.bookingUrl && <a href={p.bookingUrl} rel="noopener noreferrer" style={{ borderColor: t.bandInk, color: t.bandInk }} className="border px-6 py-3 text-[16px] no-underline">Book a visit</a>}
          </div>
          {p.verifiedGraduate && (
            <Link href="/verify" className="mt-8 inline-flex items-center gap-3 no-underline" style={{ color: t.bandInk }}>
              <AcademySeal size="xs" variant="gold" className="h-10 w-10" decorative />
              <span className="text-[14px] leading-tight">Verified graduate of the<br />Academy of Natural Wellness</span>
            </Link>
          )}
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section>
          <h2 className="font-display text-[30px]">About {first}</h2>
          <p className="mt-4 whitespace-pre-wrap text-[17px] leading-relaxed">{p.pageAbout ?? p.bio}</p>
          {!!p.specialties.length && (
            <ul className="mt-6 flex flex-wrap gap-2">{p.specialties.map((s) => <li key={s} style={{ borderColor: t.accent, color: t.accent }} className="border px-3 py-1 text-[14px]">{s}</li>)}</ul>
          )}
        </section>
        {!!services.length && (
          <section>
            <h2 className="font-display text-[30px]">Working together</h2>
            <ol className="mt-4 space-y-5">
              {services.map((s, i) => (
                <li key={i} style={{ borderColor: t.accent }} className="border-l-4 pl-4">
                  <p className="font-display text-[21px]">{s.name}</p>
                  <p className="text-[14.5px] opacity-75">{[s.length, s.price].filter(Boolean).join(" · ")}</p>
                  {s.blurb && <p className="mt-1 text-[15.5px]">{s.blurb}</p>}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      {p.pageEnquiries && (
        <section id="enquire" style={{ background: t.band, color: t.bandInk }} className="px-6 py-14 sm:px-10">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-[32px]">Ask to work with {first}</h2>
            <p className="mt-2 text-[16px] opacity-85">Tell {first} a little about what you&rsquo;re hoping for. You&rsquo;ll hear back by email.</p>
            <EnquiryForm slug={slug} first={first} ink={t.band} paper={t.bandInk} />
          </div>
        </section>
      )}
      <footer className="px-6 py-8 text-center text-[13px] opacity-70">
        {p.displayName} offers traditional wellness education and support, not medical diagnosis or treatment. Keep your medical provider informed. In an emergency, call your local emergency number.
        <br />Practice kept on the ANW Practitioner&rsquo;s Desk.
      </footer>
    </div>
  );
}
