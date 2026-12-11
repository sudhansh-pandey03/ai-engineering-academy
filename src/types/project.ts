import type { PhaseId } from "./phase";

export type ArchitectureNodeId =
  | "workspace"
  | "api-server"
  | "llm-client"
  | "streaming"
  | "prompt-engine"
  | "structured-output"
  | "chunker"
  | "embedder"
  | "vector-store"
  | "ingestion"
  | "retriever"
  | "answer-engine"
  | "agent-loop"
  | "tool-registry"
  | "approval-gate"
  | "guardrails"
  | "eval-suite"
  | "observability"
  | "performance"
  | "container"
  | "ci-pipeline"
  | "cloud";

export type ArchitectureLayer = "interface" | "intelligence" | "knowledge" | "agentic" | "reliability" | "platform";

export interface ArchitectureNode {
  id: ArchitectureNodeId;
  label: string;
  description: string;
  phaseId: PhaseId;
  layer: ArchitectureLayer;
  /** Position on the 1000×620 architecture canvas. */
  x: number;
  y: number;
}

export interface ArchitectureEdge {
  from: ArchitectureNodeId;
  to: ArchitectureNodeId;
}

/** Derived (never stored) state of a node or milestone. */
export type BuildState = "locked" | "in-progress" | "complete";
