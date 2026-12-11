import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectWorkspace } from "@/components/project/ProjectWorkspace";
import { ProjectMilestones } from "@/components/project/ProjectMilestones";
import { CodebaseTree } from "@/components/project/CodebaseTree";
import { FinalProjectShowcase } from "@/components/project/FinalProjectShowcase";
import { ResetProgressButton } from "@/components/roadmap/ResetProgressButton";
import { StorageNotice } from "@/components/roadmap/StorageNotice";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Your project",
  description: `Track your ${siteConfig.projectName}: architecture, milestones and the files you have built.`,
};

export default function ProjectPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Capstone</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Your {siteConfig.projectName}</h1>
          <p className="mt-4 max-w-2xl text-lg text-mist-300">
            Every component below is built by specific lessons. A component lights up only when all of its lessons are complete, and the same goes for each milestone.
          </p>
        </div>
        <ResetProgressButton />
      </div>

      <div className="mt-10 space-y-10">
        <FinalProjectShowcase />
        <section aria-labelledby="arch-title">
          <h2 id="arch-title" className="mb-4 text-2xl font-semibold">Architecture</h2>
          <ProjectWorkspace />
        </section>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <section aria-labelledby="milestones-title">
            <h2 id="milestones-title" className="mb-4 text-2xl font-semibold">Milestones</h2>
            <ProjectMilestones />
          </section>
          <section aria-labelledby="files-title">
            <h2 id="files-title" className="mb-4 text-2xl font-semibold">Your codebase</h2>
            <Card className="p-4 sm:p-5">
              <CodebaseTree />
            </Card>
            <div className="mt-4">
              <StorageNotice />
            </div>
          </section>
        </div>
      </div>
    </PageContainer>
  );
}
