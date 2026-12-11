"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { phases } from "@/data/phases";
import { useProgress } from "@/hooks/useProgress";
import { nextIncompleteLesson } from "@/lib/progress/progress-utils";
import { PhaseCard } from "./PhaseCard";

/** All eight phases on an animated vertical path that fills as the learner scrolls. */
export function RoadmapTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const { progress, ready } = useProgress();
  const currentPhase = ready ? (nextIncompleteLesson(progress)?.phaseId ?? null) : "phase-01";

  return (
    <div ref={ref} className="relative pl-6 sm:pl-10">
      <div className="absolute bottom-0 left-2 top-0 w-px bg-white/10 sm:left-4" aria-hidden />
      <motion.div style={{ scaleY }} className="absolute bottom-0 left-2 top-0 w-px origin-top bg-gradient-to-b from-violet-400 via-blue-400 to-cyan-300 sm:left-4" aria-hidden />
      <div className="space-y-5">
        {phases.map((phase) => (
          <div key={phase.id} className="relative">
            <span className="absolute -left-[22px] top-8 size-3 rounded-full border-2 border-ink-950 bg-violet-400 sm:-left-[30px]" aria-hidden />
            <PhaseCard phase={phase} defaultOpen={phase.id === currentPhase} />
          </div>
        ))}
      </div>
    </div>
  );
}
