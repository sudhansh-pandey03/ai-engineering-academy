import type { ComponentType } from "react";
import type { LessonFrontmatter } from "@/types/lesson";
import { getLesson, getLessonPhase } from "./lesson-utils";

export interface LoadedLesson {
  Content: ComponentType;
  frontmatter: LessonFrontmatter;
}

/**
 * Loads a lesson's MDX module. The slug is validated against curriculum data
 * first, so only real files are ever imported.
 */
export async function loadLessonContent(slug: string): Promise<LoadedLesson | null> {
  const lesson = getLesson(slug);
  if (!lesson) return null;
  const dir = getLessonPhase(lesson).contentDir;
  const mod = (await import(`../../../content/lessons/${dir}/${slug}.mdx`)) as {
    default: ComponentType;
    frontmatter: LessonFrontmatter;
  };
  return { Content: mod.default, frontmatter: mod.frontmatter };
}
