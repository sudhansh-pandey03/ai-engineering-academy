"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const question = "Can contractors take paid vacation?";
const candidates = [
  { id: "a", text: "Full-time employees receive 20 days of paid vacation per year.", vector: 0.84, rerank: 0.41 },
  { id: "b", text: "Vacation accrues monthly from the first day of employment.", vector: 0.81, rerank: 0.22 },
  { id: "c", text: "Contractors are not eligible for paid vacation, but may take unpaid leave.", vector: 0.78, rerank: 0.95 },
  { id: "d", text: "Up to 5 unused vacation days roll over into the next year.", vector: 0.77, rerank: 0.18 },
  { id: "e", text: "Contractor invoices are paid within 30 days.", vector: 0.72, rerank: 0.33 },
  { id: "f", text: "Requests must be submitted in the HR portal two weeks ahead.", vector: 0.69, rerank: 0.12 },
];
const KEEP = 3;

/** Shows a vector-search ranking being reordered by a cross-encoder reranker. */
export function RerankViz() {
  const [reranked, setReranked] = useState(false);
  const order = [...candidates].sort((a, b) => (reranked ? b.rerank - a.rerank : b.vector - a.vector));

  return (
    <div className="space-y-4">
      <p className="text-sm text-mist-300">
        Question: <span className="text-mist-100">“{question}”</span>
      </p>
      <ol className="space-y-2">
        {order.map((c, i) => (
          <motion.li key={c.id} layout transition={{ type: "spring", stiffness: 200, damping: 24 }} className={cn("flex items-center gap-3 rounded-lg border p-2.5", i < KEEP ? "border-cyan-400/40 bg-cyan-500/[0.07]" : "border-white/[0.06] bg-white/[0.02] opacity-60")}>
            <span className="w-5 font-mono text-xs text-mist-400">{i + 1}</span>
            <span className="flex-1 text-sm text-mist-200">{c.text}</span>
            <span className="w-14 text-right font-mono text-xs text-cyan-200">{(reranked ? c.rerank : c.vector).toFixed(2)}</span>
          </motion.li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setReranked((r) => !r)} className="rounded-lg bg-violet-500/25 px-3 py-1.5 text-sm text-violet-100 hover:bg-violet-500/35">
          {reranked ? "Show vector-search order" : "Apply reranker"}
        </button>
        <span className="text-xs text-mist-400">Top {KEEP} (highlighted) go into the prompt.</span>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200" aria-live="polite">
        {reranked
          ? "The reranker reads the question and each chunk TOGETHER and scores true relevance. The chunk that actually answers the question jumps to #1, and “contractor invoices” (same word, wrong meaning) drops."
          : "Vector search is fast but approximate: it ranks by overall topic similarity, so generic vacation chunks outrank the one that answers the question."}
      </p>
      <p className="text-xs text-mist-400">Scores are illustrative.</p>
    </div>
  );
}
