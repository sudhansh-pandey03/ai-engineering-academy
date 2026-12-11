"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Circle } from "lucide-react";
import { architectureNodes } from "@/data/projectMilestones";
import { getPhase } from "@/data/phases";
import { useProgress } from "@/hooks/useProgress";
import { allNodeStates, completedMilestoneCount, nodeProgress, overallProgress } from "@/lib/progress/progress-utils";
import { getLessonsForNode, lessonHref } from "@/lib/lessons/lesson-utils";
import type { ArchitectureNodeId } from "@/types/project";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ArchitectureLegend } from "./ArchitectureLegend";

/** Interactive architecture of the learner's capstone with a detail panel per component. */
export function ProjectWorkspace() {
  const { progress, ready } = useProgress();
  const [selected, setSelected] = useState<ArchitectureNodeId>("api-server");
  const states = allNodeStates(ready ? progress : { ...progress, completedLessons: [] });
  const node = architectureNodes.find((n) => n.id === selected)!;
  const nodeLessons = getLessonsForNode(selected);
  const np = nodeProgress(progress, selected);
  const overall = overallProgress(progress);
  const builtNodes = Object.values(states).filter((s) => s === "complete").length;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <Card className="p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <Badge tone="cyan">{ready ? builtNodes : 0}/{architectureNodes.length} components built</Badge>
            <Badge tone="violet">{ready ? completedMilestoneCount(progress) : 0}/8 milestones</Badge>
            <Badge>{ready ? overall.completed : 0}/{overall.total} lessons</Badge>
          </div>
          <ArchitectureLegend />
        </div>
        <div className="-mx-2 overflow-x-auto px-2">
          <ArchitectureDiagram states={states} selected={selected} onSelect={setSelected} className="min-w-[640px]" label="Your AI Knowledge Assistant architecture. Select a component for details." />
        </div>
        <p className="mt-2 text-xs text-mist-400 sm:hidden">Scroll sideways to see the whole diagram.</p>
      </Card>

      <AnimatePresence mode="wait">
        <motion.div key={selected} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          <Card className="h-full p-5" aria-live="polite">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">Phase {getPhase(node.phaseId).number} component</p>
            <h3 className="mt-1 text-xl font-semibold">{node.label}</h3>
            <p className="mt-2 text-sm text-mist-300">{node.description}</p>
            <p className="mt-4 font-mono text-xs text-mist-400">
              {ready ? np.completed : 0}/{np.total} building lessons complete
            </p>
            <ul className="mt-3 space-y-1.5">
              {nodeLessons.map((l) => {
                const done = ready && progress.completedLessons.includes(l.slug);
                return (
                  <li key={l.slug}>
                    <Link href={lessonHref(l.slug)} className="flex items-start gap-2 rounded-lg p-1.5 text-sm text-mist-200 hover:bg-white/5">
                      {done ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300" aria-label="Complete" /> : <Circle className="mt-0.5 size-4 shrink-0 text-mist-400/60" aria-label="Not complete" />}
                      <span>
                        {l.title}
                        <span className="block font-mono text-[0.7rem] text-mist-400">{l.projectFile.path}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
