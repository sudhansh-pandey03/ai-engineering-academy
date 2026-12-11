"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const WINDOW = 8000; // illustrative window size for the simulation
const TURN_TOKENS = 350;
const fixed = [
  { id: "system", label: "System prompt", tokens: 600, color: "bg-violet-500/60" },
  { id: "docs", label: "Retrieved documents", tokens: 3000, color: "bg-cyan-500/60" },
  { id: "output", label: "Reserved for the answer", tokens: 1500, color: "bg-emerald-500/50" },
] as const;

/** Shows how system prompt, documents, history and the output reservation compete for a fixed window. */
export function ContextWindowMeter() {
  const [turns, setTurns] = useState(4);
  const [trim, setTrim] = useState(false);
  const fixedTotal = fixed.reduce((s, b) => s + b.tokens, 0);
  const maxTurns = Math.floor((WINDOW - fixedTotal) / TURN_TOKENS);
  const keptTurns = trim ? Math.min(turns, maxTurns) : turns;
  const history = keptTurns * TURN_TOKENS;
  const used = fixedTotal + history;
  const overflow = used > WINDOW;
  const denom = Math.max(WINDOW, used);
  const segments = [
    fixed[0],
    { id: "history", label: `Conversation history (${keptTurns} turns${trim && turns > keptTurns ? `, ${turns - keptTurns} trimmed` : ""})`, tokens: history, color: "bg-blue-500/60" },
    fixed[1],
    fixed[2],
  ];

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className={cn("flex h-10 w-full overflow-hidden rounded-xl border", overflow ? "border-rose-400/60" : "border-white/10")} role="img" aria-label={`${used} of ${WINDOW} tokens used`}>
          {segments.map((s) => (
            <motion.div key={s.id} className={cn("h-full border-r border-ink-950/60", s.color)} animate={{ width: `${(s.tokens / denom) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} title={`${s.label}: ${s.tokens} tokens`} />
          ))}
        </div>
        {overflow && <div className="absolute inset-y-0 border-r-2 border-dashed border-rose-300" style={{ left: `${(WINDOW / used) * 100}%` }} aria-hidden />}
      </div>
      <ul className="grid gap-1.5 text-xs sm:grid-cols-2">
        {segments.map((s) => (
          <li key={s.id} className="flex items-center gap-2 text-mist-300">
            <span className={cn("size-2.5 shrink-0 rounded-sm", s.color)} /> {s.label}: <span className="font-mono text-mist-100">{s.tokens.toLocaleString()}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex min-w-56 flex-1 items-center gap-3 text-sm text-mist-300">
          Turns
          <input type="range" min={0} max={20} value={turns} onChange={(e) => setTurns(Number(e.target.value))} className="flex-1 accent-violet-400" aria-label="Number of conversation turns" />
          <span className="w-6 font-mono text-mist-100">{turns}</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-mist-300">
          <input type="checkbox" checked={trim} onChange={(e) => setTrim(e.target.checked)} className="accent-cyan-400" /> Trim oldest turns
        </label>
      </div>
      <p className={cn("rounded-xl border p-3 text-sm", overflow ? "border-rose-400/30 bg-rose-500/10 text-rose-100" : "border-white/10 bg-white/[0.03] text-mist-200")} aria-live="polite">
        {overflow
          ? `${used.toLocaleString()} / ${WINDOW.toLocaleString()} tokens: the request no longer fits. The API will reject it unless something is dropped. Turn on trimming to keep only the most recent turns.`
          : `${used.toLocaleString()} / ${WINDOW.toLocaleString()} tokens used. Everything the model can “see” for this request must fit in the window, including room for its answer.`}
      </p>
      <p className="text-xs text-mist-400">The window size here is illustrative; current models offer far larger windows, but the budgeting principle is identical.</p>
    </div>
  );
}
