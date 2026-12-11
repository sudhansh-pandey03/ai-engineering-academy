"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, GraduationCap, RotateCcw, XCircle } from "lucide-react";
import { curriculumConfig } from "@/config/curriculum";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useLesson } from "./LessonContext";
import { LessonSection } from "./LessonSection";

export interface QuizQuestion {
  q: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  explain: string;
}

/** Section 10: multiple-choice knowledge check. Passing it unlocks "Mark complete". */
export function KnowledgeCheck({ questions }: { questions: QuizQuestion[] }) {
  const lesson = useLesson();
  const { progress, saveQuizScore } = useProgress();
  const [choices, setChoices] = useState<(number | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const correct = questions.filter((q, i) => choices[i] === q.answer).length;
  const score = questions.length ? correct / questions.length : 0;
  const passed = score >= curriculumConfig.quizPassThreshold;
  const best = progress.quizScores[lesson.slug];
  const allAnswered = choices.every((c) => c !== null);

  return (
    <LessonSection id="check" icon={GraduationCap}>
      <div className="not-prose space-y-4">
        {best !== undefined && !submitted && (
          <p className="text-sm text-mist-400">Your best score so far: {Math.round(best * 100)}%</p>
        )}
        {questions.map((question, qi) => (
          <fieldset key={qi} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
            <legend className="px-1 text-sm font-medium text-mist-100">
              {qi + 1}. {question.q}
            </legend>
            <div className="mt-2 grid gap-2">
              {question.options.map((option, oi) => {
                const chosen = choices[qi] === oi;
                const isRight = question.answer === oi;
                return (
                  <label
                    key={oi}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors",
                      !submitted && (chosen ? "border-violet-400/60 bg-violet-500/10" : "border-white/[0.08] hover:border-white/20"),
                      submitted && isRight && "border-emerald-400/50 bg-emerald-500/10",
                      submitted && chosen && !isRight && "border-rose-400/50 bg-rose-500/10",
                      submitted && !chosen && !isRight && "border-white/[0.05] opacity-60",
                    )}
                  >
                    <input
                      type="radio"
                      name={`q-${qi}`}
                      className="mt-0.5 accent-violet-500"
                      checked={chosen}
                      disabled={submitted}
                      onChange={() => setChoices((c) => c.map((v, i) => (i === qi ? oi : v)))}
                    />
                    <span className="text-mist-200">{option}</span>
                    {submitted && isRight && <CheckCircle2 className="ml-auto size-4 shrink-0 text-emerald-300" aria-label="Correct answer" />}
                    {submitted && chosen && !isRight && <XCircle className="ml-auto size-4 shrink-0 text-rose-300" aria-label="Your incorrect answer" />}
                  </label>
                );
              })}
            </div>
            {submitted && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3 text-sm text-mist-300">
                {question.explain}
              </motion.p>
            )}
          </fieldset>
        ))}

        <div className="flex flex-wrap items-center gap-3" aria-live="polite">
          {!submitted ? (
            <Button
              onClick={() => {
                setSubmitted(true);
                saveQuizScore(lesson.slug, score);
              }}
              disabled={!allAnswered}
            >
              Check answers
            </Button>
          ) : (
            <>
              <p className={cn("text-sm font-medium", passed ? "text-emerald-300" : "text-amber-300")}>
                {correct}/{questions.length} correct. {passed ? "Passed. You can mark this lesson complete below." : `You need ${Math.ceil(curriculumConfig.quizPassThreshold * questions.length)} to pass. Review the explanations and try again.`}
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSubmitted(false);
                  setChoices(questions.map(() => null));
                }}
              >
                <RotateCcw className="size-4" aria-hidden /> Retry
              </Button>
            </>
          )}
        </div>
      </div>
    </LessonSection>
  );
}
