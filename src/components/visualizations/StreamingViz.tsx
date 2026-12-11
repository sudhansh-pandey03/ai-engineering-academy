"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { simulateTokens } from "./TokenFlow";

const answer =
  "Retrieval Augmented Generation first searches your documents for relevant passages, then asks the model to answer using only those passages, citing each source it relies on.";
const tokens = simulateTokens(answer);
const TOTAL_MS = 4200;
const FIRST_TOKEN_MS = 500;

/** Races a buffered response against a streamed one with identical total generation time. */
export function StreamingViz() {
  const [run, setRun] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = now - start;
      setElapsed(Math.min(t, TOTAL_MS + 400));
      if (t < TOTAL_MS + 400) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run]);

  const perToken = (TOTAL_MS - FIRST_TOKEN_MS) / tokens.length;
  const streamed = elapsed < FIRST_TOKEN_MS ? 0 : Math.min(tokens.length, Math.floor((elapsed - FIRST_TOKEN_MS) / perToken) + 1);
  const bufferedDone = elapsed >= TOTAL_MS;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <Panel title="Without streaming" subtitle={bufferedDone ? `First text at ${(TOTAL_MS / 1000).toFixed(1)}s` : "Waiting for the full response…"}>
          {bufferedDone ? (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {answer}
            </motion.span>
          ) : (
            <span className="flex items-center gap-2 text-mist-400">
              <motion.span className="size-3 rounded-full border-2 border-mist-400 border-t-transparent" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
              loading…
            </span>
          )}
        </Panel>
        <Panel title="With streaming (SSE)" subtitle={streamed > 0 ? `First text at ${(FIRST_TOKEN_MS / 1000).toFixed(1)}s` : "Connecting…"}>
          {tokens.slice(0, streamed).join("")}
          {streamed > 0 && streamed < tokens.length && <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-cyan-300" aria-hidden />}
        </Panel>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => setRun((r) => r + 1)} className="rounded-lg bg-violet-500/25 px-3 py-1.5 text-sm text-violet-100 hover:bg-violet-500/35">
          Replay
        </button>
        <span className="font-mono text-xs text-mist-400">t = {(Math.min(elapsed, TOTAL_MS) / 1000).toFixed(1)}s</span>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200">
        Both take the same total time to generate. Streaming sends each chunk of text as soon as it exists, so the user starts reading after about half a second instead of
        staring at a spinner. Time to first token is what users perceive as speed.
      </p>
    </div>
  );
}

function Panel({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-4">
      <p className="text-sm font-semibold text-mist-100">{title}</p>
      <p className="font-mono text-[0.7rem] text-mist-400">{subtitle}</p>
      <p className="mt-3 min-h-24 text-sm leading-relaxed text-mist-200">{children}</p>
    </div>
  );
}
