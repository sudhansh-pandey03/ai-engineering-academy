"use client";

import { useEffect } from "react";
import { useProgress } from "@/hooks/useProgress";

/** Records the last visited lesson so learners can resume. Renders nothing. */
export function LessonVisitTracker({ slug }: { slug: string }) {
  const { visit } = useProgress();
  useEffect(() => visit(slug), [slug, visit]);
  return null;
}
