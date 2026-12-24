import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { PAGE_THEMES, cleanSlug, type PageService } from "@/lib/practice/page-themes";
import PageEditor from "@/components/practice/PageEditor";

export default async function MyPage() {
  const { profile } = await requirePractitioner();
  const leads = await prisma.client.count({ where: { practitionerId: profile.id, tags: { has: "from my page" } } });
  // Practice in a box: a first draft from the directory profile, ready to edit.
  const services = (profile.pageServices as PageService[] | null) ?? [
    { name: "First consultation", length: "", price: "", blurb: "We go through your intake together and agree a plan." },
    { name: "Follow-up", length: "", price: "", blurb: "We review how the plan is going and adjust it." },
  ];
  const initial = {
    slug: profile.pageSlug ?? cleanSlug(profile.displayName),
    theme: profile.pageTheme,
    headline: profile.pageHeadline ?? [profile.specialties[0], profile.location && `in ${profile.location}`].filter(Boolean).join(" ") ?? "",
    about: profile.pageAbout ?? profile.bio ?? "",
    services,
    published: profile.pagePublished,
    enquiries: profile.pageEnquiries,
  };
  return (
    <div className="space-y-6">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-[.24em] text-copper-deep">Your page</p>
        <h1 className="mt-2 font-display text-[34px]">A page for your practice</h1>
        <p className="text-[14.5px] text-sepia">
          Started for you from your directory profile. Set your prices, open it, and share the link. {leads ? `${leads} enquir${leads === 1 ? "y has" : "ies have"} come from it so far.` : ""}
          {profile.verifiedGraduate ? " Your verified-graduate seal shows on it." : " The verified-graduate seal appears once the Academy confirms your diploma."}
        </p>
      </header>
      <PageEditor initial={initial} themes={Object.entries(PAGE_THEMES).map(([key, t]) => ({ key, label: t.label, bg: t.bg, accent: t.accent, band: t.band }))} />
    </div>
  );
}
