import type { Lesson, ProjectFileChange } from "@/types/lesson";
import type { PhaseId } from "@/types/phase";
import type { ArchitectureNodeId } from "@/types/project";
import type { VisualKey } from "@/types/visual";

type LessonRow = [
  slug: string,
  title: string,
  description: string,
  duration: number,
  visual: VisualKey,
  node: ArchitectureNodeId,
  file: [path: string, action: ProjectFileChange["action"], summary: string],
];

function phase(phaseId: PhaseId, rows: LessonRow[]): Lesson[] {
  return rows.map(([slug, title, description, duration, visual, node, [path, action, summary]], i) => ({
    slug, phaseId, order: i + 1, title, description, duration, visual, node,
    projectFile: { path, action, summary },
  }));
}

/**
 * The complete, ordered curriculum. Order inside each phase is the teaching order:
 * every concept is introduced before the project uses it.
 */
export const lessons: Lesson[] = [
  ...phase("phase-01", [
    ["python-fundamentals", "Python Fundamentals", "How Python runs your code, line by line, and why it is the language of AI engineering.", 20, "tracer-variables", "workspace", ["scripts/hello_assistant.py", "create", "First script: prints the assistant's banner and version."]],
    ["variables-data-structures", "Variables and Data Structures", "Store documents and metadata with strings, lists and dictionaries.", 25, "tracer-collections", "workspace", ["app/models.py", "create", "In-memory document records built from dicts and lists."]],
    ["functions-oop", "Functions and OOP Basics", "Package behaviour into functions and model documents as classes.", 30, "tracer-functions", "api-server", ["app/documents.py", "create", "A Document class and a DocumentLibrary with add/find methods."]],
    ["http-rest-apis", "HTTP and REST APIs", "How clients and servers talk, and your first FastAPI endpoint.", 30, "request-http", "api-server", ["app/main.py", "create", "FastAPI app with GET /health and GET /documents."]],
    ["json-data", "JSON", "The data format of every AI API, validated with Pydantic.", 20, "request-json", "api-server", ["app/schemas.py", "create", "Pydantic request/response schemas for documents and questions."]],
    ["async-programming", "Async Programming", "Serve many slow AI requests at once without blocking.", 30, "async-timeline", "api-server", ["app/main.py", "update", "Endpoints become async so slow I/O never blocks the server."]],
    ["environment-variables", "Environment Variables", "Keep secrets and settings out of your source code.", 15, "workspace-env", "workspace", ["app/config.py", "create", "Typed Settings object loaded from environment variables and .env."]],
    ["virtual-environments", "Virtual Environments", "Isolate and pin your project's dependencies.", 15, "workspace-venv", "workspace", ["requirements.txt", "create", "Pinned dependencies for a reproducible environment."]],
    ["git-github", "Git and GitHub", "Version control, commits, branches and publishing your repository.", 25, "workspace-git", "workspace", [".gitignore", "create", "Ignores .env, virtualenvs and caches before the first commit."]],
    ["external-apis", "Working with External APIs", "Call third-party APIs safely with timeouts, retries and error handling.", 30, "request-external", "api-server", ["app/http_client.py", "create", "A shared async HTTP client with timeouts and error handling."]],
  ]),
  ...phase("phase-02", [
    ["what-is-ai", "What is Artificial Intelligence?", "A practical definition of AI and where AI engineering fits.", 15, "ai-map-field", "llm-client", ["docs/decisions.md", "create", "Decision log: what kind of AI the assistant uses and why."]],
    ["ml-vs-deep-learning", "Machine Learning vs Deep Learning", "How systems learn from data, and why neural networks changed everything.", 20, "ai-map-learning", "llm-client", ["docs/decisions.md", "update", "Records why we use pretrained models instead of training our own."]],
    ["what-are-llms", "What are LLMs?", "Large language models as next-token predictors, demystified.", 25, "next-token", "llm-client", ["docs/decisions.md", "update", "Documents the LLM's role and its known limitations."]],
    ["tokens-tokenization", "Tokens and Tokenization", "How text is split into the units models actually read and bill.", 20, "tokens-split", "llm-client", ["app/tokens.py", "create", "Token estimation helper used for budgeting requests."]],
    ["context-windows", "Context Windows", "The model's working memory, and how to stay inside it.", 20, "context-window", "llm-client", ["app/tokens.py", "update", "trim_history() keeps conversations inside a token budget."]],
    ["model-inference", "Model Inference", "What happens between sending a prompt and receiving an answer.", 20, "next-token", "llm-client", ["app/llm.py", "create", "The LLMClient wrapper: one place for every model call."]],
    ["temperature-sampling", "Temperature and Sampling", "How models choose between likely next tokens, and what you control today.", 20, "sampling", "llm-client", ["app/config.py", "update", "Model settings: model id, effort and max output tokens."]],
    ["open-vs-closed-models", "Open-source vs Closed-source Models", "Trade-offs between hosted APIs and self-hosted open-weight models.", 20, "model-spectrum", "llm-client", ["app/llm.py", "update", "A provider-agnostic interface so models can be swapped."]],
    ["llm-apis", "LLM APIs", "Make your first real model call and handle its response safely.", 30, "request-llm", "llm-client", ["app/main.py", "update", "POST /ask sends the question to the LLM and returns the answer."]],
    ["streaming-responses", "Streaming Responses", "Show answers token by token for a fast, responsive experience.", 25, "streaming", "streaming", ["app/main.py", "update", "POST /ask/stream streams tokens with Server-Sent Events."]],
  ]),
  ...phase("phase-03", [
    ["system-prompts", "System Prompts", "Give the assistant a stable role, rules and boundaries.", 20, "prompt-system", "prompt-engine", ["app/prompts.py", "create", "Versioned SYSTEM_PROMPT for the knowledge assistant."]],
    ["user-prompts", "User Prompts", "Turn raw user input into a clear, well-formed request.", 15, "prompt-user", "prompt-engine", ["app/prompts.py", "update", "build_user_message() normalises and wraps user questions."]],
    ["prompt-structure", "Prompt Structure", "Order, sections and delimiters that make prompts reliable.", 20, "prompt-structure", "prompt-engine", ["app/prompts.py", "update", "A prompt template with tagged sections for instructions and data."]],
    ["few-shot-prompting", "Few-shot Prompting", "Teach the format you want by showing examples.", 20, "prompt-few-shot", "prompt-engine", ["app/prompts.py", "update", "Few-shot example pairs that demonstrate the answer format."]],
    ["structured-outputs", "Structured Outputs", "Make the model return data your code can rely on.", 25, "structured-schema", "structured-output", ["app/schemas.py", "update", "AssistantAnswer schema: answer, confidence, follow_ups."]],
    ["json-responses", "JSON Responses", "Parse, validate and recover from malformed model output.", 25, "structured-repair", "structured-output", ["app/llm.py", "update", "ask_structured() returns a validated AssistantAnswer."]],
    ["function-calling", "Function Calling", "Let the model ask your code to run a function.", 25, "toolcall-function", "structured-output", ["app/tool_schemas.py", "create", "JSON Schema definitions for the assistant's first functions."]],
    ["tool-calling", "Tool Calling", "The full request → tool_use → tool_result round trip.", 30, "toolcall-tool", "structured-output", ["app/tool_schemas.py", "update", "Strict tool definitions plus a dispatcher for tool_use blocks."]],
    ["prompt-injection-awareness", "Prompt Injection Awareness", "Why text inside data can try to hijack your assistant.", 20, "injection-attack", "prompt-engine", ["app/prompts.py", "update", "Untrusted content is wrapped and labelled as data, never instructions."]],
  ]),
  ...phase("phase-04", [
    ["what-are-embeddings", "What are Embeddings?", "Turning meaning into coordinates a computer can compare.", 20, "embedding-text", "embedder", ["app/embeddings.py", "create", "embed_texts() turns strings into vectors with a local model."]],
    ["text-representation", "Text Representation", "From keyword counts to dense semantic vectors.", 20, "embedding-representation", "embedder", ["app/embeddings.py", "update", "Normalised embeddings ready for cosine similarity."]],
    ["semantic-similarity", "Semantic Similarity", "Measure how close two meanings are.", 20, "vector-similarity", "embedder", ["app/similarity.py", "create", "cosine_similarity() and top_k() over a list of vectors."]],
    ["chunking-strategies", "Chunking Strategies", "Split documents into retrievable pieces of the right size.", 25, "chunking-size", "chunker", ["app/chunking.py", "create", "chunk_text() splits on paragraphs and sentences within a size limit."]],
    ["overlapping-chunks", "Overlapping Chunks", "Keep context that would otherwise be cut at chunk borders.", 15, "chunking-overlap", "chunker", ["app/chunking.py", "update", "Configurable overlap between neighbouring chunks."]],
    ["embedding-models", "Embedding Models", "Choosing a model: dimensions, quality, speed and cost.", 20, "embedding-models", "embedder", ["app/config.py", "update", "EMBEDDING_MODEL setting with a sensible open-source default."]],
    ["vector-databases", "Vector Databases", "Store vectors with their text and metadata, and query them.", 25, "vector-store", "vector-store", ["app/vector_store.py", "create", "VectorStore wrapper around a persistent Chroma collection."]],
    ["similarity-metrics", "Similarity Metrics", "Cosine, dot product and Euclidean distance compared.", 20, "vector-metrics", "vector-store", ["app/vector_store.py", "update", "Collection configured for cosine distance, scores converted to similarity."]],
    ["metadata-filtering", "Metadata Filtering", "Narrow searches by source, date or type before ranking.", 20, "vector-filter", "vector-store", ["app/vector_store.py", "update", "search() accepts metadata filters such as document_id."]],
    ["vector-indexing", "Vector Indexing", "How approximate nearest-neighbour indexes make search fast.", 20, "vector-index", "vector-store", ["app/vector_store.py", "update", "HNSW index settings documented and tuned for the collection."]],
  ]),
  ...phase("phase-05", [
    ["what-is-rag", "What is RAG?", "Retrieval Augmented Generation: answering from your own documents.", 20, "rag-full", "answer-engine", ["docs/architecture.md", "create", "Architecture note describing the RAG request flow."]],
    ["document-ingestion", "Document Ingestion", "Accept uploads and run them through a repeatable pipeline.", 25, "rag-ingest", "ingestion", ["app/ingest.py", "create", "POST /documents upload endpoint and ingest_document() pipeline."]],
    ["document-parsing", "Document Parsing", "Extract text from PDFs and plain-text files, page by page.", 25, "rag-parse", "ingestion", ["app/parsers.py", "create", "parse_pdf() and parse_text() returning pages with numbers."]],
    ["text-cleaning", "Text Cleaning", "Remove noise that hurts retrieval: whitespace, headers, hyphenation.", 20, "rag-clean", "ingestion", ["app/cleaning.py", "create", "clean_text() normalises whitespace, hyphenation and repeated headers."]],
    ["chunking-pipeline", "Chunking Pipeline", "Turn parsed pages into chunks that remember where they came from.", 20, "rag-chunk", "ingestion", ["app/ingest.py", "update", "Chunks carry document id, page and position metadata."]],
    ["embedding-pipeline", "Embedding Pipeline", "Embed chunks in batches and store them idempotently.", 20, "rag-embed", "ingestion", ["app/ingest.py", "update", "Batched embedding and upsert with deterministic chunk ids."]],
    ["retrieval", "Retrieval", "Find the chunks most likely to contain the answer.", 25, "rag-retrieve", "retriever", ["app/retrieval.py", "create", "retrieve() embeds the question and returns scored chunks."]],
    ["context-construction", "Context Construction", "Assemble retrieved chunks into a prompt the model can cite.", 20, "rag-context", "retriever", ["app/context.py", "create", "build_context() numbers sources and respects a token budget."]],
    ["reranking", "Reranking", "Reorder candidates with a more precise model.", 20, "rerank", "retriever", ["app/rerank.py", "create", "Cross-encoder reranker that keeps the best N chunks."]],
    ["grounded-generation", "Grounded Generation", "Answer only from the provided context, or say you don't know.", 25, "rag-generate", "answer-engine", ["app/rag.py", "create", "answer_question() runs retrieve → rerank → context → generate."]],
    ["citations", "Citations", "Link every claim back to the chunk that supports it.", 20, "rag-cite", "answer-engine", ["app/rag.py", "update", "Answers include citation objects resolved to file and page."]],
    ["rag-evaluation-basics", "RAG Evaluation Basics", "Measure retrieval hit rate and answer faithfulness.", 25, "eval-rag", "answer-engine", ["evals/rag_eval.py", "create", "Computes retrieval hit rate over a small question set."]],
  ]),
  ...phase("phase-06", [
    ["agents-vs-apps", "AI Agents vs Traditional Applications", "When the model should decide the next step, and when it shouldn't.", 20, "agent-compare", "agent-loop", ["docs/decisions.md", "update", "Records which features use a workflow and which use an agent."]],
    ["agent-loops", "Agent Loops", "The think → act → observe cycle, with hard limits.", 25, "agent-loop", "agent-loop", ["app/agent.py", "create", "run_agent(): a bounded tool-use loop."]],
    ["agent-tools", "Tools", "Design small, safe, well-described tools.", 25, "toolcall-registry", "tool-registry", ["app/tools.py", "create", "Tool registry with search_documents and summarize_document."]],
    ["agent-function-calling", "Function Calling in Agents", "Execute tool calls, return results, and handle parallel calls.", 25, "toolcall-agent", "tool-registry", ["app/agent.py", "update", "Executes every tool_use block and returns all results together."]],
    ["agent-memory", "Agent Memory", "Short-term conversation state and long-term notes.", 25, "agent-memory", "agent-loop", ["app/memory.py", "create", "ConversationMemory with a token-bounded history and saved notes."]],
    ["planning-execution", "Planning and Execution", "Separate deciding what to do from doing it.", 25, "agent-plan", "agent-loop", ["app/planner.py", "create", "make_plan() returns a validated list of steps before execution."]],
    ["workflow-orchestration", "Workflow Orchestration", "Code-controlled pipelines for predictable multi-step jobs.", 25, "agent-workflow", "agent-loop", ["app/workflows.py", "create", "compare_documents workflow built from explicit steps."]],
    ["multi-step-tasks", "Multi-step Tasks", "Carry state across steps and know when the task is done.", 25, "agent-multistep", "agent-loop", ["app/agent.py", "update", "Step budget, progress tracking and a final summary."]],
    ["agent-error-handling", "Error Handling", "Tools fail. Make failures visible, recoverable and bounded.", 20, "agent-errors", "tool-registry", ["app/tools.py", "update", "Tool errors returned as is_error results with retry hints."]],
    ["human-approval", "Human Approval", "Pause before risky actions until a person approves.", 25, "agent-approval", "approval-gate", ["app/approval.py", "create", "Approval gate for tools marked requires_approval."]],
  ]),
  ...phase("phase-07", [
    ["hallucinations", "Hallucinations", "Why models state false things confidently, and how to detect it.", 20, "guardrail-hallucination", "guardrails", ["app/grounding_check.py", "create", "Flags answer sentences with no supporting citation."]],
    ["guardrails", "Guardrails", "Layered checks around every model call.", 20, "guardrail-overview", "guardrails", ["app/guardrails.py", "create", "Guardrail pipeline with pass / warn / block decisions."]],
    ["input-output-validation", "Input and Output Validation", "Reject bad input early and never trust raw output.", 20, "guardrail-validation", "guardrails", ["app/guardrails.py", "update", "Length, file-type and PII checks; schema validation on output."]],
    ["prompt-injection-defense", "Prompt Injection Defense", "Defense in depth against instructions hidden in data.", 25, "injection-defense", "guardrails", ["app/guardrails.py", "update", "Injection heuristics, tool allow-lists and least privilege."]],
    ["ai-evaluations", "AI Evaluations", "Turn 'it seems better' into measured results.", 25, "eval-overview", "eval-suite", ["evals/run_evals.py", "create", "Eval runner with exact-match and rubric graders."]],
    ["test-datasets", "Test Datasets", "Build a golden dataset that reflects real usage.", 20, "eval-dataset", "eval-suite", ["evals/dataset.jsonl", "create", "Golden questions with expected sources and key facts."]],
    ["observability", "Observability", "Know what your AI system is doing in production.", 20, "trace-overview", "observability", ["app/telemetry.py", "create", "Request ids, timing and structured events for every request."]],
    ["logging-tracing", "Logging and Tracing", "Structured logs and spans across the whole RAG pipeline.", 25, "trace-spans", "observability", ["app/telemetry.py", "update", "span() context manager recording latency and token usage."]],
    ["rate-limiting", "Rate Limiting", "Protect your service and your budget from bursts.", 20, "perf-rate", "performance", ["app/rate_limit.py", "create", "Token-bucket limiter applied per client."]],
    ["caching", "Caching", "Reuse work: response caches, embedding caches, prompt caching.", 20, "perf-cache", "performance", ["app/cache.py", "create", "TTL cache for answers and embeddings, plus prompt caching."]],
    ["cost-optimization", "Cost Optimization", "Measure tokens and spend, then reduce them safely.", 20, "perf-cost", "performance", ["app/costs.py", "create", "Per-request cost estimates from usage data."]],
    ["latency-optimization", "Latency Optimization", "Find where time goes and make the assistant feel fast.", 20, "trace-latency", "performance", ["app/main.py", "update", "Parallel retrieval steps and streaming-first responses."]],
    ["ai-security", "Security", "Threat-model the assistant: secrets, data, tools and users.", 25, "guardrail-security", "guardrails", ["SECURITY.md", "create", "Threat model and security checklist for the assistant."]],
  ]),
  ...phase("phase-08", [
    ["project-architecture", "Project Architecture", "Review the complete system and its boundaries.", 20, "deploy-architecture", "cloud", ["docs/architecture.md", "update", "Final architecture diagram and component responsibilities."]],
    ["docker", "Docker", "Package the assistant into a reproducible container.", 30, "deploy-docker", "container", ["Dockerfile", "create", "Slim, non-root production image for the API."]],
    ["environment-configuration", "Environment Configuration", "One build, many environments: dev, staging, production.", 20, "deploy-config", "container", ["app/config.py", "update", "Environment-aware settings with validation at startup."]],
    ["testing", "Testing", "Unit, integration and LLM-mocked tests for AI code.", 30, "deploy-testing", "ci-pipeline", ["tests/test_api.py", "create", "API tests with a fake LLM client."]],
    ["ci-cd", "CI/CD", "Automatically test, evaluate and build on every push.", 25, "deploy-ci", "ci-pipeline", [".github/workflows/ci.yml", "create", "GitHub Actions: lint, test, evals and Docker build."]],
    ["cloud-deployment", "Cloud Deployment", "Run the container on a managed cloud platform.", 30, "deploy-cloud", "cloud", ["render.yaml", "create", "Infrastructure-as-code for a managed container service."]],
    ["monitoring", "Monitoring", "Health checks, dashboards and alerts for a live AI service.", 20, "trace-monitor", "cloud", ["app/telemetry.py", "update", "GET /metrics with latency, error and cost counters."]],
    ["documentation", "Documentation", "Write the README that makes your project portfolio-ready.", 20, "deploy-docs", "cloud", ["README.md", "create", "Portfolio README: overview, architecture, setup and results."]],
    ["final-project-review", "Final Project Review", "Audit the finished assistant against a production checklist.", 30, "deploy-review", "cloud", ["docs/review-checklist.md", "create", "Signed-off launch checklist for the capstone."]],
  ]),
];
