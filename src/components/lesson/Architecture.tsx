"use client";

import { Blocks } from "lucide-react";
import Link from "next/link";
import { architectureNodes } from "@/data/projectMilestones";
import { useProgress } from "@/hooks/useProgress";
import { allNodeStates, emptyProgress } from "@/lib/progress/progress-utils";
import { ArchitectureDiagram } from "@/components/project/ArchitectureDiagram";
import { ArchitectureLegend } from "@/components/project/ArchitectureLegend";
import { useLesson } from "./LessonContext";
import { LessonSection } from "./LessonSection";
import type { ReactNode } from "react";

/** Section 6: the capstone architecture with this lesson's component highlighted. */
export function Architecture({ children }: { children?: ReactNode }) {
  const lesson = useLesson();
  const { progress, ready } = useProgress();
  const node = architectureNodes.find((n) => n.id === lesson.node)!;
  const states = allNodeStates(ready ? progress : emptyProgress);
  return (
    <LessonSection id="architecture" icon={Blocks}>
      {children}
      <div className="not-prose mt-4 rounded-2xl border border-white/[0.08] bg-ink-900/60 p-3 sm:p-4">
        <div className="-mx-1 overflow-x-auto px-1">
          <ArchitectureDiagram states={states} highlight={[lesson.node]} className="min-w-[560px]" label={`Architecture with ${node.label} highlighted`} />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-mist-300">
            This lesson builds <span className="font-semibold text-cyan-200">{node.label}</span>: {node.description}
          </p>
          <Link href="/project" className="text-xs text-violet-300 hover:underline">
            Open full project view →
          </Link>
        </div>
        <div className="mt-3"><ArchitectureLegend /></div>
      </div>
    </LessonSection>
  );
}
