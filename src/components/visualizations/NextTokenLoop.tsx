"use client";

import { AnimatePresence, motion } from "motion/react";
import { StepControls } from "./StepControls";
import { useStepper } from "./useStepper";

const prompt = "Retrieval augmented generation";
const generation: { token: string; candidates: [string, number][] }[] = [
  { token: " combines", candidates: [["combines", 0.46], ["is", 0.31], ["uses", 0.14], ["helps", 0.09]] },
  { token: " search", candidates: [["search", 0.52], ["retrieval", 0.21], ["a", 0.17], ["document", 0.1]] },
  { token: " with", candidates: [["with", 0.81], ["and", 0.15], ["over", 0.03], ["to", 0.01]] },
  { token: " text", candidates: [["text", 0.38], ["language", 0.34], ["generation", 0.2], ["LLMs", 0.08]] },
  { token: " generation", candidates: [["generation", 0.88], ["models", 0.07], ["output", 0.04], ["writing", 0.01]] },
  { token: ".", candidates: [[".", 0.72], [",", 0.15], ["to", 0.08], ["so", 0.05]] },
];

/** Autoregressive generation: predict a distribution, pick a token, append it, repeat. */
export function NextTokenLoop() {
  const { step, setStep, playing, togglePlay, next, prev, reset } = useStepper(generation.length, 1800);
  const current = generation[step]!;
  const generated = generation.slice(0, step + 1).map((g) => g.token);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-4 font-mono text-sm leading-7">
        <span className="text-mist-300">{prompt}</span>
        <AnimatePresence initial={false}>
          {generated.map((t, i) => (
            <motion.span key={i} initial={{ opacity: 0, backgroundColor: "rgba(34,211,238,0.35)" }} animate={{ opacity: 1, backgroundColor: "rgba(34,211,238,0)" }} transition={{ duration: 0.8 }} className="rounded text-cyan-200">
              {t}
            </motion.span>
          ))}
        </AnimatePresence>
        <motion.span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-cyan-300" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} aria-hidden />
      </div>
      <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-4">
        <p className="mb-3 text-xs text-mist-400">Step {step + 1}: the model scores every token in its vocabulary. Top candidates:</p>
        <ul className="space-y-2">
          {current.candidates.map(([tok, p], i) => (
            <li key={tok} className="flex items-center gap-3">
              <span className={`w-24 shrink-0 font-mono text-xs ${i === 0 ? "text-cyan-200" : "text-mist-300"}`}>“{tok}”</span>
              <div className="h-4 flex-1 rounded bg-white/[0.04]">
                <motion.div key={`${step}-${tok}`} className={`h-full rounded ${i === 0 ? "bg-cyan-400/70" : "bg-violet-400/40"}`} initial={{ width: 0 }} animate={{ width: `${p * 100}%` }} transition={{ duration: 0.5, delay: i * 0.05 }} />
              </div>
              <span className="w-10 text-right font-mono text-xs text-mist-400">{Math.round(p * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200" aria-live="polite">
        The selected token “{current.token.trim()}” is appended to the sequence, and the whole sequence is fed back in to predict the next one. An LLM writes every answer this way:
        one token at a time, each conditioned on everything before it.
      </p>
      <StepControls step={step} count={generation.length} playing={playing} onPrev={prev} onNext={next} onTogglePlay={togglePlay} onReset={reset} onSelect={setStep} />
      <p className="text-xs text-mist-400">Probabilities are illustrative, not taken from a real model.</p>
    </div>
  );
}
