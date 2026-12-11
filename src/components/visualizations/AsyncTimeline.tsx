"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const requests = [
  { id: "A", label: "LLM call", ms: 3 },
  { id: "B", label: "Vector search", ms: 1 },
  { id: "C", label: "LLM call", ms: 2 },
];

const SCALE = 6; // seconds shown on the axis

/** Compares blocking (sequential) and async (concurrent) handling of three slow I/O requests. */
export function AsyncTimeline() {
  const [mode, setMode] = useState<"sync" | "async">("sync");
  const [run, setRun] = useState(0);
  const total = mode === "sync" ? requests.reduce((s, r) => s + r.ms, 0) : Math.max(...requests.map((r) => r.ms));

  const bars = requests.map((r, i) => ({
    ...r,
    start: mode === "sync" ? requests.slice(0, i).reduce((s, x) => s + x.ms, 0) : 0,
  }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Execution mode">
        {(["sync", "async"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={mode === m}
            onClick={() => {
              setMode(m);
              setRun((r) => r + 1);
            }}
            className={cn("rounded-lg px-3 py-1.5 text-sm", mode === m ? "bg-violet-500/25 text-violet-100" : "bg-white/5 text-mist-300 hover:text-mist-100")}
          >
            {m === "sync" ? "Blocking (def)" : "Async (async def + await)"}
          </button>
        ))}
        <button type="button" onClick={() => setRun((r) => r + 1)} className="ml-auto rounded-lg bg-white/5 px-3 py-1.5 text-sm text-mist-300 hover:text-mist-100">
          Replay
        </button>
      </div>
      <div className="space-y-2 rounded-xl border border-white/[0.06] bg-ink-950/70 p-4">
        {bars.map((b, i) => (
          <div key={`${run}-${b.id}`} className="flex items-center gap-3">
            <span className="w-24 shrink-0 font-mono text-[0.7rem] text-mist-300 sm:w-28 sm:text-xs">
              {b.id}: {b.label}
            </span>
            <div className="relative h-6 flex-1 rounded bg-white/[0.04]">
              <motion.div
                className={cn("absolute inset-y-0 rounded", i === 0 ? "bg-violet-500/60" : i === 1 ? "bg-blue-500/60" : "bg-cyan-500/60")}
                style={{ left: `${(b.start / SCALE) * 100}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${(b.ms / SCALE) * 100}%` }}
                transition={{ duration: b.ms * 0.4, delay: b.start * 0.4, ease: "linear" }}
              />
              <span className="absolute inset-y-0 flex items-center pl-1.5 font-mono text-[0.65rem] text-white/80" style={{ left: `${(b.start / SCALE) * 100}%` }}>
                {b.ms}s
              </span>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-3">
          <span className="w-24 shrink-0 sm:w-28" />
          <div className="flex flex-1 justify-between font-mono text-[0.65rem] text-mist-400">
            {Array.from({ length: SCALE + 1 }).map((_, i) => (
              <span key={i}>{i}s</span>
            ))}
          </div>
        </div>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200" aria-live="polite">
        {mode === "sync"
          ? `Blocking: each request waits for the previous one. Total ≈ ${total}s, and the worker can't serve anyone else while it waits on the network.`
          : `Async: while one request waits on the network, the event loop starts the others. Total ≈ ${total}s, the slowest single request. The work is the same; the waiting overlaps.`}
      </p>
    </div>
  );
}
