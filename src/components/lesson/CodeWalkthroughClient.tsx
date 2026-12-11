"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface WalkthroughStep {
  /** "4" or "4-9" (1-based, inclusive). */
  lines: string;
  text: string;
}

function parseRange(range: string): [number, number] {
  const [a, b] = range.split("-").map((n) => Number.parseInt(n.trim(), 10));
  const start = Number.isFinite(a) ? (a as number) : 1;
  return [start, Number.isFinite(b) ? (b as number) : start];
}

export function CodeWalkthroughClient({ html, filename, steps }: { html: string; filename?: string; steps: WalkthroughStep[] }) {
  const [active, setActive] = useState(0);
  const codeRef = useRef<HTMLDivElement>(null);
  const step = steps[active];

  useEffect(() => {
    const root = codeRef.current;
    if (!root || !step) return;
    const [start, end] = parseRange(step.lines);
    root.querySelectorAll<HTMLElement>(".line").forEach((line, i) => {
      line.classList.toggle("is-focused", i + 1 >= start && i + 1 <= end);
    });
  }, [step]);

  return (
    <figure className="not-prose my-5 overflow-hidden rounded-2xl border border-white/10 bg-ink-900">
      <figcaption className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-4 py-2 font-mono text-xs text-mist-400">
        <span className="flex items-center gap-2">
          <FileCode2 className="size-3.5" aria-hidden /> {filename ?? "example.py"}
        </span>
        <span>
          Step {active + 1} / {steps.length}
        </span>
      </figcaption>
      <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div ref={codeRef} className="shiki-block min-w-0 border-white/[0.06] lg:border-r" data-focus dangerouslySetInnerHTML={{ __html: html }} />
        <div className="flex flex-col border-t border-white/[0.06] p-4 lg:border-t-0">
          <ol className="mb-3 flex flex-wrap gap-1.5" aria-label="Walkthrough steps">
            {steps.map((s, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={i === active ? "step" : undefined}
                  aria-label={`Step ${i + 1}: lines ${s.lines}`}
                  className={cn("h-7 min-w-7 rounded-lg px-2 font-mono text-xs transition-colors", i === active ? "bg-violet-500/25 text-violet-100" : "bg-white/5 text-mist-400 hover:text-mist-100")}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ol>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }} className="flex-1" aria-live="polite">
              <p className="font-mono text-xs text-cyan-300">Lines {step?.lines}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-200">{step?.text}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex justify-between">
            <button type="button" onClick={() => setActive((a) => Math.max(0, a - 1))} disabled={active === 0} className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-mist-300 hover:bg-white/5 disabled:opacity-30">
              <ChevronLeft className="size-4" aria-hidden /> Previous
            </button>
            <button type="button" onClick={() => setActive((a) => Math.min(steps.length - 1, a + 1))} disabled={active === steps.length - 1} className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-mist-300 hover:bg-white/5 disabled:opacity-30">
              Next <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </figure>
  );
}
