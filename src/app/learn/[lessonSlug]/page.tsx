import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonLayout } from "@/components/lesson/LessonLayout";
import { loadLessonContent } from "@/lib/lessons/lesson-loader";
import { getLesson, orderedLessons } from "@/lib/lessons/lesson-utils";

interface Props {
  params: Promise<{ lessonSlug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return orderedLessons.map((l) => ({ lessonSlug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lessonSlug } = await params;
  const lesson = getLesson(lessonSlug);
  if (!lesson) return {};
  return { title: lesson.title, description: lesson.description };
}

export default async function LessonPage({ params }: Props) {
  const { lessonSlug } = await params;
  const lesson = getLesson(lessonSlug);
  if (!lesson) notFound();
  const loaded = await loadLessonContent(lessonSlug);
  if (!loaded) notFound();
  const { Content, frontmatter } = loaded;
  return (
    <LessonLayout lesson={lesson} frontmatter={frontmatter}>
      <Content />
    </LessonLayout>
  );
}
