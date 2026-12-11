export const PROGRESS_STORAGE_KEY = "ai-engineering-academy:progress";
export const PROGRESS_VERSION = 1;

/**
 * The only progress data that is persisted. Phase progress, node state and
 * milestones are all DERIVED from completedLessons, so they can never disagree.
 */
export interface StoredProgress {
  version: typeof PROGRESS_VERSION;
  completedLessons: string[];
  lastVisitedLesson: string | null;
  /** Best knowledge-check score per lesson slug (0–1). */
  quizScores: Record<string, number>;
  updatedAt: string | null;
}

export type StorageStatus = "loading" | "available" | "unavailable";
