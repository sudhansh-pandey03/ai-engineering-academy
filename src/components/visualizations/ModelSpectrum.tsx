"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const criteria = [
  { id: "setup", label: "Time to first answer", closed: 5, open: 2, note: "Hosted APIs: create a key and call. Self-hosting: download weights, provision GPUs and run a serving stack." },
  { id: "quality", label: "Frontier capability", closed: 5, open: 3, note: "The most capable models are typically offered through hosted APIs; strong open-weight models are good enough for many focused tasks." },
  { id: "control", label: "Control & customisation", closed: 2, open: 5, note: "Open weights can be fine-tuned, quantised and inspected. Hosted models are steered through prompts and request settings." },
  { id: "privacy", label: "Data stays on your hardware", closed: 2, open: 5, note: "Self-hosting keeps prompts on your infrastructure. Hosted providers offer data-retention controls and contractual terms instead." },
  { id: "ops", label: "Low operations burden", closed: 5, open: 1, note: "Hosted: the provider handles scaling, uptime and upgrades. Self-hosted: that is now your job." },
] as const;

type CriterionId = (typeof criteria)[number]["id"];

/** Compare hosted (closed) and open-weight models across practical criteria (scores are qualitative). */
export function ModelSpectrum() {
  const [selected, setSelected] = useState<CriterionId>("setup");
  const current = criteria.find((c) => c.id === selected)!;
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="font-mono text-[0.68rem] uppercase tracking-wider">
              <th className="pb-2 text-left font-normal text-mist-400">Criterion</th>
              <th className="pb-2 font-normal text-violet-300">Hosted API</th>
              <th className="pb-2 font-normal text-cyan-300">Open weights</th>
            </tr>
          </thead>
          <tbody>
            {criteria.map((c) => (
              <tr key={c.id} className={cn("cursor-pointer", selected === c.id && "bg-white/[0.05]")} onClick={() => setSelected(c.id)}>
                <td className="rounded-l-lg px-2 py-1.5">
                  <button type="button" onClick={() => setSelected(c.id)} aria-pressed={selected === c.id} className={cn("text-left", selected === c.id ? "text-mist-100" : "text-mist-300")}>
                    {c.label}
                  </button>
                </td>
                {[c.closed, c.open].map((v, i) => (
                  <td key={i} className={cn("py-1.5", i === 1 && "rounded-r-lg")}>
                    <span className="flex justify-center gap-1" aria-label={`${v} of 5`}>
                      {Array.from({ length: 5 }).map((_, j) => (
                        <motion.span key={j} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: j * 0.05 }} className={cn("size-2 rounded-full", j < v ? (i === 0 ? "bg-violet-400" : "bg-cyan-300") : "bg-white/10")} />
                      ))}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200" aria-live="polite">
        {current.note}
      </p>
      <p className="text-xs text-mist-400">
        Scores are qualitative. There is no universally better choice: the capstone uses a hosted LLM for generation and an open-source model for embeddings, each for a different reason.
      </p>
    </div>
  );
}
