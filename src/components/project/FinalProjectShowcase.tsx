"use client";

import { motion } from "motion/react";
import { Trophy } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import { isCurriculumComplete, overallProgress } from "@/lib/progress/progress-utils";
import { phases } from "@/data/phases";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";

/** Final completion celebration; renders only when every lesson is complete. */
export function FinalProjectShowcase() {
  const { progress, ready } = useProgress();
  if (!ready || !isCurriculumComplete(progress)) return null;
  const { total } = overallProgress(progress);
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className="glass glow-border relative overflow-hidden rounded-3xl p-8 text-center sm:p-12"
      aria-labelledby="showcase-title"
    >
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute size-1.5 rounded-full"
          style={{ left: `${(i * 37) % 100}%`, top: "100%", background: ["#a78bfa", "#60a5fa", "#22d3ee"][i % 3] }}
          animate={{ y: [-10, -420], opacity: [0, 1, 0] }}
          transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.25, ease: "easeOut" }}
        />
      ))}
      <Trophy className="mx-auto size-12 text-amber-300" aria-hidden />
      <h2 id="showcase-title" className="mt-4 text-3xl font-semibold sm:text-4xl">
        You built the <span className="text-gradient">{siteConfig.projectName}</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-mist-300">
        {total} lessons, {phases.length} milestones, one production-grade AI product: document ingestion, semantic search, grounded RAG answers with citations,
        a controlled agent, guardrails, evaluations, observability and a deployed, documented service.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/learn/final-project-review" variant="secondary">
          Revisit the final review
        </ButtonLink>
        <ButtonLink href="/learn/documentation">Polish your portfolio README</ButtonLink>
      </div>
    </motion.section>
  );
}
