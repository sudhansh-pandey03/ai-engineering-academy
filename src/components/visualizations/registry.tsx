"use client";

import type { ReactNode } from "react";
import type { VisualKey } from "@/types/visual";
import * as flows from "@/data/visual-flows";
import type { FlowPreset } from "@/data/visual-flows";
import { FlowStepper } from "./FlowStepper";
import { ProgramTracer } from "./ProgramTracer";
import { AsyncTimeline } from "./AsyncTimeline";
import { AiFieldMap } from "./AiFieldMap";
import { ModelSpectrum } from "./ModelSpectrum";
import { TokenFlow } from "./TokenFlow";
import { ContextWindowMeter } from "./ContextWindowMeter";
import { NextTokenLoop } from "./NextTokenLoop";
import { SamplingViz } from "./SamplingViz";
import { StreamingViz } from "./StreamingViz";
import { PromptStack } from "./PromptStack";
import { StructuredOutputViz } from "./StructuredOutputViz";
import { EmbeddingViz } from "./EmbeddingViz";
import { VectorSpace } from "./VectorSpace";
import { ChunkingViz } from "./ChunkingViz";
import { RerankViz } from "./RerankViz";
import { EvalScoreboard } from "./EvalScoreboard";
import { TraceWaterfall } from "./TraceWaterfall";
import { CacheCostViz } from "./CacheCostViz";

export interface VisualEntry {
  title: string;
  description: string;
  render: () => ReactNode;
}

const flow = (preset: FlowPreset): VisualEntry => ({
  title: preset.title,
  description: preset.description,
  render: () => <FlowStepper preset={preset} />,
});

const v = (title: string, description: string, render: () => ReactNode): VisualEntry => ({ title, description, render });

/**
 * Maps every VisualKey (types/visual.ts) to a configured visualizer.
 * The Record type guarantees every key has an entry at compile time.
 */
