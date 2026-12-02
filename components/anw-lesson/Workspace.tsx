"use client";

import { useEffect, useRef } from "react";
import { mountAnwLesson } from "./engine.js";
import type { AnwLessonContext } from "@/lib/anw-lesson/context";
import "./anw-lesson.css";

/** The ANW lesson workspace: the approved benchmark, mounted with the student's saved work. */
export default function AnwLessonWorkspace({ ctx }: { ctx: AnwLessonContext }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return mountAnwLesson(ref.current, ctx);
  }, [ctx]);
  return <div ref={ref} className="anw-lesson" />;
}
