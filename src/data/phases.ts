import type { Phase, PhaseId } from "@/types/phase";

export const phases: Phase[] = [
  {
    id: "phase-01", number: 1, title: "Engineering Foundations", shortTitle: "Foundations",
    tagline: "Python, HTTP, APIs and the tools every AI engineer uses daily.",
    description: "Learn the programming and web fundamentals that every AI system is built on, and set up the repository for your AI Knowledge Assistant.",
    contentDir: "01-foundations", accent: "violet",
    milestone: { title: "Backend foundation", outcome: "A version-controlled FastAPI service with configuration, typed schemas and a health endpoint.", capability: "GET /health → {\"status\": \"ok\"}" },
  },
  {
    id: "phase-02", number: 2, title: "AI and LLM Fundamentals", shortTitle: "LLM Fundamentals",
    tagline: "What LLMs are, how they read tokens and how to call them.",
    description: "Build a correct mental model of large language models (tokens, context windows, inference, sampling) and connect a real LLM to your backend.",
    contentDir: "02-llm-fundamentals", accent: "indigo",
    milestone: { title: "First AI response", outcome: "The backend calls an LLM and streams the generated answer back to the client.", capability: "POST /ask streams the model's answer" },
  },
  {
    id: "phase-03", number: 3, title: "Prompt Engineering", shortTitle: "Prompting",
    tagline: "Design prompts, structured outputs and tool definitions.",
    description: "Turn raw model calls into a dependable assistant: system prompts, few-shot examples, validated JSON output, tool schemas and injection awareness.",
    contentDir: "03-prompt-engineering", accent: "blue",
    milestone: { title: "Structured assistant", outcome: "The assistant follows a versioned system prompt and returns validated, structured answers.", capability: "Answers arrive as validated JSON" },
  },
  {
    id: "phase-04", number: 4, title: "Embeddings and Vector Databases", shortTitle: "Embeddings",
    tagline: "Represent meaning as numbers and search by similarity.",
    description: "Understand embeddings, chunking and similarity search, then build the pipeline that turns text into searchable vectors.",
    contentDir: "04-embeddings-vectors", accent: "cyan",
    milestone: { title: "Searchable knowledge", outcome: "Text is chunked, embedded and stored in a vector database that answers semantic queries.", capability: "Semantic search over your notes" },
  },
  {
    id: "phase-05", number: 5, title: "RAG Engineering", shortTitle: "RAG",
    tagline: "Ground answers in your documents, with citations.",
    description: "Build the full Retrieval Augmented Generation pipeline: ingestion, parsing, cleaning, retrieval, reranking, grounded generation and citations.",
    contentDir: "05-rag-engineering", accent: "teal",
    milestone: { title: "Document Q&A", outcome: "Upload PDFs or text and receive grounded answers that cite their sources.", capability: "Answers cite [1] [2] source chunks" },
  },
  {
    id: "phase-06", number: 6, title: "AI Agents", shortTitle: "Agents",
    tagline: "Give the assistant tools, memory and a controlled loop.",
    description: "Move from single calls to agents: loops, tool registries, memory, planning, error handling and human approval for risky actions.",
    contentDir: "06-ai-agents", accent: "emerald",
    milestone: { title: "Controlled agent", outcome: "The assistant can plan multi-step tasks and call approved tools inside a bounded loop.", capability: "Agent runs tools with approval" },
  },
  {
    id: "phase-07", number: 7, title: "Production AI Engineering", shortTitle: "Production",
    tagline: "Make it reliable, safe, observable and affordable.",
    description: "Add guardrails, evaluations, tracing, rate limiting, caching and cost controls so the assistant can be trusted by real users.",
    contentDir: "07-production-ai", accent: "amber",
    milestone: { title: "Production-ready", outcome: "Guardrails, an evaluation suite, tracing and cost controls protect every request.", capability: "Every answer is evaluated & traced" },
  },
  {
    id: "phase-08", number: 8, title: "Deployment and Capstone", shortTitle: "Deployment",
    tagline: "Containerise, test, ship and document your product.",
    description: "Package the assistant with Docker, automate testing with CI/CD, deploy it to the cloud, monitor it and publish portfolio-ready documentation.",
    contentDir: "08-deployment", accent: "rose",
    milestone: { title: "Deployed capstone", outcome: "The AI Knowledge Assistant is live, monitored and documented: a portfolio-ready product.", capability: "Live at https://your-app.example" },
  },
];

const phaseById = new Map(phases.map((p) => [p.id, p]));

export function getPhase(id: PhaseId): Phase {
  const phase = phaseById.get(id);
  if (!phase) throw new Error(`Unknown phase: ${id}`);
  return phase;
}
