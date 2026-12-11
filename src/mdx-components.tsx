import type { MDXComponents } from "mdx/types";
import { Analogy, CodeSection, Practice, Technical, What, Why } from "@/components/lesson/LessonSection";
import { Visual } from "@/components/lesson/Visual";
import { Architecture } from "@/components/lesson/Architecture";
import { Code, CodeWalkthrough } from "@/components/lesson/CodeExample";
import { Mistakes } from "@/components/lesson/Mistakes";
import { KnowledgeCheck } from "@/components/lesson/KnowledgeCheck";
import { Integration } from "@/components/lesson/Integration";
import { PracticeTask } from "@/components/lesson/PracticeTask";
import { ConceptCallout } from "@/components/lesson/ConceptCallout";

/**
 * Components available inside every lesson MDX file, in the order of the
 * 12-step lesson structure. See docs/CURRICULUM.md → "Authoring a lesson".
 */
const components: MDXComponents = {
  What,
  Why,
  Analogy,
  Technical,
  Visual,
  Architecture,
  CodeSection,
  CodeWalkthrough,
  Code,
  Practice,
  PracticeTask,
  Mistakes,
  KnowledgeCheck,
  Integration,
  Callout: ConceptCallout,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
