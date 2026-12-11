# Curriculum

The curriculum has 8 phases and 83 lessons. Each phase ends in a milestone of the capstone, the **AI Knowledge Assistant** (Python 3.12, FastAPI, Claude via the official `anthropic` SDK, sentence-transformers, ChromaDB). Lesson metadata lives in `src/data/lessons.ts`; lesson bodies live in `content/lessons/<phase-folder>/<slug>.mdx`.

## Phases and milestones

| # | Phase | Lessons | Milestone | Capability unlocked |
|---|---|---|---|---|
| 01 | Engineering Foundations | 10 | Backend foundation | `GET /health`; FastAPI service with config and schemas |
| 02 | AI and LLM Fundamentals | 10 | First AI response | `POST /ask` calls Claude and streams the answer (SSE) |
| 03 | Prompt Engineering | 9 | Structured assistant | Versioned system prompt; validated structured answers; strict tools |
| 04 | Embeddings and Vector Databases | 10 | Searchable knowledge | Chunking, embeddings, ChromaDB, `GET /search` |
| 05 | RAG Engineering | 12 | Document Q&A | Upload PDFs/text; grounded answers with `[n]` citations; retrieval evals |
| 06 | AI Agents | 10 | Controlled agent | Bounded agent loop, tool registry, memory, planning, human approval |
| 07 | Production AI Engineering | 13 | Production-ready | Guardrails, eval suite, tracing, rate limits, caching, cost budget |
| 08 | Deployment and Capstone | 9 | Deployed capstone | Docker, tests, CI with eval gate, cloud deploy, monitoring, docs |

For the full lesson order, see `src/data/lessons.ts` or the `/roadmap` page. The per-folder file list is in `PROJECT_FILE_MAP.md`.

## Capstone architecture

There are 20 components (`src/data/projectMilestones.ts`), grouped in six layers:

- **Interface:** API Server, Streaming.
- **Intelligence:** LLM Client, Prompt Engine, Structured Output, Answer Engine.
- **Knowledge:** Ingestion, Chunker, Embedder, Vector Store, Retriever.
- **Agentic:** Agent Loop, Tool Registry, Approval Gate.
- **Reliability:** Guardrails, Eval Suite, Observability, Performance.
- **Platform:** Workspace, CI Pipeline, Container, Cloud Runtime.

Every lesson maps to one component (`node`). A component shows **complete** only when every lesson mapped to it is complete. It shows **in progress** when some of those lessons are complete, and **locked** when none are.

## The 12-section lesson structure

Each lesson uses these MDX components, in this order. `npm run content:check` fails if any section is missing.

| # | Section | MDX |
|---|---|---|
| 1 | What are we learning? | `<What>…</What>` |
| 2 | Why does this exist? | `<Why>…</Why>` |
| 3 | Real-world analogy | `<Analogy title="…">…</Analogy>` |
| 4 | Technical explanation | `<Technical>…</Technical>` |
| 5 | Visual explanation | `<Visual />` (renders the lesson's `visual` key) |
| 6 | Architecture | `<Architecture>…</Architecture>` (highlights the lesson's node) |
| 7 | Code walkthrough | `<CodeSection>` + `<CodeWalkthrough … />` |
| 8 | Practical implementation | `<Practice>` + `<PracticeTask title="…">` |
| 9 | Common mistakes | `<Mistakes items={[{ mistake, fix }]} />` |
| 10 | Knowledge check | `<KnowledgeCheck questions={[{ q, options, answer, explain }]} />` (at least 3 questions; `answer` is a 0-based index) |
| 11 | Project integration | `<Integration>…</Integration>` (shows the file from `lessons.ts`) |
| 12 | Mark complete | Rendered automatically by `LessonLayout` |

Other components you can use: `<Code lang filename code />` for a plain code block, and `<Callout type="note|tip|warning|security">`.

## Adding or changing a lesson

1. Add an entry in `src/data/lessons.ts`, inside the right `phase(...)` block, in teaching order. The entry is `[slug, title, description, durationMinutes, visualKey, nodeId, [filePath, "create" | "update", summary]]`. The order number comes from the entry's position.
2. Create `content/lessons/<phase-folder>/<slug>.mdx` with this frontmatter:
   ```yaml
   ---
   title: "Exactly the title in lessons.ts"
   description: "…"
   phase: "phase-0N"
   order: N
   duration: 25
   objectives:
     - "…"
   milestone: "Exactly the phase milestone title"
   ---
   ```
3. Write the 12 sections.
4. Run `npm run content:check`, then `npm run dev` and open `/learn/<slug>`.
5. If you created, renamed or deleted a file, update `docs/PROJECT_FILE_MAP.md`.

## MDX authoring rules (enforced or learned the hard way)

- **Code always goes in `code={String.raw\`…\`}`.** That keeps backslashes (`\n`, regex) intact. A plain template literal is rejected by the checker.
- **No backticks inside code samples.** They would end the template literal. Use single or double quotes instead.
- **`${` inside code** (for example GitHub Actions `${{ secrets.X }}`) must be written as `${"$"}{{ secrets.X }}`. Otherwise it is evaluated as JavaScript.
- **Prose cannot contain a bare `{` or `<tag`.** MDX parses them as JS or JSX. Wrap them in inline code, like `` `{"key": 1}` `` or `` `<div>` ``.
- **Leave blank lines inside block components** (`<What>` + blank line + Markdown + blank line + `</What>`). Otherwise the Markdown is not parsed.
- **No Markdown tables.** `remark-gfm` is not enabled, so tables render as plain text and the checker rejects them. Use a list. Tables inside code samples are fine.
- **Walkthrough steps** use `{ lines: "a-b", text }` with 1-based, inclusive line ranges. The checker rejects ranges past the end of the code block. Each range should explain every line it covers.
- **Supported code languages:** `python`, `bash`, `json`, `yaml`, `dockerfile`, `toml`, `ini`, `markdown`, `text`, `http` (see `src/lib/shiki.ts`).

## Technical conventions in lesson code

- **Model:** `claude-opus-5-5` (`curriculumConfig.exampleModel`). Current Claude models reject `temperature`, `top_p` and `top_k`, so lessons control depth with `output_config={"effort": …}` instead.
- **Structured output** uses `client.messages.parse(output_format=Model)`. Tools use `"strict": True` with `additionalProperties: False`. The capstone checks `stop_reason` for `refusal` and `max_tokens`.
- **Prompt caching** uses top-level `cache_control={"type": "ephemeral"}` and is verified through `usage.cache_read_input_tokens`.
- **Secrets** come from environment variables (`ANTHROPIC_API_KEY`) through `pydantic-settings`. They are never committed and never sent to a browser.
- **Pinned versions** in lessons: `sentence-transformers==3.3.1` (all-MiniLM-L6-v2, 384 dimensions), `chromadb==0.5.23`, `pypdf==5.1.0`.
