import { HeroSection } from "@/components/landing/HeroSection";
import { ProjectPreview } from "@/components/landing/ProjectPreview";
import { LearningPathPreview } from "@/components/landing/LearningPathPreview";
import { CompletionVisualization } from "@/components/landing/CompletionVisualization";
import { PhilosophySection, StartLearningCTA } from "@/components/landing/StartLearningCTA";
import { phases } from "@/data/phases";
import { getFirstLesson, lessonHref, orderedLessons, totalDurationMinutes } from "@/lib/lessons/lesson-utils";

export default function HomePage() {
  const startHref = lessonHref(getFirstLesson().slug);
  return (
    <>
      <HeroSection startHref={startHref} lessonCount={orderedLessons.length} phaseCount={phases.length} hours={Math.round(totalDurationMinutes() / 60)} />
      <PhilosophySection />
      <ProjectPreview />
      <LearningPathPreview />
      <CompletionVisualization />
      <StartLearningCTA startHref={startHref} />
    </>
  );
}
