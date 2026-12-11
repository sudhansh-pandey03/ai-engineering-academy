/** Identifier of one of the eight curriculum phases. */
export type PhaseId =
  | "phase-01"
  | "phase-02"
  | "phase-03"
  | "phase-04"
  | "phase-05"
  | "phase-06"
  | "phase-07"
  | "phase-08";

export interface Phase {
  id: PhaseId;
  /** 1-based display number. */
  number: number;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  /** Folder name inside content/lessons/. */
  contentDir: string;
  /** Tailwind-safe accent key (see config/site.ts → phaseAccents). */
  accent: PhaseAccent;
  milestone: ProjectMilestone;
}

export type PhaseAccent = "violet" | "indigo" | "blue" | "cyan" | "teal" | "emerald" | "amber" | "rose";

export interface ProjectMilestone {
  title: string;
  /** What the learner can do with the assistant once the milestone is reached. */
  outcome: string;
  /** Visible capability shown in the project preview. */
  capability: string;
}
