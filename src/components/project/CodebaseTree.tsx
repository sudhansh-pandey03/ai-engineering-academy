"use client";

import { AnimatePresence, motion } from "motion/react";
import { FileCode2, FileText, Lock } from "lucide-react";
import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";
import { projectFiles } from "@/lib/progress/progress-utils";
import { lessonHref } from "@/lib/lessons/lesson-utils";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** The learner's knowledge-assistant/ repository; files appear as their lessons are completed. */
export function CodebaseTree() {
  const { progress, ready } = useProgress();
  const files = projectFiles(progress);
  const built = ready ? files.filter((f) => f.exists).length : 0;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between font-mono text-xs text-mist-400">
        <span>{siteConfig.projectRepoName}/</span>
        <span>
          {built}/{files.length} files
        </span>
      </div>
      <ul className="space-y-1 font-mono text-[0.8rem]">
        <AnimatePresence initial={false}>
          {files.map((file) => {
            const exists = ready && file.exists;
            const Icon = !exists ? Lock : file.path.endsWith(".py") ? FileCode2 : FileText;
            const nextStep = file.lessons.find((l) => !progress.completedLessons.includes(l.slug));
            return (
              <motion.li key={file.path} layout className={cn("flex items-center gap-2 rounded-lg px-2 py-1.5", exists ? "text-mist-100" : "text-mist-400/50")}>
                <Icon className={cn("size-3.5 shrink-0", exists ? "text-cyan-300" : "")} aria-hidden />
                <span className="min-w-0 flex-1 truncate">{file.path}</span>
                {file.lessons.length > 1 && (
                  <span className="shrink-0 text-[0.7rem] text-mist-400" title="Lessons that build this file">
                    {ready ? file.completedSteps : 0}/{file.lessons.length}
                  </span>
                )}
                {nextStep && (
                  <Link href={lessonHref(nextStep.slug)} className="shrink-0 text-[0.7rem] text-violet-300 hover:underline" aria-label={`Build ${file.path} in lesson ${nextStep.title}`}>
                    build
                  </Link>
                )}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
