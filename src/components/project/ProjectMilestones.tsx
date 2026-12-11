"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CheckCircle2, CircleDashed, Loader } from "lucide-react";
import { phases } from "@/data/phases";
import { phaseAccents } from "@/config/site";
import { useProgress } from "@/hooks/useProgress";
import { milestoneState, phaseProgress } from "@/lib/progress/progress-utils";
import { getPhaseLessons, lessonHref } from "@/lib/lessons/lesson-utils";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

/** Eight phase milestones; each completes only when all of its lessons are complete. */
export function ProjectMilestones() {
  const { progress, ready } = useProgress();
  return (
    <ol className="relative space-y-4 border-l border-white/10 pl-6">
      {phases.map((phase, i) => {
        const state = ready ? milestoneState(progress, phase.id) : "locked";
        const summary = phaseProgress(progress, phase.id);
        const accent = phaseAccents[phase.accent];
        const firstLesson = getPhaseLessons(phase.id)[0];
        const Icon = state === "complete" ? CheckCircle2 : state === "in-progress" ? Loader : CircleDashed;
        return (
          <motion.li
            key={phase.id}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.04 }}
            className="relative"
          >
            <span className={cn("absolute -left-[33px] top-1 grid size-5 place-items-center rounded-full bg-ink-950", state === "complete" ? accent.text : state === "in-progress" ? "text-amber-300" : "text-mist-400/60")}>
              <Icon className="size-5" aria-hidden />
            </span>
            <div className={cn("glass rounded-xl p-4", state === "complete" && "glow-border")}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display font-semibold text-mist-100">
                  <span className={cn("mr-2 font-mono text-xs", accent.text)}>0{phase.number}</span>
                  {phase.milestone.title}
                </p>
                <span className="font-mono text-xs text-mist-400">
                  {ready ? `${summary.completed}/${summary.total}` : `–/${summary.total}`} lessons
                </span>
              </div>
              <p className="mt-1 text-sm text-mist-300">{phase.milestone.outcome}</p>
              <ProgressBar value={ready ? summary.ratio : 0} label={`${phase.title} progress`} color={accent.hex} className="mt-3" />
              {state !== "complete" && firstLesson && (
                <Link href={lessonHref(firstLesson.slug)} className={cn("mt-3 inline-block text-xs font-medium hover:underline", accent.text)}>
                  {state === "locked" ? "Start this phase →" : "Continue this phase →"}
                </Link>
              )}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
