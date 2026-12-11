"use client";

import { Compass } from "lucide-react";
import { visualRegistry } from "@/components/visualizations/registry";
import { useLesson } from "./LessonContext";
import { LessonSection } from "./LessonSection";

/** Section 5: renders the concept visualizer configured for this lesson in data/lessons.ts. */
export function Visual({ caption }: { caption?: string }) {
  const lesson = useLesson();
  const entry = visualRegistry[lesson.visual];
  return (
    <LessonSection id="visual" icon={Compass}>
      <div className="not-prose">
        <div className="glass rounded-2xl p-4 sm:p-5">
          <p className="mb-4 font-display text-sm font-semibold text-mist-100">{entry.title}</p>
          {entry.render()}
        </div>
        <p className="mt-3 text-sm text-mist-400">{caption ?? entry.description}</p>
      </div>
    </LessonSection>
  );
}
