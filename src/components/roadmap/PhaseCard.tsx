"use client";

import { motion } from "motion/react";
import { ChevronDown, Flag } from "lucide-react";
import { useState } from "react";
import type { Phase } from "@/types/phase";
import { phaseAccents } from "@/config/site";
import { useProgress } from "@/hooks/useProgress";
import { milestoneState, nextIncompleteLesson, phaseProgress } from "@/lib/progress/progress-utils";
import { getPhaseLessons, totalDurationMinutes } from "@/lib/lessons/lesson-utils";
import { formatDuration } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { LessonNode } from "./LessonNode";

export function PhaseCard({ phase, defaultOpen = false }: { phase: Phase; defaultOpen?: boolean }) {
  const { progress, ready } = useProgress();
  // null until the learner toggles; until then follow defaultOpen (which can change once progress loads).
  const [toggled, setToggled] = useState<boolean | null>(null);
  const open = toggled ?? defaultOpen;
  const lessons = getPhaseLessons(phase.id);
  const summary = phaseProgress(progress, phase.id);
  const state = ready ? milestoneState(progress, phase.id) : "locked";
  const next = ready ? nextIncompleteLesson(progress) : null;
  const accent = phaseAccents[phase.accent];
  const done = new Set(ready ? progress.completedLessons : []);
  const panelId = `${phase.id}-lessons`;

  return (
    <motion.article
      id={phase.id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className={cn("glass scroll-mt-24 rounded-2xl", state === "complete" && "glow-border")}
    >
      <button type="button" onClick={() => setToggled(!open)} aria-expanded={open} aria-controls={panelId} className="flex w-full items-start gap-4 p-5 text-left sm:p-6">
        <span className={cn("grid size-12 shrink-0 place-items-center rounded-xl border font-display text-lg font-semibold", accent.border, accent.bg, accent.text)}>
          {String(phase.number).padStart(2, "0")}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-display text-lg font-semibold text-mist-100 sm:text-xl">{phase.title}</span>
            {state === "complete" && <Badge tone="emerald">Milestone reached</Badge>}
            {state === "in-progress" && <Badge tone="amber">In progress</Badge>}
          </span>
          <span className="mt-1 block text-sm text-mist-300">{phase.tagline}</span>
          <span className="mt-3 flex items-center gap-3">
            <ProgressBar value={ready ? summary.ratio : 0} label={`${phase.title} progress`} color={accent.hex} className="max-w-xs" />
            <span className="shrink-0 font-mono text-xs text-mist-400">
              {ready ? summary.completed : 0}/{summary.total} · {formatDuration(totalDurationMinutes(lessons))}
            </span>
          </span>
        </span>
        <ChevronDown className={cn("mt-1 size-5 shrink-0 text-mist-400 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      {open && (
        <div id={panelId} className="border-t border-white/[0.06] px-3 pb-4 pt-3 sm:px-5">
          <p className="px-2 pb-3 text-sm text-mist-300">{phase.description}</p>
          <ul className="space-y-1">
            {lessons.map((lesson) => (
              <LessonNode key={lesson.slug} lesson={lesson} complete={done.has(lesson.slug)} isNext={next?.slug === lesson.slug} accentText={accent.text} />
            ))}
          </ul>
          <div className={cn("mx-2 mt-4 flex items-start gap-3 rounded-xl border p-3", accent.border, accent.bg)}>
            <Flag className={cn("mt-0.5 size-4 shrink-0", accent.text)} aria-hidden />
            <p className="text-sm">
              <span className="font-semibold text-mist-100">Project milestone: {phase.milestone.title}.</span>{" "}
              <span className="text-mist-300">{phase.milestone.outcome}</span>
            </p>
          </div>
        </div>
      )}
    </motion.article>
  );
}
