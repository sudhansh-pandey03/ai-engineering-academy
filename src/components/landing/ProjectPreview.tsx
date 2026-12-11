"use client";

import { AnimatePresence, motion } from "motion/react";
import { FileText, Send, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface Demo {
  question: string;
  steps: string[];
  answer: string;
  sources: { n: number; file: string; page: number }[];
}

const demos: Demo[] = [
  {
    question: "How many vacation days do new hires get?",
    steps: ["Guardrails: input OK", "Embedding question", "Searching 1,284 chunks", "Reranking top 20 → 4", "Generating grounded answer"],
    answer: "New hires receive 20 days of paid vacation per year, accruing monthly from their first day [1]. Up to 5 unused days roll over to the next year [2].",
    sources: [{ n: 1, file: "employee-handbook.pdf", page: 2 }, { n: 2, file: "employee-handbook.pdf", page: 3 }],
  },
  {
    question: "Can I expense a taxi to the airport?",
    steps: ["Guardrails: input OK", "Embedding question", "Searching 1,284 chunks", "Reranking top 20 → 4", "Generating grounded answer"],
    answer: "Yes. Taxi rides for business travel are reimbursed with a receipt [1], and expenses must be submitted within 30 days [2].",
    sources: [{ n: 1, file: "finance-policy.pdf", page: 4 }, { n: 2, file: "finance-policy.pdf", page: 1 }],
  },
  {
    question: "What is the CEO's home address?",
    steps: ["Guardrails: input OK", "Embedding question", "Searching 1,284 chunks", "No relevant sources found"],
    answer: "I couldn't find that in the uploaded documents, and personal information like home addresses isn't something I can provide.",
    sources: [],
  },
];

/** A simulated run of the finished AI Knowledge Assistant (clearly labelled as a preview). */
export function ProjectPreview() {
  const [demoIndex, setDemoIndex] = useState(0);
  const [phase, setPhase] = useState(0); // 0..steps.length = pipeline, steps.length+1 = answer
  const demo = demos[demoIndex]!;

  useEffect(() => {
    if (phase > demo.steps.length) return;
    const id = window.setTimeout(() => setPhase((p) => p + 1), phase === 0 ? 500 : 550);
    return () => window.clearTimeout(id);
  }, [phase, demo.steps.length]);

  const choose = (i: number) => {
    setDemoIndex(i);
    setPhase(0);
  };

  return (
    <section className="py-20" aria-labelledby="preview-title">
      <PageContainer className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <SectionHeading
            eyebrow="The capstone"
            title={<span id="preview-title">This is what you&apos;ll build.</span>}
            description="An AI Knowledge Assistant that reads your PDFs and notes, finds the right passages and answers with citations, protected by guardrails, measured by evals and deployed to the cloud."
          />
          <ul className="mt-6 space-y-2 text-sm text-mist-300">
            {["Document ingestion: PDF and text parsing, cleaning, chunking", "Embeddings and a vector database for semantic search", "Grounded RAG answers with page-level citations", "Agent tools with human approval, guardrails, evals and tracing"].map((f) => (
              <li key={f} className="flex gap-2">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-cyan-300" aria-hidden /> {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-mist-400">Try the preview: pick a question. This is a scripted simulation of the finished product; no AI calls are made from this website.</p>
        </div>

        <div className="glass glow-border overflow-hidden rounded-3xl">
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
            <span className="size-2.5 rounded-full bg-rose-400/70" />
            <span className="size-2.5 rounded-full bg-amber-400/70" />
            <span className="size-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-2 font-mono text-xs text-mist-400">knowledge-assistant · preview</span>
          </div>
          <div className="space-y-4 p-4 sm:p-6">
            <div className="flex flex-wrap gap-1.5">
              {demos.map((d, i) => (
                <button key={d.question} type="button" onClick={() => choose(i)} aria-pressed={demoIndex === i} className={cn("rounded-full border px-3 py-1 text-xs transition-colors", demoIndex === i ? "border-cyan-400/50 bg-cyan-500/10 text-cyan-100" : "border-white/10 text-mist-300 hover:text-mist-100")}>
                  {d.question}
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-r from-violet-500/80 to-indigo-500/80 px-4 py-2.5 text-sm text-white">{demo.question}</p>
            </div>
            <div className="min-h-56 space-y-3" aria-live="polite">
              <ol className="space-y-1">
                {demo.steps.map((s, i) => (
                  <AnimatePresence key={`${demoIndex}-${s}`}>
                    {phase > i && (
                      <motion.li initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 font-mono text-[0.72rem] text-mist-400">
                        <span className={cn("size-1.5 rounded-full", phase > i + 1 || phase > demo.steps.length ? "bg-emerald-400" : "animate-pulse bg-amber-300")} />
                        {s}
                      </motion.li>
                    )}
                  </AnimatePresence>
                ))}
              </ol>
              {phase > demo.steps.length && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl rounded-bl-md border border-white/10 bg-ink-900/80 p-4">
                  <p className="text-sm leading-relaxed text-mist-100">{demo.answer}</p>
                  {demo.sources.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2 border-t border-white/[0.06] pt-3">
                      {demo.sources.map((src) => (
                        <span key={src.n} className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2 py-1 font-mono text-[0.68rem] text-cyan-100">
                          <FileText className="size-3" aria-hidden /> [{src.n}] {src.file} · p.{src.page}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink-950/60 px-3 py-2">
              <span className="flex-1 text-sm text-mist-400">Pick a question above (scripted preview)</span>
              <Send className="size-4 text-mist-400" aria-hidden />
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
