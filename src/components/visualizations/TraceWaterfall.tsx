"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Preset = "overview" | "spans" | "latency" | "monitor";

interface Span {
  name: string;
  start: number;
  ms: number;
  depth: number;
  attrs: string;
}

const baseline: Span[] = [
  { name: "POST /ask", start: 0, ms: 3400, depth: 0, attrs: "request_id=7f3a · status=200" },
  { name: "guardrails.input", start: 10, ms: 40, depth: 1, attrs: "decision=pass" },
  { name: "embed_query", start: 50, ms: 180, depth: 1, attrs: "model=all-MiniLM-L6-v2" },
  { name: "vector_search", start: 230, ms: 120, depth: 1, attrs: "k=20 · filter=none" },
  { name: "rerank", start: 350, ms: 450, depth: 1, attrs: "candidates=20 · kept=4" },
  { name: "llm.generate", start: 800, ms: 2500, depth: 1, attrs: "input_tokens=1840 · output_tokens=210" },
  { name: "guardrails.output", start: 3300, ms: 60, depth: 1, attrs: "citations=2 · grounded=true" },
];

const optimized: Span[] = [
  { name: "POST /ask (streaming)", start: 0, ms: 2050, depth: 0, attrs: "request_id=9b21 · first_token=0.9s" },
  { name: "guardrails.input", start: 10, ms: 40, depth: 1, attrs: "decision=pass" },
  { name: "embed_query (cached)", start: 50, ms: 5, depth: 1, attrs: "cache=hit" },
  { name: "vector_search", start: 55, ms: 120, depth: 1, attrs: "k=12 · filter=none" },
  { name: "rerank", start: 175, ms: 260, depth: 1, attrs: "candidates=12 · kept=4" },
  { name: "llm.generate (stream)", start: 435, ms: 1560, depth: 1, attrs: "effort=low · first_token at 900ms" },
  { name: "guardrails.output", start: 1995, ms: 50, depth: 1, attrs: "citations=2 · grounded=true" },
];

/** A request trace as a span waterfall; presets cover tracing, latency optimisation and production monitoring. */
export function TraceWaterfall({ preset }: { preset: Preset }) {
  const [selected, setSelected] = useState(5);
  const [opt, setOpt] = useState(false);
  if (preset === "monitor") return <MonitorDashboard />;
  const spans = preset === "latency" && opt ? optimized : baseline;
  const total = baseline[0]!.ms;
  const sel = spans[Math.min(selected, spans.length - 1)]!;

  return (
    <div className="space-y-4">
      {preset === "latency" && (
        <div className="flex gap-2" role="radiogroup" aria-label="Version">
          {[false, true].map((o) => (
            <button key={String(o)} type="button" role="radio" aria-checked={opt === o} onClick={() => setOpt(o)} className={cn("rounded-lg px-3 py-1.5 text-sm", opt === o ? "bg-violet-500/25 text-violet-100" : "bg-white/5 text-mist-300")}>
              {o ? "Optimised" : "Before"}
            </button>
          ))}
        </div>
      )}
      <div className="space-y-1 rounded-xl border border-white/[0.06] bg-ink-950/70 p-3">
        {spans.map((s, i) => (
          <button key={`${opt}-${s.name}`} type="button" onClick={() => setSelected(i)} aria-pressed={selected === i} className={cn("flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left", selected === i ? "bg-white/[0.06]" : "hover:bg-white/[0.03]")}>
            <span className="w-32 shrink-0 truncate font-mono text-[0.7rem] text-mist-300 sm:w-44" style={{ paddingLeft: s.depth * 10 }}>
              {s.name}
            </span>
            <span className="relative h-4 flex-1">
              <motion.span
                className={cn("absolute inset-y-0 rounded", s.name.startsWith("llm") ? "bg-fuchsia-500/60" : s.depth === 0 ? "bg-violet-500/40" : "bg-cyan-500/50")}
                style={{ left: `${(s.start / total) * 100}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(0.6, (s.ms / total) * 100)}%` }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              />
            </span>
            <span className="w-14 shrink-0 text-right font-mono text-[0.7rem] text-mist-400">{s.ms} ms</span>
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm" aria-live="polite">
        <p className="font-mono text-xs text-cyan-300">{sel.name}</p>
        <p className="mt-1 font-mono text-xs text-mist-300">{sel.attrs}</p>
      </div>
      <p className="text-sm text-mist-300">
        {preset === "overview" &&
          "Observability means answering “what happened in this request?” from data rather than guesses. One request id links every step, so a slow or wrong answer can be explained."}
        {preset === "spans" && "Each span records a step's name, start, duration and attributes such as token counts or cache hits. Nested spans form a trace. Select a span to inspect it."}
        {preset === "latency" &&
          (opt
            ? "Caching the query embedding, fewer rerank candidates, lower effort and streaming cut the total to about 2 s, and the first words appear at about 0.9 s."
            : "The LLM call dominates at 74% of the time, so optimise there first. Measuring before optimising prevents wasted effort on steps that don't matter.")}
      </p>
    </div>
  );
}

function MonitorDashboard() {
  const [incident, setIncident] = useState(false);
  const series = Array.from({ length: 24 }, (_, i) => {
    const base = 1.8 + Math.sin(i / 3) * 0.25;
    return incident && i >= 17 ? base + (i - 16) * 0.9 : base;
  });
  const errors = incident ? 4.2 : 0.3;
  const p95 = series[series.length - 1]!;
  const max = 9;
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="p95 latency" value={`${p95.toFixed(1)} s`} alert={p95 > 4} />
        <Stat label="Error rate" value={`${errors}%`} alert={errors > 2} />
        <Stat label="Cost today" value={incident ? "$4.90" : "$3.10"} alert={false} />
      </div>
      <svg viewBox="0 0 240 80" className="w-full rounded-xl border border-white/[0.06] bg-ink-950/70" role="img" aria-label="p95 latency over the last 24 hours">
        <line x1={0} x2={240} y1={80 - (4 / max) * 80} y2={80 - (4 / max) * 80} stroke="#fb7185" strokeDasharray="4 3" strokeOpacity={0.6} />
        <motion.polyline key={String(incident)} fill="none" stroke="#22d3ee" strokeWidth={1.5} points={series.map((v, i) => `${(i / 23) * 240},${80 - (v / max) * 80}`).join(" ")} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
      </svg>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setIncident((v) => !v)} className="rounded-lg bg-violet-500/25 px-3 py-1.5 text-sm text-violet-100">
          {incident ? "Resolve incident" : "Simulate provider slowdown"}
        </button>
      </div>
      <p className={cn("rounded-xl border p-3 text-sm", incident ? "border-rose-400/30 bg-rose-500/10 text-rose-100" : "border-white/10 bg-white/[0.03] text-mist-200")} aria-live="polite">
        {incident
          ? "ALERT: p95 latency is above the 4 s threshold and errors are rising. An alert fires to the on-call channel with a link to the slowest traces, before users start complaining."
          : "Healthy: dashboards track latency percentiles, error rate and spend. Alerts fire only when a threshold that matters to users is crossed."}
      </p>
    </div>
  );
}

function Stat({ label, value, alert }: { label: string; value: string; alert: boolean }) {
  return (
    <div className={cn("rounded-xl border p-3", alert ? "border-rose-400/40 bg-rose-500/10" : "border-white/[0.06] bg-white/[0.02]")}>
      <p className="text-xs text-mist-400">{label}</p>
      <p className={cn("font-display text-xl font-semibold", alert ? "text-rose-200" : "text-mist-100")}>{value}</p>
    </div>
  );
}
