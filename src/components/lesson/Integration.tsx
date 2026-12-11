"use client";

import type { ReactNode } from "react";
import { FilePlus2, FilePenLine, Puzzle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLesson } from "./LessonContext";
import { LessonSection } from "./LessonSection";

/** Section 11: how this lesson changes the learner's AI Knowledge Assistant. */
export function Integration({ children }: { children: ReactNode }) {
  const { projectFile } = useLesson();
  const Icon = projectFile.action === "create" ? FilePlus2 : FilePenLine;
  return (
    <LessonSection id="integration" icon={Puzzle}>
      <div className="not-prose mb-4 flex items-start gap-3 rounded-xl border border-cyan-400/25 bg-cyan-500/[0.06] p-4">
        <Icon className="mt-0.5 size-5 shrink-0 text-cyan-300" aria-hidden />
        <div className="min-w-0">
          <p className="font-mono text-sm text-cyan-100 break-all">
            {siteConfig.projectRepoName}/{projectFile.path}
          </p>
          <p className="mt-1 text-sm text-mist-300">
            <span className="font-medium text-mist-100">{projectFile.action === "create" ? "New file" : "Updated"}:</span> {projectFile.summary}
          </p>
        </div>
      </div>
      {children}
    </LessonSection>
  );
}
