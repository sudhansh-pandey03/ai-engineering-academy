import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProgressOverview } from "@/components/roadmap/ProgressOverview";
import { RoadmapTimeline } from "@/components/roadmap/RoadmapTimeline";
import { phases } from "@/data/phases";
import { orderedLessons, totalDurationMinutes } from "@/lib/lessons/lesson-utils";
import { formatDuration } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Curriculum roadmap",
  description: "Eight phases from engineering foundations to a deployed AI Knowledge Assistant.",
};

export default function RoadmapPage() {
  return (
    <PageContainer className="max-w-4xl py-12 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Curriculum</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">The roadmap</h1>
      <p className="mt-4 max-w-2xl text-lg text-mist-300">
        {phases.length} phases, {orderedLessons.length} lessons, about {formatDuration(totalDurationMinutes())} of guided building. Every lesson adds a real piece to your AI
        Knowledge Assistant, and every milestone unlocks a new capability.
      </p>
      <div className="mt-8">
        <ProgressOverview />
      </div>
      <div className="mt-12">
        <RoadmapTimeline />
      </div>
    </PageContainer>
  );
}
