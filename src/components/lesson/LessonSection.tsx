import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Blocks, Compass, Cpu, Hammer, HelpCircle, Lightbulb, Target } from "lucide-react";
import type { LessonSectionId } from "@/config/curriculum";
import { lessonSections } from "@/config/curriculum";
import { cn } from "@/lib/utils";

interface LessonSectionProps {
  id: LessonSectionId;
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
  /** Overrides the default section title. */
  title?: string;
}

/** One numbered step of the 12-step lesson structure. */
export function LessonSection({ id, icon: Icon, children, className, title }: LessonSectionProps) {
  const index = lessonSections.findIndex((s) => s.id === id);
  const label = title ?? lessonSections[index]?.label ?? id;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-24 py-8 first:pt-0", className)}>
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300">
          <Icon className="size-4.5" aria-hidden />
        </span>
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-mist-400">Step {String(index + 1).padStart(2, "0")}</p>
          <h2 id={`${id}-title`} className="text-xl font-semibold sm:text-2xl">{label}</h2>
        </div>
      </div>
      <div className="lesson-prose">{children}</div>
    </section>
  );
}

export const What = ({ children }: { children: ReactNode }) => <LessonSection id="what" icon={Target}>{children}</LessonSection>;
export const Why = ({ children }: { children: ReactNode }) => <LessonSection id="why" icon={HelpCircle}>{children}</LessonSection>;
export const Technical = ({ children }: { children: ReactNode }) => <LessonSection id="technical" icon={Cpu}>{children}</LessonSection>;
export const Practice = ({ children }: { children: ReactNode }) => <LessonSection id="practice" icon={Hammer}>{children}</LessonSection>;

export function Analogy({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <LessonSection id="analogy" icon={Lightbulb}>
      <div className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.08] to-transparent p-5">
        {title && <p className="mb-2 font-display font-semibold text-violet-200">{title}</p>}
        <div className="lesson-prose">{children}</div>
      </div>
    </LessonSection>
  );
}

export { Compass as VisualIcon };

export const CodeSection = ({ children }: { children: ReactNode }) => (
  <LessonSection id="code" icon={Blocks} title="Code walkthrough">
    {children}
  </LessonSection>
);
