import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Target } from "lucide-react";
import type { ReactNode } from "react";
import { phaseAccents } from "@/config/site";
import { getPhase } from "@/data/phases";
import { getAdjacentLessons, getLessonNumber, lessonHref, orderedLessons } from "@/lib/lessons/lesson-utils";
import type { Lesson, LessonFrontmatter } from "@/types/lesson";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { LessonProvider } from "./LessonContext";
import { LessonSidebar } from "./LessonSidebar";
import { LessonCompleteButton } from "./LessonCompleteButton";
import { LessonVisitTracker } from "./LessonVisitTracker";
import { LessonStatusBadge } from "./LessonStatusBadge";

interface LessonLayoutProps {
  lesson: Lesson;
  frontmatter: LessonFrontmatter;
  children: ReactNode;
}

/** Page shell for every lesson: header, objectives, MDX body, completion and prev/next navigation. */
export function LessonLayout({ lesson, frontmatter, children }: LessonLayoutProps) {
  const phase = getPhase(lesson.phaseId);
  const accent = phaseAccents[phase.accent];
  const { previous, next } = getAdjacentLessons(lesson.slug);

  return (
    <LessonProvider lesson={lesson}>
      <LessonVisitTracker slug={lesson.slug} />
      <PageContainer className="grid gap-10 py-10 lg:grid-cols-[230px_minmax(0,1fr)] xl:gap-14">
        <LessonSidebar lesson={lesson} />
        <article className="min-w-0 max-w-3xl">
          <header className="mb-10">
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-mist-400">
              <Link href="/roadmap" className="hover:text-mist-100">Roadmap</Link>
              <span aria-hidden>/</span>
              <Link href={`/roadmap#${phase.id}`} className={cn("hover:underline", accent.text)}>
                Phase {String(phase.number).padStart(2, "0")} · {phase.shortTitle}
              </Link>
            </nav>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="violet">Lesson {getLessonNumber(lesson.slug)} of {orderedLessons.length}</Badge>
              <Badge>
                <Clock className="size-3" aria-hidden /> {lesson.duration} min
              </Badge>
              <LessonStatusBadge slug={lesson.slug} />
            </div>
            <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{lesson.title}</h1>
            <p className="mt-3 text-lg text-mist-300">{lesson.description}</p>
            <div className="glass mt-6 rounded-2xl p-5">
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-mist-100">
                <Target className="size-4 text-cyan-300" aria-hidden /> By the end of this lesson you will
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-mist-300">
                {frontmatter.objectives.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="text-cyan-300" aria-hidden>▸</span> {o}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-mist-400">
                <span className="font-semibold text-mist-300">Capstone milestone:</span> {frontmatter.milestone}
              </p>
            </div>
          </header>

          <div className="divide-y divide-white/[0.06]">{children}</div>

          <div className="border-t border-white/[0.06]">
            <LessonCompleteButton lesson={lesson} next={next ? { slug: next.slug, title: next.title } : null} />
          </div>

          <nav aria-label="Lesson pagination" className="mt-6 grid gap-3 sm:grid-cols-2">
            {previous ? (
              <Link href={lessonHref(previous.slug)} className="glass group rounded-xl p-4 hover:border-white/20">
                <span className="flex items-center gap-1 text-xs text-mist-400"><ArrowLeft className="size-3.5" aria-hidden /> Previous</span>
                <span className="mt-1 block text-sm font-medium text-mist-100">{previous.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={lessonHref(next.slug)} className="glass group rounded-xl p-4 text-right hover:border-white/20">
                <span className="flex items-center justify-end gap-1 text-xs text-mist-400">Next <ArrowRight className="size-3.5" aria-hidden /></span>
                <span className="mt-1 block text-sm font-medium text-mist-100">{next.title}</span>
              </Link>
            ) : (
              <Link href="/project" className="glass rounded-xl p-4 text-right hover:border-white/20">
                <span className="text-xs text-mist-400">Finish</span>
                <span className="mt-1 block text-sm font-medium text-mist-100">View your completed project</span>
              </Link>
            )}
          </nav>
        </article>
      </PageContainer>
    </LessonProvider>
  );
}
