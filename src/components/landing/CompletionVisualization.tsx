"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import { phases } from "@/data/phases";
import { architectureNodes } from "@/data/projectMilestones";
import type { ArchitectureNodeId, BuildState } from "@/types/project";
import { ArchitectureDiagram } from "@/components/project/ArchitectureDiagram";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { cn } from "@/lib/utils";

/** Demo of how the architecture grows phase by phase (illustrative, independent of the learner's real progress). */
export function CompletionVisualization() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotionPreference();
  const [built, setBuilt] = useState(reduced ? phases.length : 1);
  const [playing, setPlaying] = useState(!reduced);

  useEffect(() => {
    if (!playing || !inView) return;
    const id = window.setInterval(() => setBuilt((b) => (b >= phases.length ? 1 : b + 1)), 1600);
    return () => window.clearInterval(id);
  }, [playing, inView]);

  const builtPhases = new Set(phases.slice(0, built).map((p) => p.id));
  const states = Object.fromEntries(architectureNodes.map((n) => [n.id, builtPhases.has(n.phaseId) ? "complete" : "locked"])) as Record<ArchitectureNodeId, BuildState>;
  const current = phases[built - 1]!;

  return (
    <section className="py-20" aria-labelledby="growth-title">
      <PageContainer>
        <SectionHeading
          eyebrow="Project evolution"
          title={<span id="growth-title">Watch your architecture grow.</span>}
          description="Every completed lesson lights up a real component of your system. Your own project page tracks this live as you learn."
        />
        <div ref={ref} className="glass mt-10 rounded-3xl p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setPlaying((p) => !p)} className="grid size-9 place-items-center rounded-lg bg-white/5 text-mist-200 hover:bg-white/10" aria-label={playing ? "Pause animation" : "Play animation"}>
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Phases">
              {phases.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={built === i + 1}
                  onClick={() => {
                    setBuilt(i + 1);
                    setPlaying(false);
                  }}
                  className={cn("rounded-lg px-2.5 py-1 font-mono text-xs", i < built ? "bg-cyan-500/15 text-cyan-100" : "bg-white/5 text-mist-400")}
                >
                  {String(p.number).padStart(2, "0")}
                </button>
              ))}
            </div>
            <p className="ml-auto text-sm text-mist-300" aria-live="polite">
              After phase {current.number}: <span className="text-mist-100">{current.milestone.title}</span>
            </p>
          </div>
          <div className="-mx-2 overflow-x-auto px-2">
            <ArchitectureDiagram states={states} className="min-w-[640px]" label={`Architecture after phase ${current.number}`} />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
