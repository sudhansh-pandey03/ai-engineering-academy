"use client";

import Link from "next/link";
import { CheckCircle2, PlayCircle } from "lucide-react";
import type { Lesson } from "@/types/lesson";
import { lessonHref } from "@/lib/lessons/lesson-utils";
import { cn } from "@/lib/utils";

interface LessonNodeProps {
  lesson: Lesson;
  complete: boolean;
  isNext: boolean;
  accentText: string;
}

export function LessonNode({ lesson, complete, isNext, accentText }: LessonNodeProps) {
  return (
    <li>
      <Link
        href={lessonHref(lesson.slug)}
        className={cn(
          "group flex items-start gap-3 rounded-xl border p-3 transition-colors",
          isNext ? "border-cyan-400/40 bg-cyan-500/[0.06]" : "border-transparent hover:border-white/10 hover:bg-white/[0.03]",
        )}
      >
        <span className="mt-0.5 shrink-0">
          {complete ? (
            <CheckCircle2 className="size-5 text-emerald-300" aria-label="Complete" />
          ) : (
            <span className={cn("grid size-5 place-items-center rounded-full border font-mono text-[0.65rem]", isNext ? "border-cyan-300 text-cyan-200" : "border-white/20 text-mist-400")}>
              {lesson.order}
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className={cn("block text-sm font-medium", complete ? "text-mist-300" : "text-mist-100")}>{lesson.title}</span>
          <span className="mt-0.5 block text-xs text-mist-400">{lesson.description}</span>
          <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.68rem] text-mist-400">
            <span>{lesson.duration} min</span>
            <span className={accentText}>
              {lesson.projectFile.action === "create" ? "+" : "~"} {lesson.projectFile.path}
            </span>
          </span>
        </span>
        {isNext && <PlayCircle className="size-5 shrink-0 text-cyan-300 opacity-80 group-hover:opacity-100" aria-label="Up next" />}
      </Link>
    </li>
  );
}
