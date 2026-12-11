"use client";

import { motion } from "motion/react";
import { useState } from "react";

const candidates: [string, number][] = [
  ["helpful", 3.1],
  ["useful", 2.6],
  ["great", 2.0],
  ["reliable", 1.4],
  ["magical", 0.2],
  ["purple", -1.5],
];

function softmax(logits: number[], temperature: number): number[] {
  if (temperature <= 0.01) {
    const max = Math.max(...logits);
    return logits.map((l) => (l === max ? 1 : 0));
  }
  const scaled = logits.map((l) => l / temperature);
  const max = Math.max(...scaled);
  const exps = scaled.map((s) => Math.exp(s - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

function sample(probs: number[]): number {
  let r = Math.random();
  for (let i = 0; i < probs.length; i++) {
    r -= probs[i]!;
    if (r <= 0) return i;
  }
  return probs.length - 1;
}

/** Temperature reshapes the next-token distribution; sampling then picks from it. */
export function SamplingViz() {
  const [temperature, setTemperature] = useState(1);
  const [samples, setSamples] = useState<string[]>([]);
  const probs = softmax(candidates.map(([, l]) => l), temperature);

  return (
    <div className="space-y-4">
      <p className="font-mono text-sm text-mist-300">
        “Our assistant should be <span className="text-cyan-200">___</span>”
      </p>
      <ul className="space-y-2">
        {candidates.map(([tok], i) => (
          <li key={tok} className="flex items-center gap-3">
            <span className="w-20 shrink-0 font-mono text-xs text-mist-200">{tok}</span>
            <div className="h-4 flex-1 rounded bg-white/[0.04]">
              <motion.div className="h-full rounded bg-gradient-to-r from-violet-500/70 to-cyan-400/70" animate={{ width: `${probs[i]! * 100}%` }} transition={{ type: "spring", stiffness: 140, damping: 20 }} />
            </div>
            <span className="w-12 text-right font-mono text-xs text-mist-400">{(probs[i]! * 100).toFixed(1)}%</span>
          </li>
        ))}
      </ul>
      <label className="flex items-center gap-3 text-sm text-mist-300">
        Temperature
        <input type="range" min={0} max={2} step={0.05} value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} className="flex-1 accent-violet-400" aria-label="Temperature" />
        <span className="w-10 font-mono text-mist-100">{temperature.toFixed(2)}</span>
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setSamples(Array.from({ length: 8 }, () => candidates[sample(probs)]![0]))} className="rounded-lg bg-violet-500/25 px-3 py-1.5 text-sm text-violet-100 hover:bg-violet-500/35">
          Sample 8 times
        </button>
        <div className="flex flex-wrap gap-1" aria-live="polite">
          {samples.map((s, i) => (
            <motion.span key={`${i}-${s}-${samples.join()}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-xs text-mist-200">
              {s}
            </motion.span>
          ))}
        </div>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200" aria-live="polite">
        {temperature < 0.3
          ? "Low temperature sharpens the distribution: the top token wins almost every time. Output is focused and repeatable."
          : temperature > 1.3
            ? "High temperature flattens the distribution: unlikely tokens such as “purple” get real chances. Output is varied and occasionally nonsensical."
            : "Around 1.0 the model's learned probabilities are used as they are: mostly sensible, with some variety."}
      </p>
      <p className="text-xs text-mist-400">
        Concept demo with illustrative scores. Some APIs and open models expose temperature and top_p; current Claude models manage sampling themselves and reject these
        parameters. There you steer behaviour with the prompt and the <code className="font-mono">effort</code> setting instead.
      </p>
    </div>
  );
}
