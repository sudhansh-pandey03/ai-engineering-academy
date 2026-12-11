import { describe, expect, it } from "vitest";
import { getPhaseLessons, orderedLessons } from "@/lib/lessons/lesson-utils";
import {
  allNodeStates,
  completedMilestoneCount,
  emptyProgress,
  isCurriculumComplete,
  markLessonComplete,
  markLessonIncomplete,
  milestoneState,
  nextIncompleteLesson,
  nodeState,
  overallProgress,
  phaseProgress,
  projectFiles,
  recordQuizScore,
  recordVisit,
  resumeLesson,
  sanitizeProgress,
} from "@/lib/progress/progress-utils";
import type { StoredProgress } from "@/types/progress";

const first = orderedLessons[0]!;
const second = orderedLessons[1]!;
const now = new Date("2026-01-01T00:00:00Z");

function completeAll(slugs: string[], start: StoredProgress = emptyProgress): StoredProgress {
  return slugs.reduce((p, slug) => markLessonComplete(p, slug, now), start);
}

describe("sanitizeProgress", () => {
  it("returns empty progress for garbage input", () => {
    expect(sanitizeProgress(null)).toEqual(emptyProgress);
    expect(sanitizeProgress("nope")).toEqual(emptyProgress);
    expect(sanitizeProgress(42)).toEqual(emptyProgress);
  });

  it("drops unknown slugs, duplicates and invalid scores", () => {
    const result = sanitizeProgress({
      completedLessons: [first.slug, first.slug, "not-a-lesson", 7],
      lastVisitedLesson: "missing",
      quizScores: { [first.slug]: 0.8, [second.slug]: 3, unknown: 0.5 },
      updatedAt: "2026-01-01T00:00:00.000Z",
    });
    expect(result.completedLessons).toEqual([first.slug]);
    expect(result.lastVisitedLesson).toBeNull();
    expect(result.quizScores).toEqual({ [first.slug]: 0.8 });
    expect(result.updatedAt).toBe("2026-01-01T00:00:00.000Z");
  });
});

describe("lesson completion", () => {
  it("marks a lesson complete once and records the time", () => {
    const once = markLessonComplete(emptyProgress, first.slug, now);
    expect(once.completedLessons).toEqual([first.slug]);
    expect(once.updatedAt).toBe(now.toISOString());
    expect(markLessonComplete(once, first.slug, now)).toBe(once);
  });

  it("ignores unknown slugs", () => {
    expect(markLessonComplete(emptyProgress, "made-up", now)).toBe(emptyProgress);
  });

  it("can mark a lesson incomplete again", () => {
    const done = markLessonComplete(emptyProgress, first.slug, now);
    expect(markLessonIncomplete(done, first.slug, now).completedLessons).toEqual([]);
    expect(markLessonIncomplete(emptyProgress, first.slug, now)).toBe(emptyProgress);
  });
});

describe("quiz scores and visits", () => {
  it("keeps the best score and clamps to 0..1", () => {
    let p = recordQuizScore(emptyProgress, first.slug, 0.5, now);
    p = recordQuizScore(p, first.slug, 0.3, now);
    expect(p.quizScores[first.slug]).toBe(0.5);
    p = recordQuizScore(p, first.slug, 1.7, now);
    expect(p.quizScores[first.slug]).toBe(1);
  });

  it("records the last visited lesson", () => {
    const p = recordVisit(emptyProgress, second.slug);
    expect(p.lastVisitedLesson).toBe(second.slug);
    expect(recordVisit(p, second.slug)).toBe(p);
    expect(recordVisit(p, "made-up")).toBe(p);
  });
});

describe("derived progress", () => {
  it("computes overall and phase ratios", () => {
    const p = completeAll([first.slug]);
    expect(overallProgress(p)).toEqual({ completed: 1, total: orderedLessons.length, ratio: 1 / orderedLessons.length });
    const phase = phaseProgress(p, first.phaseId);
    expect(phase.completed).toBe(1);
    expect(phase.total).toBe(getPhaseLessons(first.phaseId).length);
  });

  it("never marks a milestone complete until every lesson in the phase is complete", () => {
    const phaseLessons = getPhaseLessons("phase-01").map((l) => l.slug);
    expect(milestoneState(emptyProgress, "phase-01")).toBe("locked");
    const allButOne = completeAll(phaseLessons.slice(0, -1));
    expect(milestoneState(allButOne, "phase-01")).toBe("in-progress");
    expect(completedMilestoneCount(allButOne)).toBe(0);
    const all = completeAll(phaseLessons);
    expect(milestoneState(all, "phase-01")).toBe("complete");
    expect(completedMilestoneCount(all)).toBe(1);
  });

  it("derives architecture node states from mapped lessons", () => {
    expect(nodeState(emptyProgress, "workspace")).toBe("locked");
    const p = completeAll([first.slug]);
    expect(nodeState(p, first.node)).toMatch(/in-progress|complete/);
    const states = allNodeStates(p);
    expect(Object.values(states).filter((s) => s !== "locked")).toHaveLength(1);
  });

  it("resumes at the next incomplete lesson and detects completion", () => {
    expect(nextIncompleteLesson(emptyProgress)?.slug).toBe(first.slug);
    const p = completeAll([first.slug]);
    expect(resumeLesson(p)?.slug).toBe(second.slug);
    const everything = completeAll(orderedLessons.map((l) => l.slug));
    expect(isCurriculumComplete(everything)).toBe(true);
    expect(nextIncompleteLesson(everything)).toBeNull();
    expect(resumeLesson(recordVisit(everything, second.slug))?.slug).toBe(second.slug);
  });

  it("derives the capstone file tree from completed lessons", () => {
    const before = projectFiles(emptyProgress);
    expect(before.every((f) => !f.exists)).toBe(true);
    const after = projectFiles(completeAll([first.slug]));
    const created = after.filter((f) => f.exists);
    expect(created.map((f) => f.path)).toEqual([first.projectFile.path]);
  });
});
