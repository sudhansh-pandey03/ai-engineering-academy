import { phases } from "@/data/phases";
import { architectureNodes } from "@/data/projectMilestones";
import { getLessonsForNode, getPhaseLessons, orderedLessons } from "@/lib/lessons/lesson-utils";
import type { Lesson } from "@/types/lesson";
import type { PhaseId } from "@/types/phase";
import type { ArchitectureNodeId, BuildState } from "@/types/project";
import { PROGRESS_VERSION, type StoredProgress } from "@/types/progress";

export const emptyProgress: StoredProgress = {
  version: PROGRESS_VERSION,
  completedLessons: [],
  lastVisitedLesson: null,
  quizScores: {},
  updatedAt: null,
};

const validSlugs = new Set(orderedLessons.map((l) => l.slug));

/**
 * Turns anything read from storage into a valid StoredProgress.
 * Unknown slugs, duplicates, bad types and old versions are dropped safely.
 */
export function sanitizeProgress(raw: unknown): StoredProgress {
  if (!raw || typeof raw !== "object") return emptyProgress;
  const data = raw as Record<string, unknown>;

  const completed = Array.isArray(data.completedLessons)
    ? [...new Set(data.completedLessons.filter((s): s is string => typeof s === "string" && validSlugs.has(s)))]
    : [];

  const last = typeof data.lastVisitedLesson === "string" && validSlugs.has(data.lastVisitedLesson) ? data.lastVisitedLesson : null;

  const quizScores: Record<string, number> = {};
  if (data.quizScores && typeof data.quizScores === "object") {
    for (const [slug, score] of Object.entries(data.quizScores as Record<string, unknown>)) {
      if (validSlugs.has(slug) && typeof score === "number" && score >= 0 && score <= 1) quizScores[slug] = score;
    }
  }

  return {
    version: PROGRESS_VERSION,
    completedLessons: completed,
    lastVisitedLesson: last,
    quizScores,
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : null,
  };
}

export function markLessonComplete(progress: StoredProgress, slug: string, now = new Date()): StoredProgress {
  if (!validSlugs.has(slug) || progress.completedLessons.includes(slug)) return progress;
  return { ...progress, completedLessons: [...progress.completedLessons, slug], updatedAt: now.toISOString() };
}

export function markLessonIncomplete(progress: StoredProgress, slug: string, now = new Date()): StoredProgress {
  if (!progress.completedLessons.includes(slug)) return progress;
  return { ...progress, completedLessons: progress.completedLessons.filter((s) => s !== slug), updatedAt: now.toISOString() };
}

export function recordVisit(progress: StoredProgress, slug: string): StoredProgress {
  if (!validSlugs.has(slug) || progress.lastVisitedLesson === slug) return progress;
  return { ...progress, lastVisitedLesson: slug };
}

export function recordQuizScore(progress: StoredProgress, slug: string, score: number, now = new Date()): StoredProgress {
  if (!validSlugs.has(slug)) return progress;
  const clamped = Math.min(1, Math.max(0, score));
  const best = Math.max(progress.quizScores[slug] ?? 0, clamped);
  if (progress.quizScores[slug] === best) return progress;
  return { ...progress, quizScores: { ...progress.quizScores, [slug]: best }, updatedAt: now.toISOString() };
}

export interface CompletionSummary {
  completed: number;
  total: number;
  ratio: number;
}

function summarize(list: Lesson[], completed: ReadonlySet<string>): CompletionSummary {
  const done = list.filter((l) => completed.has(l.slug)).length;
  return { completed: done, total: list.length, ratio: list.length === 0 ? 0 : done / list.length };
}

function stateFrom(summary: CompletionSummary): BuildState {
  if (summary.total > 0 && summary.completed === summary.total) return "complete";
  return summary.completed > 0 ? "in-progress" : "locked";
}

export function overallProgress(progress: StoredProgress): CompletionSummary {
  return summarize(orderedLessons, new Set(progress.completedLessons));
}

export function phaseProgress(progress: StoredProgress, phaseId: PhaseId): CompletionSummary {
  return summarize(getPhaseLessons(phaseId), new Set(progress.completedLessons));
}

/** A milestone is complete only when every lesson of its phase is complete. */
export function milestoneState(progress: StoredProgress, phaseId: PhaseId): BuildState {
  return stateFrom(phaseProgress(progress, phaseId));
}

/** A node is complete only when every lesson mapped to it is complete. */
export function nodeProgress(progress: StoredProgress, nodeId: ArchitectureNodeId): CompletionSummary {
  return summarize(getLessonsForNode(nodeId), new Set(progress.completedLessons));
}

export function nodeState(progress: StoredProgress, nodeId: ArchitectureNodeId): BuildState {
  return stateFrom(nodeProgress(progress, nodeId));
}

export function allNodeStates(progress: StoredProgress): Record<ArchitectureNodeId, BuildState> {
  return Object.fromEntries(architectureNodes.map((n) => [n.id, nodeState(progress, n.id)])) as Record<ArchitectureNodeId, BuildState>;
}

export function completedMilestoneCount(progress: StoredProgress): number {
  return phases.filter((p) => milestoneState(progress, p.id) === "complete").length;
}

/** The first lesson (in teaching order) that is not yet complete, or null when finished. */
export function nextIncompleteLesson(progress: StoredProgress): Lesson | null {
  const done = new Set(progress.completedLessons);
  return orderedLessons.find((l) => !done.has(l.slug)) ?? null;
}

/** Where "Continue learning" should go: next incomplete lesson, falling back to the last visited one. */
export function resumeLesson(progress: StoredProgress): Lesson | null {
  return nextIncompleteLesson(progress) ?? orderedLessons.find((l) => l.slug === progress.lastVisitedLesson) ?? null;
}

export function isCurriculumComplete(progress: StoredProgress): boolean {
  return progress.completedLessons.length === orderedLessons.length;
}

export interface ProjectFileState {
  path: string;
  /** Lessons that touch this file, in teaching order. */
  lessons: Lesson[];
  /** Lessons already completed for this file. */
  completedSteps: number;
  exists: boolean;
}

/** The learner's capstone repository, derived from which lessons are complete. */
export function projectFiles(progress: StoredProgress): ProjectFileState[] {
  const done = new Set(progress.completedLessons);
  const byPath = new Map<string, Lesson[]>();
  for (const lesson of orderedLessons) {
    const list = byPath.get(lesson.projectFile.path) ?? [];
    list.push(lesson);
    byPath.set(lesson.projectFile.path, list);
  }
  return [...byPath.entries()]
    .map(([path, list]) => {
      const completedSteps = list.filter((l) => done.has(l.slug)).length;
      return { path, lessons: list, completedSteps, exists: completedSteps > 0 };
    })
    .sort((a, b) => a.path.localeCompare(b.path));
}
