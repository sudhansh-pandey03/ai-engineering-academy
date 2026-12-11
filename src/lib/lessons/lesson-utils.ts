import { lessons } from "@/data/lessons";
import { phases } from "@/data/phases";
import type { Lesson } from "@/types/lesson";
import type { Phase, PhaseId } from "@/types/phase";
import type { ArchitectureNodeId } from "@/types/project";

const lessonBySlug = new Map(lessons.map((l) => [l.slug, l]));

/** Lessons in global teaching order (phase order, then lesson order). */
export const orderedLessons: Lesson[] = [...lessons].sort((a, b) => {
  const pa = phases.findIndex((p) => p.id === a.phaseId);
  const pb = phases.findIndex((p) => p.id === b.phaseId);
  return pa - pb || a.order - b.order;
});

export function getLesson(slug: string): Lesson | undefined {
  return lessonBySlug.get(slug);
}

export function isLessonSlug(slug: string): boolean {
  return lessonBySlug.has(slug);
}

export function getPhaseLessons(phaseId: PhaseId): Lesson[] {
  return orderedLessons.filter((l) => l.phaseId === phaseId);
}

export function getLessonsForNode(nodeId: ArchitectureNodeId): Lesson[] {
  return orderedLessons.filter((l) => l.node === nodeId);
}

export function getLessonPhase(lesson: Lesson): Phase {
  const phase = phases.find((p) => p.id === lesson.phaseId);
  if (!phase) throw new Error(`Lesson ${lesson.slug} references unknown phase ${lesson.phaseId}`);
  return phase;
}

export function getAdjacentLessons(slug: string): { previous: Lesson | null; next: Lesson | null } {
  const index = orderedLessons.findIndex((l) => l.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: orderedLessons[index - 1] ?? null,
    next: orderedLessons[index + 1] ?? null,
  };
}

/** 1-based global lesson number, e.g. "Lesson 14 of 83". */
export function getLessonNumber(slug: string): number {
  return orderedLessons.findIndex((l) => l.slug === slug) + 1;
}

export function getFirstLesson(): Lesson {
  const first = orderedLessons[0];
  if (!first) throw new Error("Curriculum has no lessons");
  return first;
}

export function lessonHref(slug: string): string {
  return `/learn/${slug}`;
}

export function totalDurationMinutes(list: Lesson[] = orderedLessons): number {
  return list.reduce((sum, l) => sum + l.duration, 0);
}
