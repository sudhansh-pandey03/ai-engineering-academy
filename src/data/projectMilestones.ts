import type { ArchitectureEdge, ArchitectureNode } from "@/types/project";

/**
 * The AI Knowledge Assistant's final architecture. Each node is built by the
 * lessons whose `node` field points at it (see data/lessons.ts). Phase milestones
 * live on the phases themselves (data/phases.ts → milestone).
 */
export const architectureNodes: ArchitectureNode[] = [
  // Knowledge pipeline (top row)
  { id: "ingestion", label: "Ingestion", description: "Upload, parse and clean PDFs and text files.", phaseId: "phase-05", layer: "knowledge", x: 250, y: 80 },
  { id: "chunker", label: "Chunker", description: "Splits text into overlapping, metadata-rich chunks.", phaseId: "phase-04", layer: "knowledge", x: 410, y: 80 },
  { id: "embedder", label: "Embedder", description: "Turns chunks and questions into vectors.", phaseId: "phase-04", layer: "knowledge", x: 570, y: 80 },
  { id: "vector-store", label: "Vector Store", description: "Persists vectors with metadata for similarity search.", phaseId: "phase-04", layer: "knowledge", x: 730, y: 80 },
  // Request path (second row)
  { id: "api-server", label: "API Server", description: "FastAPI service exposing /ask, /documents and /health.", phaseId: "phase-01", layer: "interface", x: 90, y: 230 },
  { id: "guardrails", label: "Guardrails", description: "Validates input/output and defends against injection.", phaseId: "phase-07", layer: "reliability", x: 250, y: 230 },
  { id: "prompt-engine", label: "Prompt Engine", description: "System prompt, templates and few-shot examples.", phaseId: "phase-03", layer: "intelligence", x: 410, y: 230 },
  { id: "retriever", label: "Retriever", description: "Finds and reranks the most relevant chunks.", phaseId: "phase-05", layer: "knowledge", x: 570, y: 230 },
  { id: "answer-engine", label: "Answer Engine", description: "Grounded generation with citations.", phaseId: "phase-05", layer: "intelligence", x: 730, y: 230 },
  { id: "llm-client", label: "LLM Client", description: "Single wrapper around every model call.", phaseId: "phase-02", layer: "intelligence", x: 900, y: 230 },
  // Output, quality and agents (third row)
  { id: "streaming", label: "Streaming", description: "Server-Sent Events for token-by-token answers.", phaseId: "phase-02", layer: "interface", x: 90, y: 380 },
  { id: "eval-suite", label: "Eval Suite", description: "Golden dataset and automated graders.", phaseId: "phase-07", layer: "reliability", x: 250, y: 380 },
  { id: "structured-output", label: "Structured Output", description: "Validated JSON answers and tool schemas.", phaseId: "phase-03", layer: "intelligence", x: 410, y: 380 },
  { id: "agent-loop", label: "Agent Loop", description: "Bounded think → act → observe cycle with memory.", phaseId: "phase-06", layer: "agentic", x: 570, y: 380 },
  { id: "tool-registry", label: "Tool Registry", description: "Small, described, permissioned tools.", phaseId: "phase-06", layer: "agentic", x: 730, y: 380 },
  { id: "approval-gate", label: "Approval Gate", description: "Human sign-off before risky actions.", phaseId: "phase-06", layer: "agentic", x: 900, y: 380 },
  // Platform (bottom row)
  { id: "workspace", label: "Workspace", description: "Python, venv, Git and configuration.", phaseId: "phase-01", layer: "platform", x: 90, y: 530 },
  { id: "ci-pipeline", label: "CI Pipeline", description: "Tests and evals on every push.", phaseId: "phase-08", layer: "platform", x: 250, y: 530 },
  { id: "container", label: "Container", description: "Docker image with environment-aware config.", phaseId: "phase-08", layer: "platform", x: 410, y: 530 },
  { id: "cloud", label: "Cloud Runtime", description: "Deployed, monitored, documented service.", phaseId: "phase-08", layer: "platform", x: 570, y: 530 },
  { id: "observability", label: "Observability", description: "Structured logs, traces and metrics.", phaseId: "phase-07", layer: "reliability", x: 730, y: 530 },
  { id: "performance", label: "Performance", description: "Rate limits, caching and cost control.", phaseId: "phase-07", layer: "reliability", x: 900, y: 530 },
];

export const architectureEdges: ArchitectureEdge[] = [
  { from: "api-server", to: "ingestion" },
  { from: "ingestion", to: "chunker" },
  { from: "chunker", to: "embedder" },
  { from: "embedder", to: "vector-store" },
  { from: "api-server", to: "guardrails" },
  { from: "guardrails", to: "prompt-engine" },
  { from: "prompt-engine", to: "retriever" },
  { from: "embedder", to: "retriever" },
  { from: "vector-store", to: "retriever" },
  { from: "retriever", to: "answer-engine" },
  { from: "answer-engine", to: "llm-client" },
  { from: "api-server", to: "streaming" },
  { from: "prompt-engine", to: "structured-output" },
  { from: "eval-suite", to: "answer-engine" },
  { from: "answer-engine", to: "agent-loop" },
  { from: "agent-loop", to: "tool-registry" },
  { from: "tool-registry", to: "approval-gate" },
  { from: "approval-gate", to: "llm-client" },
  { from: "workspace", to: "api-server" },
  { from: "workspace", to: "ci-pipeline" },
  { from: "ci-pipeline", to: "container" },
  { from: "container", to: "cloud" },
  { from: "cloud", to: "observability" },
  { from: "observability", to: "performance" },
];
