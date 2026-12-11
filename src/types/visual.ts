/**
 * Every concept visualizer a lesson can request. The registry in
 * components/visualizations/registry.tsx maps each key to a configured component.
 */
export const visualKeys = [
  "tracer-variables", "tracer-collections", "tracer-functions", "async-timeline",
  "request-http", "request-json", "request-external", "request-llm",
  "workspace-env", "workspace-venv", "workspace-git",
  "ai-map-field", "ai-map-learning", "model-spectrum",
  "tokens-split", "context-window", "next-token", "sampling", "streaming",
  "prompt-system", "prompt-user", "prompt-structure", "prompt-few-shot",
  "structured-schema", "structured-repair",
  "toolcall-function", "toolcall-tool", "toolcall-registry", "toolcall-agent",
  "injection-attack", "injection-defense",
  "embedding-text", "embedding-representation", "embedding-models",
  "vector-similarity", "vector-store", "vector-metrics", "vector-filter", "vector-index",
  "chunking-size", "chunking-overlap",
  "rag-full", "rag-ingest", "rag-parse", "rag-clean", "rag-chunk", "rag-embed",
  "rag-retrieve", "rag-context", "rag-generate", "rag-cite", "rerank",
  "eval-rag", "eval-overview", "eval-dataset",
  "agent-compare", "agent-loop", "agent-memory", "agent-plan", "agent-workflow",
  "agent-multistep", "agent-errors", "agent-approval",
  "guardrail-hallucination", "guardrail-overview", "guardrail-validation", "guardrail-security",
  "trace-overview", "trace-spans", "trace-latency", "trace-monitor",
  "perf-rate", "perf-cache", "perf-cost",
  "deploy-architecture", "deploy-docker", "deploy-config", "deploy-testing", "deploy-ci",
  "deploy-cloud", "deploy-docs", "deploy-review",
] as const;

export type VisualKey = (typeof visualKeys)[number];
