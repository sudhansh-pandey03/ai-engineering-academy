import { describe, expect, it } from "vitest";
import { lessons } from "@/data/lessons";
import { phases } from "@/data/phases";
import { architectureNodes } from "@/data/projectMilestones";
import {
  getAdjacentLessons,
  getFirstLesson,
  getLesson,
  getLessonNumber,
  getLessonPhase,
  getLessonsForNode,
  getPhaseLessons,
  isLessonSlug,
  lessonHref,
  orderedLessons,
  totalDurationMinutes,
} from "@/lib/lessons/lesson-utils";

describe("lesson navigation", () => {
  it("starts at the first Phase 01 lesson", () => {
    const first = getFirstLesson();
    expect(first.phaseId).toBe("phase-01");
    expect(first.order).toBe(1);
    expect(getAdjacentLessons(first.slug).previous).toBeNull();
  });

  it("links every lesson to its neighbours in teaching order", () => {
    orderedLessons.forEach((lesson, index) => {
      const { previous, next } = getAdjacentLessons(lesson.slug);
      expect(previous?.slug ?? null).toBe(orderedLessons[index - 1]?.slug ?? null);
      expect(next?.slug ?? null).toBe(orderedLessons[index + 1]?.slug ?? null);
      expect(getLessonNumber(lesson.slug)).toBe(index + 1);
    });
  });

  it("crosses phase boundaries", () => {
    const lastOfPhase1 = getPhaseLessons("phase-01").at(-1)!;
    expect(getAdjacentLessons(lastOfPhase1.slug).next?.phaseId).toBe("phase-02");
  });

  it("handles unknown slugs safely", () => {
    expect(getLesson("nope")).toBeUndefined();
    expect(isLessonSlug("nope")).toBe(false);
    expect(getAdjacentLessons("nope")).toEqual({ previous: null, next: null });
    expect(getLessonNumber("nope")).toBe(0);
  });

  it("builds lesson URLs", () => {
    expect(lessonHref("docker")).toBe("/learn/docker");
  });
});

describe("curriculum data integrity", () => {
  it("has unique slugs", () => {
    expect(new Set(lessons.map((l) => l.slug)).size).toBe(lessons.length);
  });

  it("numbers lessons 1..n within every phase", () => {
    for (const phase of phases) {
      const orders = getPhaseLessons(phase.id).map((l) => l.order);
      expect(orders).toEqual(orders.map((_, i) => i + 1));
      expect(orders.length).toBeGreaterThan(0);
    }
  });

  it("maps every lesson to a known phase and node", () => {
    const nodeIds = new Set(architectureNodes.map((n) => n.id));
    for (const lesson of lessons) {
      expect(getLessonPhase(lesson).id).toBe(lesson.phaseId);
      expect(nodeIds.has(lesson.node)).toBe(true);
    }
  });

  it("gives every architecture node at least one lesson", () => {
    for (const node of architectureNodes) {
      expect(getLessonsForNode(node.id).length, node.id).toBeGreaterThan(0);
    }
  });

  it("sums durations", () => {
    expect(totalDurationMinutes()).toBe(lessons.reduce((s, l) => s + l.duration, 0));
    expect(totalDurationMinutes([])).toBe(0);
  });
});
