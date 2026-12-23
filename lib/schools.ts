import { cache } from "react";
import { unstable_cache } from "next/cache";
import { TAGS, SHARED_REVALIDATE_SECONDS } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";
import { schoolPresentation } from "@/components/anw/schools";
import { catalogSchools } from "@/lib/catalog";

const readSchools = unstable_cache(
  (includeHidden: boolean) => prisma.school.findMany({ where: includeHidden ? {} : { published: true }, orderBy: { order: "asc" }, include: { _count: { select: { courses: { where: { status: "published" } } } } } }),
  ["schools"],
  { tags: [TAGS.catalog], revalidate: SHARED_REVALIDATE_SECONDS },
);

export type SchoolView = {
  id: string; slug: string; name: string; shortName: string; description: string;
  numeral: string; catalogueNo: string; sigil: string; placeKey: string | null; placeName: string;
  tagline: string; isHeart: boolean; order: number; courseCount: number;
};

/** Published schools with their presentation. Fields edited in Admin › Schools win;
 *  the original six fall back to their approved lines until edited. */
export const getSchools = cache(async (opts: { includeHidden?: boolean } = {}): Promise<SchoolView[]> => {
  const rows = process.env.DATABASE_URL
    ? await readSchools(!!opts.includeHidden)
    : catalogSchools.map((s, i) => ({ ...s, id: s.slug, order: i + 1, numeral: null, catalogueNo: null, sigil: null, placeKey: null, placeName: null, tagline: null, isHeart: s.slug === "homeopathic-studies", published: true, _count: { courses: s._count.courses } }));
  return rows.map((s) => {
    const p = schoolPresentation(s.slug, s.order);
    return {
      id: s.id, slug: s.slug, name: s.name, shortName: s.name.replace(/^School of /, ""), description: s.description,
      numeral: s.numeral || p.numeral, catalogueNo: s.catalogueNo || p.catalogue, sigil: s.sigil || p.sigil,
      placeKey: s.placeKey ?? null, placeName: s.placeName || p.garden, tagline: s.tagline || p.line,
      isHeart: s.isHeart, order: s.order, courseCount: s._count.courses,
    };
  });
});
