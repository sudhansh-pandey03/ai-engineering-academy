import type { PhaseId } from "./phase";
import type { ArchitectureNodeId } from "./project";
import type { VisualKey } from "./visual";

export interface ProjectFileChange {
  /** Path inside the learner's knowledge-assistant/ repository. */
  path: string;
  action: "create" | "update";
  /** One-line description of what the lesson adds to the file. */
  summary: string;
}

export interface Lesson {
  slug: string;
  phaseId: PhaseId;
  /** 1-based position inside the phase. */
  order: number;
  title: string;
  description: string;
  /** Estimated minutes. */
  duration: number;
  /** Which concept visualizer the lesson renders. */
  visual: VisualKey;
  /** The architecture component this lesson builds or extends. */
  node: ArchitectureNodeId;
  /** The capstone file this lesson creates or changes. */
  projectFile: ProjectFileChange;
}

/** Shape of the YAML frontmatter at the top of every lesson MDX file. */
export interface LessonFrontmatter {
  title: string;
  description: string;
  phase: PhaseId;
  order: number;
  duration: number;
  objectives: string[];
  milestone: string;
}
