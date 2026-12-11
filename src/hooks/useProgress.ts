"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  getServerSnapshot,
  getServerStatus,
  getSnapshot,
  getStatus,
  resetProgress,
  subscribe,
  updateProgress,
} from "@/lib/progress/progress-storage";
import { markLessonComplete, markLessonIncomplete, recordQuizScore, recordVisit } from "@/lib/progress/progress-utils";

/**
 * React access to learner progress. Components read derived values through
 * lib/progress/progress-utils.ts and never touch localStorage directly.
 * `ready` is false during server rendering and the first client render, so
 * UI can avoid flashing "0% complete" before storage is read.
 */
export function useProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const status = useSyncExternalStore(subscribe, getStatus, getServerStatus);

  const complete = useCallback((slug: string) => updateProgress((p) => markLessonComplete(p, slug)), []);
  const uncomplete = useCallback((slug: string) => updateProgress((p) => markLessonIncomplete(p, slug)), []);
  const visit = useCallback((slug: string) => updateProgress((p) => recordVisit(p, slug)), []);
  const saveQuizScore = useCallback((slug: string, score: number) => updateProgress((p) => recordQuizScore(p, slug, score)), []);

  return {
    progress,
    status,
    ready: status !== "loading",
    complete,
    uncomplete,
    visit,
    saveQuizScore,
    reset: resetProgress,
  };
}
