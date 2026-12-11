import { ArrowRight, BookOpen, Code2, Rocket } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  { icon: BookOpen, title: "Learn the concept", text: "Plain-language explanations, analogies and animated visuals for every idea." },
  { icon: Code2, title: "Build the feature", text: "Each lesson adds a real file to your assistant, with every line of code explained." },
  { icon: Rocket, title: "Ship the product", text: "Finish with a deployed, evaluated, documented AI system for your portfolio." },
];

export function PhilosophySection() {
  return (
    <section className="py-20" aria-labelledby="philosophy-title">
      <PageContainer>
        <SectionHeading align="center" eyebrow="The method" title={<span id="philosophy-title">Don&apos;t just learn AI Engineering. Build a real AI product while learning it.</span>} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass rounded-2xl p-6">
              <Icon className="size-6 text-cyan-300" aria-hidden />
              <p className="mt-4 font-display text-lg font-semibold text-mist-100">{title}</p>
              <p className="mt-2 text-sm text-mist-300">{text}</p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export function StartLearningCTA({ startHref }: { startHref: string }) {
  return (
    <section className="py-20" aria-labelledby="cta-title">
      <PageContainer>
        <div className="glass glow-border relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-500/15" aria-hidden />
          <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-semibold sm:text-4xl">
            Your first lesson takes 20 minutes.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-mist-300">No account, no payment, no setup on this site. Open Phase 01 and write the first line of your AI Knowledge Assistant.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={startHref} size="lg">
              Start Phase 01 <ArrowRight className="size-5" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/project" variant="secondary" size="lg">
              See the project
            </ButtonLink>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
