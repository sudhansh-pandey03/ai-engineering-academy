"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Preset = "rate" | "cache" | "cost";

/** Performance and cost visualizers: token-bucket rate limiting, caching and cost estimation. */
export function CacheCostViz({ preset }: { preset: Preset }) {
  if (preset === "rate") return <TokenBucket />;
  if (preset === "cache") return <CacheDemo />;
  return <CostCalculator />;
}

const CAPACITY = 5;

function TokenBucket() {
  const [tokens, setTokens] = useState(CAPACITY);
  const [log, setLog] = useState<{ id: number; ok: boolean }[]>([]);

  useEffect(() => {
    const id = window.setInterval(() => setTokens((t) => Math.min(CAPACITY, t + 1)), 1500);
    return () => window.clearInterval(id);
  }, []);

  const send = (n: number) => {
    let available = tokens;
    const results: { id: number; ok: boolean }[] = [];
    for (let i = 0; i < n; i++) {
      const ok = available > 0;
      if (ok) available--;
      results.push({ id: Date.now() + i, ok });
    }
    setTokens(available);
    setLog((l) => [...results.reverse(), ...l].slice(0, 12));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-4">
        <div className="flex h-28 w-20 flex-col-reverse gap-1 rounded-b-xl border-x-2 border-b-2 border-white/20 p-1.5" role="img" aria-label={`${tokens} of ${CAPACITY} tokens in the bucket`}>
          {Array.from({ length: CAPACITY }).map((_, i) => (
            <motion.div key={i} className="h-4 rounded bg-cyan-400/70" animate={{ opacity: i < tokens ? 1 : 0.08, scale: i < tokens ? 1 : 0.9 }} />
          ))}
        </div>
        <div className="flex-1 space-y-2">
          <p className="text-sm text-mist-300">
            Bucket: <span className="font-mono text-cyan-200">{tokens}</span>/{CAPACITY} tokens · refills 1 every 1.5 s
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => send(1)} className="rounded-lg bg-violet-500/25 px-3 py-1.5 text-sm text-violet-100">
              Send 1 request
            </button>
            <button type="button" onClick={() => send(8)} className="rounded-lg bg-rose-500/20 px-3 py-1.5 text-sm text-rose-100">
              Burst of 8
            </button>
          </div>
        </div>
      </div>
      <div className="flex min-h-8 flex-wrap gap-1" aria-live="polite">
        <AnimatePresence initial={false}>
          {log.map((r) => (
            <motion.span key={r.id} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className={cn("rounded-md px-2 py-0.5 font-mono text-xs", r.ok ? "bg-emerald-500/20 text-emerald-200" : "bg-rose-500/20 text-rose-200")}>
              {r.ok ? "200" : "429"}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200">
        Each request spends one token; tokens refill at a steady rate. Normal traffic always succeeds, while a burst beyond the bucket gets 429 Too Many Requests with a
        Retry-After header. This protects your server, your LLM quota and your bill.
      </p>
    </div>
  );
}

function CacheDemo() {
  const [cache, setCache] = useState<Set<string>>(new Set());
  const [events, setEvents] = useState<{ q: string; hit: boolean; ms: number; cost: number; id: number }[]>([]);
  const questions = ["How many vacation days?", "How do I reset my VPN?", "How many vacation days?"];

  const ask = (q: string) => {
    const key = q.toLowerCase().trim();
    const hit = cache.has(key);
    setCache((c) => new Set(c).add(key));
    setEvents((e) => [{ q, hit, ms: hit ? 4 : 2400, cost: hit ? 0 : 0.009, id: Date.now() }, ...e].slice(0, 6));
  };
  const saved = events.filter((e) => e.hit).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[...new Set(questions)].map((q) => (
          <button key={q} type="button" onClick={() => ask(q)} className="rounded-lg bg-violet-500/20 px-3 py-1.5 text-sm text-violet-100 hover:bg-violet-500/30">
            Ask: {q}
          </button>
        ))}
        <button type="button" onClick={() => { setCache(new Set()); setEvents([]); }} className="rounded-lg bg-white/5 px-3 py-1.5 text-sm text-mist-300">
          Clear cache
        </button>
      </div>
      <ul className="space-y-1.5" aria-live="polite">
        <AnimatePresence initial={false}>
          {events.map((e) => (
            <motion.li key={e.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className={cn("flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm", e.hit ? "border-emerald-400/30 bg-emerald-500/[0.07]" : "border-white/[0.06] bg-white/[0.02]")}>
              <span className="text-mist-200">{e.q}</span>
              <span className="font-mono text-xs text-mist-300">
                {e.hit ? "HIT" : "MISS"} · {e.ms} ms · ${e.cost.toFixed(3)}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200">
        {saved > 0 ? `${saved} cache hit(s): answered in milliseconds at zero model cost. ` : "Ask the same question twice to see a cache hit. "}
        Cache keys must include everything that changes the answer (normalised question, document set version, prompt version). Invalidate when documents change.
        Separately, provider-side prompt caching makes a repeated long prefix, such as your system prompt, cheaper and faster on every call.
      </p>
    </div>
  );
}

function CostCalculator() {
  const [requests, setRequests] = useState(2000);
  const [inputTokens, setInputTokens] = useState(3000);
  const [outputTokens, setOutputTokens] = useState(300);
  const [cacheRate, setCacheRate] = useState(0);
  const inPrice = 4; // $ per million input tokens (illustrative)
  const outPrice = 20; // $ per million output tokens (illustrative)
  const effective = requests * (1 - cacheRate / 100);
  const daily = (effective * inputTokens * inPrice + effective * outputTokens * outPrice) / 1_000_000;

  const sliders = [
    { label: "Requests / day", value: requests, set: setRequests, min: 100, max: 20000, step: 100, fmt: (v: number) => v.toLocaleString() },
    { label: "Input tokens / request", value: inputTokens, set: setInputTokens, min: 500, max: 12000, step: 100, fmt: (v: number) => v.toLocaleString() },
    { label: "Output tokens / request", value: outputTokens, set: setOutputTokens, min: 50, max: 2000, step: 50, fmt: (v: number) => v.toLocaleString() },
    { label: "Response-cache hit rate", value: cacheRate, set: setCacheRate, min: 0, max: 60, step: 5, fmt: (v: number) => `${v}%` },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {sliders.map((s) => (
          <label key={s.label} className="flex items-center gap-3 text-sm text-mist-300">
            <span className="w-44 shrink-0">{s.label}</span>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.value} onChange={(e) => s.set(Number(e.target.value))} className="flex-1 accent-violet-400" aria-label={s.label} />
            <span className="w-16 text-right font-mono text-mist-100">{s.fmt(s.value)}</span>
          </label>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-4">
          <p className="text-xs text-mist-400">Estimated per day</p>
          <p className="font-display text-2xl font-semibold text-mist-100">${daily.toFixed(2)}</p>
        </div>
        <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-4">
          <p className="text-xs text-mist-400">Estimated per month</p>
          <p className="font-display text-2xl font-semibold text-cyan-200">${(daily * 30).toFixed(0)}</p>
        </div>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200">
        In RAG, input tokens usually dominate: every request carries the system prompt and retrieved context. Biggest levers: send fewer but better chunks (rerank), cache repeated
        work, keep the system prompt stable so provider prompt caching applies, and measure before you cut.
      </p>
      <p className="text-xs text-mist-400">Prices are illustrative ($4 / $20 per million input / output tokens). Always check your provider&apos;s current pricing page.</p>
    </div>
  );
}
