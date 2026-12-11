"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import { completedMilestoneCount, isCurriculumComplete, overallProgress, resumeLesson } from "@/lib/progress/progress-utils";
import { getFirstLesson, lessonHref, totalDurationMinutes } from "@/lib/lessons/lesson-utils";
import { formatDuration, formatPercent } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { ResetProgressButton } from "./ResetProgressButton";
import { StorageNotice } from "./StorageNotice";

/** Overall progress, resume button and reset action. */
export function ProgressOverview() {
  const { progress, ready } = useProgress();
  const summary = overallProgress(progress);
  const resume = ready ? resumeLesson(progress) : null;
  const started = ready && summary.completed > 0;
  const finished = ready && isCurriculumComplete(progress);
  const target = resume ?? getFirstLesson();

  return (
    <Card glow className="p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <ProgressRing value={ready ? summary.ratio : 0} size={84} stroke={7} label={`${formatPercent(summary.ratio)} of the curriculum complete`}>
          <span className="font-display text-lg font-semibold text-mist-100">{ready ? formatPercent(summary.ratio) : "–"}</span>
        </ProgressRing>
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg font-semibold text-mist-100">
            {finished ? "Curriculum complete. Your assistant is shipped!" : started ? "Welcome back, engineer." : "Your journey starts here."}
          </p>
          <p className="mt-1 text-sm text-mist-300">
            {ready ? summary.completed : 0} of {summary.total} lessons · {ready ? completedMilestoneCount(progress) : 0} of 8 milestones ·{" "}
            {formatDuration(totalDurationMinutes())} total
          </p>
          {started && !finished && resume && <p className="mt-1 truncate text-sm text-cyan-200">Next up: {resume.title}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ButtonLink href={lessonHref(target.slug)}>
            {finished ? <Sparkles className="size-4" aria-hidden /> : null}
            {finished ? "Review lessons" : started ? "Continue learning" : "Start Phase 01"}
            {!finished && <ArrowRight className="size-4" aria-hidden />}
          </ButtonLink>
          <ResetProgressButton />
        </div>
      </div>
      <div className="mt-4 border-t border-white/[0.06] pt-3">
        <StorageNotice />
      </div>
    </Card>
  );
}
