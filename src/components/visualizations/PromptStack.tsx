"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Layer {
  id: string;
  role: "system" | "user" | "assistant";
  label: string;
  content: string;
}

const presets: Record<"system" | "user" | "structure" | "few-shot", { layers: Layer[]; insight: string; without: string; with: string }> = {
  system: {
    layers: [
      { id: "sys", role: "system", label: "System prompt", content: "You are the Knowledge Assistant for ACME employees.\nAnswer questions about company documents.\nBe concise. If you don't know, say so." },
      { id: "u", role: "user", label: "User message", content: "How many vacation days do I get?" },
    ],
    insight: "The system prompt is set by you, the developer, once for every request. It defines who the assistant is and the rules it follows; users never see or edit it.",
    without: "Without a system prompt: a generic answer about vacation laws in various countries.",
    with: "With it: “I'll check the handbook. New hires receive 20 days per year.” Scoped, concise, on-brand.",
  },
  user: {
    layers: [
      { id: "sys", role: "system", label: "System prompt", content: "You are the Knowledge Assistant for ACME employees..." },
      { id: "raw", role: "user", label: "Raw input", content: "   vacation??   how many   " },
      { id: "u", role: "user", label: "Built user message", content: "<question>\nvacation?? how many\n</question>\nAnswer using the company documents." },
    ],
    insight: "Users type messy, short, ambiguous text. Your code cleans it and wraps it in a consistent structure before it reaches the model.",
    without: "Raw input: the model has to guess what “vacation?? how many” refers to.",
    with: "Built message: the question is clearly delimited and the task is explicit.",
  },
  structure: {
    layers: [
      { id: "role", role: "system", label: "1 · Role", content: "You are the Knowledge Assistant for ACME employees." },
      { id: "rules", role: "system", label: "2 · Rules", content: "- Answer only from <documents>.\n- Cite sources as [n].\n- If unsure, say you don't know." },
      { id: "format", role: "system", label: "3 · Output format", content: "Respond in 2–4 sentences, then a 'Sources' line." },
      { id: "data", role: "user", label: "4 · Data", content: "<documents>\n[1] handbook.pdf p.2: New hires receive 20 days...\n</documents>" },
      { id: "q", role: "user", label: "5 · Question", content: "<question>How many vacation days do new hires get?</question>" },
    ],
    insight: "Reliable prompts have sections: role, rules, format, then data and the question. XML-style tags make boundaries unambiguous, for the model and for you when debugging.",
    without: "Wall of text: instructions and data blur together; rules get ignored.",
    with: "Tagged sections: each part has one job and is easy to change independently.",
  },
  "few-shot": {
    layers: [
      { id: "sys", role: "system", label: "System prompt", content: "Classify each question's topic. Reply with one word." },
      { id: "ex1u", role: "user", label: "Example 1 (input)", content: "Can I expense a taxi?" },
      { id: "ex1a", role: "assistant", label: "Example 1 (output)", content: "finance" },
      { id: "ex2u", role: "user", label: "Example 2 (input)", content: "How do I reset my VPN password?" },
      { id: "ex2a", role: "assistant", label: "Example 2 (output)", content: "it" },
      { id: "u", role: "user", label: "Real question", content: "How many vacation days do I get?" },
    ],
    insight: "Few-shot examples show the exact format you want. The model continues the pattern, which is often more effective than describing the format in words.",
    without: "Zero-shot: “This question is about human resources, specifically leave policy...”",
    with: "Few-shot: “hr”. One word, exactly like the examples.",
  },
};

const roleStyle = {
  system: "border-violet-400/40 bg-violet-500/10 text-violet-200",
  user: "border-blue-400/40 bg-blue-500/10 text-blue-200",
  assistant: "border-emerald-400/40 bg-emerald-500/10 text-emerald-200",
};

/** Builds a prompt layer by layer, showing which role each part belongs to. */
export function PromptStack({ preset }: { preset: keyof typeof presets }) {
  const { layers, insight, without, with: withText } = presets[preset];
  const [count, setCount] = useState(layers.length);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <AnimatePresence initial={false}>
          {layers.slice(0, count).map((layer, i) => (
            <motion.div key={layer.id} initial={{ opacity: 0, x: -16, height: 0 }} animate={{ opacity: 1, x: 0, height: "auto" }} exit={{ opacity: 0, x: 16, height: 0 }} transition={{ duration: 0.25, delay: i * 0.03 }} className={cn("overflow-hidden rounded-xl border", roleStyle[layer.role])}>
              <div className="flex items-center justify-between px-3 pt-2">
                <span className="text-xs font-semibold">{layer.label}</span>
                <span className="font-mono text-[0.65rem] uppercase opacity-70">role: {layer.role}</span>
              </div>
              <pre className="whitespace-pre-wrap px-3 pb-2.5 pt-1 font-mono text-[0.75rem] leading-5 text-mist-100">{layer.content}</pre>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setCount((c) => Math.max(1, c - 1))} disabled={count <= 1} className="rounded-lg bg-white/5 px-3 py-1.5 text-sm text-mist-300 hover:text-mist-100 disabled:opacity-30">
          Remove layer
        </button>
        <button type="button" onClick={() => setCount((c) => Math.min(layers.length, c + 1))} disabled={count >= layers.length} className="rounded-lg bg-violet-500/25 px-3 py-1.5 text-sm text-violet-100 disabled:opacity-30">
          Add layer
        </button>
        <span className="ml-auto font-mono text-xs text-mist-400">
          {count}/{layers.length} layers
        </span>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <p className="rounded-xl border border-rose-400/20 bg-rose-500/[0.06] p-3 text-sm text-mist-200">{without}</p>
        <p className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-3 text-sm text-mist-200">{withText}</p>
      </div>
      <p className="text-sm text-mist-300">{insight}</p>
    </div>
  );
}
