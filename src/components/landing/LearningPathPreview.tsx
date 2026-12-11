"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { phases } from "@/data/phases";
import { phaseAccents } from "@/config/site";
import { getPhaseLessons } from "@/lib/lessons/lesson-utils";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/** Eight phases on an animated path; each card links to that phase on the roadmap. */
export function LearningPathPreview() {
  return (
    <section className="py-20" aria-labelledby="path-title">
      <PageContainer>
        <SectionHeading
          align="center"
          eyebrow="Learning roadmap"
          title={<span id="path-title">Eight phases. One product.</span>}
          description="Each phase teaches a layer of modern AI engineering and adds that layer to your assistant. Nothing is used before it is taught."
        />
        <div className="relative mt-14">
          <svg className="absolute left-0 top-10 hidden h-4 w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 4" aria-hidden>
            <motion.path d="M 0 2 L 100 2" stroke="url(#path-g)" strokeWidth="0.4" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
            <defs>
              <linearGradient id="path-g" x1="0" x2="1">
                <stop offset="0" stopColor="#8b5cf6" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((phase, i) => {
              const accent = phaseAccents[phase.accent];
              return (
                <motion.li key={phase.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: (i % 4) * 0.1, duration: 0.5 }}>
                  <Link href={`/roadmap#${phase.id}`} className="glass group block h-full rounded-2xl p-5 transition-colors hover:border-white/20">
                    <span className={cn("grid size-10 place-items-center rounded-xl border font-display font-semibold", accent.border, accent.bg, accent.text)}>{String(phase.number).padStart(2, "0")}</span>
                    <p className="mt-4 font-display font-semibold text-mist-100">{phase.title}</p>
                    <p className="mt-1 text-sm text-mist-400">{phase.tagline}</p>
                    <p className={cn("mt-4 border-t border-white/[0.06] pt-3 font-mono text-xs", accent.text)}>
                      → {phase.milestone.capability}
                    </p>
                    <p className="mt-1 text-xs text-mist-400">{getPhaseLessons(phase.id).length} lessons</p>
                  </Link>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
}
