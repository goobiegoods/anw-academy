import { prisma } from "@/lib/prisma";
import PractitionerDirectory from "@/components/practitioner/PractitionerDirectory";
import { PageHero } from "@/components/anw";

export const dynamic = "force-dynamic";

export default async function PractitionerNetworkPage() {
  const practitioners = process.env.DATABASE_URL
    ? await prisma.practitionerProfile.findMany({
        where: { verifiedGraduate: true, directoryStatus: "active" },
        orderBy: { displayName: "asc" },
      })
    : [];

  const directory = practitioners.map((p) => ({
    id: p.id,
    displayName: p.displayName,
    bio: p.bio ?? "",
    location: p.location ?? "Location undisclosed",
    virtualAvailable: p.virtualAvailable,
    inPersonAvailable: p.inPersonAvailable,
    specialties: p.specialties,
    languages: p.languages,
    certifications: p.certifications,
    bookingUrl: p.bookingUrl,
  }));

  return (
    <div className="w-full">
      <PageHero
        eyebrow="The Practitioner Network"
        title="Verified graduates."
        accent="Real practitioners."
        lede={
          <p className="m-0">
            Every practitioner in this directory completed an ANW certification and was verified by faculty. Filter by
            specialty, location or virtual availability to find the right fit.
          </p>
        }
      />
      <section className="anw-desk">
        <div className="mx-auto max-w-campus px-5 py-16 sm:px-8">
          <PractitionerDirectory practitioners={directory} />
        </div>
      </section>
    </div>
  );
}