export const visualRegistry: Record<VisualKey, VisualEntry> = {
  "tracer-variables": v("Watch Python execute", "Step through a program line by line and watch variables change.", () => <ProgramTracer program="variables" />),
  "tracer-collections": v("Lists and dictionaries in action", "Build a list of document records and derive new data from it.", () => <ProgramTracer program="collections" />),
  "tracer-functions": v("Objects, methods and return values", "Follow a class from definition to method call.", () => <ProgramTracer program="functions" />),
  "async-timeline": v("Blocking vs async I/O", "Three slow requests handled one after another, or concurrently.", () => <AsyncTimeline />),
  "request-http": flow(flows.requestHttp),
  "request-json": flow(flows.requestJson),
  "request-external": flow(flows.requestExternal),
  "request-llm": flow(flows.requestLlm),
  "workspace-env": flow(flows.workspaceEnv),
  "workspace-venv": flow(flows.workspaceVenv),
  "workspace-git": flow(flows.workspaceGit),
  "ai-map-field": v("The map of AI", "Artificial intelligence, machine learning, deep learning and LLMs as nested fields.", () => <AiFieldMap preset="field" />),
  "ai-map-learning": v("Rules vs learning", "Where the rules come from in traditional programming, ML and deep learning.", () => <AiFieldMap preset="learning" />),
  "model-spectrum": v("Hosted vs open-weight models", "Practical trade-offs between calling an API and running weights yourself.", () => <ModelSpectrum />),
  "tokens-split": v("Live tokenizer", "Type text and watch it split into tokens.", () => <TokenFlow />),
  "context-window": v("Filling the context window", "System prompt, history, documents and the answer all share one budget.", () => <ContextWindowMeter />),
  "next-token": v("Next-token prediction", "How an LLM generates text one token at a time.", () => <NextTokenLoop />),
  sampling: v("Temperature and sampling", "Reshape the next-token distribution and sample from it.", () => <SamplingViz />),
  streaming: v("Streaming vs waiting", "Same generation time, very different user experience.", () => <StreamingViz />),
  "prompt-system": v("System prompt layers", "What the system prompt contributes to every request.", () => <PromptStack preset="system" />),
  "prompt-user": v("Building the user message", "From messy input to a clear, delimited request.", () => <PromptStack preset="user" />),
  "prompt-structure": v("Anatomy of a structured prompt", "Role, rules, format, data and question in clear sections.", () => <PromptStack preset="structure" />),
  "prompt-few-shot": v("Few-shot examples", "Teach the format by example.", () => <PromptStack preset="few-shot" />),
  "structured-schema": v("From prose to typed data", "Schemas turn model output into objects your code can trust.", () => <StructuredOutputViz preset="schema" />),
  "structured-repair": v("Parse, validate, retry", "What to do when model output doesn't match the contract.", () => <StructuredOutputViz preset="repair" />),
  "toolcall-function": flow(flows.toolcallFunction),
  "toolcall-tool": flow(flows.toolcallTool),
  "toolcall-registry": flow(flows.toolcallRegistry),
  "toolcall-agent": flow(flows.toolcallAgent),
  "injection-attack": flow(flows.injectionAttack),
  "injection-defense": flow(flows.injectionDefense),
  "embedding-text": v("Text to vectors", "Compare the embeddings of different sentences.", () => <EmbeddingViz preset="text" />),
  "embedding-representation": v("Keywords vs meaning", "Bag-of-words counts compared with dense embeddings.", () => <EmbeddingViz preset="representation" />),
  "embedding-models": v("Choosing an embedding model", "Dimensions, hosting and the storage they imply.", () => <EmbeddingViz preset="models" />),
  "vector-similarity": v("Semantic search in vector space", "Place a query and find its nearest neighbours.", () => <VectorSpace preset="similarity" />),
  "vector-store": v("What a vector database returns", "Vectors stored with their text and metadata.", () => <VectorSpace preset="store" />),
  "vector-metrics": v("Comparing similarity metrics", "Cosine, dot product and Euclidean distance on the same data.", () => <VectorSpace preset="metrics" />),
  "vector-filter": v("Metadata filtering", "Narrow the candidates before ranking.", () => <VectorSpace preset="filter" />),
  "vector-index": v("Approximate nearest-neighbour index", "Search a few clusters instead of every vector.", () => <VectorSpace preset="index" />),
  "chunking-size": v("Chunk size and strategy", "How splitting decisions decide what retrieval can find.", () => <ChunkingViz preset="size" />),
  "chunking-overlap": v("Overlapping chunks", "Protect facts that sit on chunk borders.", () => <ChunkingViz preset="overlap" />),
  "rag-full": flow(flows.ragFull),
  "rag-ingest": flow(flows.ragIngest),
  "rag-parse": flow(flows.ragParse),
  "rag-clean": flow(flows.ragClean),
  "rag-chunk": flow(flows.ragChunk),
  "rag-embed": flow(flows.ragEmbed),
  "rag-retrieve": flow(flows.ragRetrieve),
  "rag-context": flow(flows.ragContext),
  "rag-generate": flow(flows.ragGenerate),
  "rag-cite": flow(flows.ragCite),
  rerank: v("Reranking candidates", "A precise second pass over the vector-search results.", () => <RerankViz />),
  "eval-rag": v("Evaluating RAG", "Retrieval hit rate and faithfulness across two versions.", () => <EvalScoreboard preset="rag" />),
  "eval-overview": v("Running an evaluation", "The same questions, scored automatically, for every version.", () => <EvalScoreboard preset="overview" />),
  "eval-dataset": v("Building a golden dataset", "The case types that make an evaluation meaningful.", () => <EvalScoreboard preset="dataset" />),
  "agent-compare": flow(flows.agentCompare),
  "agent-loop": flow(flows.agentLoop),
  "agent-memory": flow(flows.agentMemory),
  "agent-plan": flow(flows.agentPlan),
  "agent-workflow": flow(flows.agentWorkflow),
  "agent-multistep": flow(flows.agentMultistep),
  "agent-errors": flow(flows.agentErrors),
  "agent-approval": flow(flows.agentApproval),
  "guardrail-hallucination": flow(flows.guardrailHallucination),
  "guardrail-overview": flow(flows.guardrailOverview),
  "guardrail-validation": flow(flows.guardrailValidation),
  "guardrail-security": flow(flows.guardrailSecurity),
  "trace-overview": v("A request trace", "Every step of one request, linked by a request id.", () => <TraceWaterfall preset="overview" />),
  "trace-spans": v("Spans and attributes", "Inspect the timing and metadata of each step.", () => <TraceWaterfall preset="spans" />),
  "trace-latency": v("Optimising latency", "Find the slow step, fix it, measure again.", () => <TraceWaterfall preset="latency" />),
  "trace-monitor": v("Production monitoring", "Dashboards and alerts for a live AI service.", () => <TraceWaterfall preset="monitor" />),
  "perf-rate": v("Token-bucket rate limiting", "Allow steady traffic, reject abusive bursts.", () => <CacheCostViz preset="rate" />),
  "perf-cache": v("Response caching", "Answer repeated questions instantly and for free.", () => <CacheCostViz preset="cache" />),
  "perf-cost": v("Cost estimator", "Where the money goes in a RAG request.", () => <CacheCostViz preset="cost" />),
  "deploy-architecture": flow(flows.deployArchitecture),
  "deploy-docker": flow(flows.deployDocker),
  "deploy-config": flow(flows.deployConfig),
  "deploy-testing": flow(flows.deployTesting),
  "deploy-ci": flow(flows.deployCi),
  "deploy-cloud": flow(flows.deployCloud),
  "deploy-docs": flow(flows.deployDocs),
  "deploy-review": flow(flows.deployReview),
};
