import { catalogSchools } from "@/lib/catalog";
import { authoredLessonTitle, authoredModuleTitle } from "@/lib/authored-overlay";

export type CatalogCourseRow = {
  id: string; slug: string; title: string; description: string; level: number; estimatedHours: number;
  tuitionLabel: string | null;
  modules: { id: string; title: string; lessons: { id: string; title: string }[] }[];
};

/** Without a database (a development preview), list a school's courses from the curriculum source,
 *  with the authored module and lesson titles. */
export function catalogCourses(schoolSlug: string): CatalogCourseRow[] {
  const cat = catalogSchools.find((s) => s.slug === schoolSlug);
  return (cat?.courses ?? []).map((co) => {
    let n = 0;
    return {
      ...co,
      tuitionLabel: null as string | null,
      modules: co.modules.map((m, mi) => ({
        ...m,
        title: authoredModuleTitle(co.slug, mi, m.title),
        lessons: m.lessons.map((l) => ({ ...l, title: authoredLessonTitle(co.slug, n++, l.title) })),
      })),
    };
  });
}

/** Everything the search palette can jump to: schools and their courses. */
export function searchIndex() {
  return catalogSchools.map((s) => ({
    slug: s.slug,
    name: s.name,
    courses: catalogCourses(s.slug).map((c) => ({ slug: c.slug, title: c.title, level: c.level,
      lessons: c.modules.flatMap((m) => m.lessons.map((l) => l.title)) })),
  }));
}
