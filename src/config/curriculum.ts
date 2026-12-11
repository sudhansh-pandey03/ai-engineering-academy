/** Curriculum-wide constants (not content). */
export const curriculumConfig = {
  /** Fraction of knowledge-check questions that must be correct to pass. */
  quizPassThreshold: 0.6,
  /** Default model id used in lesson code samples. */
  exampleModel: "claude-opus-5-5",
  /** Python version the capstone targets. */
  pythonVersion: "3.12",
} as const;

/** The 12-step lesson structure, in order. Section ids are used as anchors. */
export const lessonSections = [
  { id: "what", label: "What are we learning?" },
  { id: "why", label: "Why does this exist?" },
  { id: "analogy", label: "Real-world analogy" },
  { id: "technical", label: "Technical explanation" },
  { id: "visual", label: "Visual explanation" },
  { id: "architecture", label: "Architecture" },
  { id: "code", label: "Code walkthrough" },
  { id: "practice", label: "Practical implementation" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "check", label: "Knowledge check" },
  { id: "integration", label: "Project integration" },
  { id: "complete", label: "Mark complete" },
] as const;

export type LessonSectionId = (typeof lessonSections)[number]["id"];
