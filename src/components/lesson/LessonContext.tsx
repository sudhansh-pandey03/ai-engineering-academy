"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Lesson } from "@/types/lesson";

const LessonContext = createContext<Lesson | null>(null);

/** Makes the current lesson's metadata available to MDX components such as <Visual /> and <Architecture />. */
export function LessonProvider({ lesson, children }: { lesson: Lesson; children: ReactNode }) {
  return <LessonContext.Provider value={lesson}>{children}</LessonContext.Provider>;
}

export function useLesson(): Lesson {
  const lesson = useContext(LessonContext);
  if (!lesson) throw new Error("useLesson must be used inside <LessonProvider>");
  return lesson;
}
