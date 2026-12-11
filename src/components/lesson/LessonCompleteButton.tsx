"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Flag, Lock, PartyPopper } from "lucide-react";
import { curriculumConfig } from "@/config/curriculum";
import { getPhase } from "@/data/phases";
import { useProgress } from "@/hooks/useProgress";
import { milestoneState } from "@/lib/progress/progress-utils";
import { lessonHref } from "@/lib/lessons/lesson-utils";
import type { Lesson } from "@/types/lesson";
import { Button } from "@/components/ui/Button";
import { LessonSection } from "./LessonSection";

interface Props {
  lesson: Lesson;
  next: Pick<Lesson, "slug" | "title"> | null;
}

/** Section 12: completion. Requires a passed knowledge check, so completion always means something. */
export function LessonCompleteButton({ lesson, next }: Props) {
  const { progress, ready, complete, uncomplete } = useProgress();
  const isComplete = progress.completedLessons.includes(lesson.slug);
  const quizScore = progress.quizScores[lesson.slug];
  const quizPassed = quizScore !== undefined && quizScore >= curriculumConfig.quizPassThreshold;
  const phase = getPhase(lesson.phaseId);
  const milestoneReached = ready && milestoneState(progress, lesson.phaseId) === "complete";

  return (
    <LessonSection id="complete" icon={Flag}>
      <div className="not-prose">
        <AnimatePresence mode="wait">
          {isComplete ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="glass glow-border rounded-2xl p-6"
              role="status"
            >
              <div className="flex items-start gap-3">
                <motion.span initial={{ rotate: -20, scale: 0.5 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 300 }}>
                  <CheckCircle2 className="size-8 text-emerald-300" aria-hidden />
                </motion.span>
                <div>
                  <p className="font-display text-lg font-semibold text-mist-100">Lesson complete</p>
                  <p className="mt-1 text-sm text-mist-300">
                    <span className="font-mono text-cyan-200">{lesson.projectFile.path}</span> is now part of your capstone.
                  </p>
                </div>
              </div>
              {milestoneReached && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-4 flex items-start gap-3 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4">
                  <PartyPopper className="mt-0.5 size-5 shrink-0 text-amber-300" aria-hidden />
                  <p className="text-sm text-amber-100">
                    <span className="font-semibold">Milestone reached: {phase.milestone.title}.</span> {phase.milestone.outcome}
                  </p>
                </motion.div>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {next ? (
                  <Link href={lessonHref(next.slug)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-500 px-5 text-sm font-medium text-white">
                    Next: {next.title} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                ) : (
                  <Link href="/project" className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-500 px-5 text-sm font-medium text-white">
                    See your finished project <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
                <Link href="/project" className="inline-flex h-11 items-center rounded-xl px-4 text-sm text-mist-300 hover:bg-white/5">
                  View project progress
                </Link>
                <Button variant="ghost" onClick={() => uncomplete(lesson.slug)}>
                  Mark as not complete
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="todo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass rounded-2xl p-6">
              <p className="text-sm text-mist-300">
                Finished the practical task and passed the knowledge check? Mark the lesson complete to add{" "}
                <span className="font-mono text-cyan-200">{lesson.projectFile.path}</span> to your project.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={() => complete(lesson.slug)} disabled={!ready || !quizPassed}>
                  {quizPassed ? <CheckCircle2 className="size-5" aria-hidden /> : <Lock className="size-4" aria-hidden />}
                  Mark lesson complete
                </Button>
                {ready && !quizPassed && (
                  <a href="#check" className="text-sm text-amber-200 hover:underline">
                    Pass the knowledge check first ↑
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LessonSection>
  );
}
