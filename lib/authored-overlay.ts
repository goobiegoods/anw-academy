// Applies the authored ANW courses (lib/authored-content.json, built from
// prisma/curriculum/authored) over whatever the database holds, so module
// titles, lesson titles and lesson prose show the authored versions even on a
// database seeded with the older generated content.
import authoredData from "./authored-content.json";
import { applyAuthoredLesson, type AuthoredLesson } from "./authored-cards";

type AuthoredCourseData = { moduleTitles: string[]; lessons: AuthoredLesson[] };
const DATA = authoredData as unknown as Record<string, AuthoredCourseData>;

export function getAuthoredCourse(courseSlug: string): AuthoredCourseData | null {
  return DATA[courseSlug] ?? null;
}

/** Module title by module position (0-based), or the stored title. */
export function authoredModuleTitle(courseSlug: string, moduleIndex: number, fallback: string): string {
  return getAuthoredCourse(courseSlug)?.moduleTitles[moduleIndex] ?? fallback;
}

/** Lesson title by position across the course (0-based), or the stored title. */
export function authoredLessonTitle(courseSlug: string, lessonIndex: number, fallback: string): string {
  return getAuthoredCourse(courseSlug)?.lessons[lessonIndex]?.title ?? fallback;
}

/** Lesson content JSON with authored prose applied, or the stored content. */
export function authoredLessonContent(courseSlug: string, lessonIndex: number, storedContent: string): string {
  const lesson = getAuthoredCourse(courseSlug)?.lessons[lessonIndex];
  return lesson ? applyAuthoredLesson(storedContent, lesson) : storedContent;
}
