"use client";

import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { lessonSections } from "@/config/curriculum";
import { phaseAccents } from "@/config/site";
import { getPhase } from "@/data/phases";
import { useProgress } from "@/hooks/useProgress";
import { phaseProgress } from "@/lib/progress/progress-utils";
import { getPhaseLessons, lessonHref } from "@/lib/lessons/lesson-utils";
import type { Lesson } from "@/types/lesson";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

/** Sticky lesson navigation: the 12 sections of this lesson plus all lessons in the phase. */
export function LessonSidebar({ lesson }: { lesson: Lesson }) {
  const { progress, ready } = useProgress();
  const phase = getPhase(lesson.phaseId);
  const accent = phaseAccents[phase.accent];
  const lessons = getPhaseLessons(lesson.phaseId);
  const summary = phaseProgress(progress, phase.id);
  const done = new Set(ready ? progress.completedLessons : []);

  return (
    <aside className="hidden lg:block" aria-label="Lesson navigation">
      <div className="sticky top-24 max-h-[calc(100dvh-7rem)] space-y-6 overflow-y-auto pb-6 pr-2">
        <nav aria-label="On this page">
          <p className="mb-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-mist-400">On this page</p>
          <ol className="space-y-0.5 border-l border-white/10">
            {lessonSections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1 pl-3 text-[0.8rem] text-mist-400 hover:border-cyan-300 hover:text-mist-100">
                  <span className="mr-1.5 font-mono text-[0.68rem] text-mist-400/60">{String(i + 1).padStart(2, "0")}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <nav aria-label={`${phase.title} lessons`}>
          <p className={cn("mb-1 font-mono text-[0.68rem] uppercase tracking-[0.18em]", accent.text)}>Phase {String(phase.number).padStart(2, "0")}</p>
          <p className="text-sm font-semibold text-mist-100">{phase.title}</p>
          <ProgressBar value={ready ? summary.ratio : 0} label={`${phase.title} progress`} color={accent.hex} className="my-3" />
          <ul className="space-y-0.5">
            {lessons.map((l) => {
              const current = l.slug === lesson.slug;
              return (
                <li key={l.slug}>
                  <Link
                    href={lessonHref(l.slug)}
                    aria-current={current ? "page" : undefined}
                    className={cn("flex items-start gap-2 rounded-lg px-2 py-1.5 text-[0.8rem]", current ? "bg-white/[0.06] text-mist-100" : "text-mist-400 hover:text-mist-100")}
                  >
                    {done.has(l.slug) ? <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-300" aria-label="Complete" /> : <Circle className="mt-0.5 size-3.5 shrink-0 opacity-50" aria-hidden />}
                    {l.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
