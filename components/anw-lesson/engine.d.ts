import type { AnwLessonContext } from "@/lib/anw-lesson/context";

/** Renders an ANW-format lesson into root; returns a cleanup function. */
export function mountAnwLesson(root: HTMLElement, ctx: AnwLessonContext): () => void;
