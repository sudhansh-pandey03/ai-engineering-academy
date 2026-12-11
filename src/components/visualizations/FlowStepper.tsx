"use client";

import { AnimatePresence, motion } from "motion/react";
import type { FlowPreset } from "@/data/visual-flows";
import { cn } from "@/lib/utils";
import { StepControls } from "./StepControls";
import { useStepper } from "./useStepper";

const kindStyles: Record<NonNullable<FlowPreset["nodes"][number]["kind"]>, string> = {
  client: "border-blue-400/40 text-blue-100",
  server: "border-violet-400/40 text-violet-100",
  model: "border-fuchsia-400/40 text-fuchsia-100",
  data: "border-cyan-400/40 text-cyan-100",
  guard: "border-amber-400/40 text-amber-100",
  human: "border-emerald-400/40 text-emerald-100",
  tool: "border-teal-400/40 text-teal-100",
};

const toneStyles = {
  ok: "border-emerald-400/30 bg-emerald-500/[0.06]",
  warn: "border-amber-400/30 bg-amber-500/[0.06]",
  block: "border-rose-400/30 bg-rose-500/[0.08]",
  info: "border-white/10 bg-white/[0.03]",
} as const;

/**
 * Generic, data-driven flow visualizer: nodes, edges and a sequence of steps.
 * A glowing packet travels along the active edge; every step has a written caption,
 * so the explanation is complete even with reduced motion.
 */
export function FlowStepper({ preset }: { preset: FlowPreset }) {
  const { step, setStep, playing, togglePlay, next, prev, reset, reduced } = useStepper(preset.steps.length, 2600);
  const current = preset.steps[step]!;
  const nodeById = new Map(preset.nodes.map((n) => [n.id, n]));
  const from = current.from ? nodeById.get(current.from) : undefined;
  const to = current.to ? nodeById.get(current.to) : undefined;
  const active = new Set(current.active);
  const height = preset.height ?? 58;

  return (
    <div className="space-y-4">
      <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.06] bg-ink-950/60 grid-bg" style={{ aspectRatio: `100 / ${height}` }}>
        <svg viewBox={`0 0 100 ${height}`} className="absolute inset-0 size-full" aria-hidden preserveAspectRatio="none">
          {preset.edges.map(([a, b]) => {
            const na = nodeById.get(a)!;
            const nb = nodeById.get(b)!;
            const isActive = (current.from === a && current.to === b) || (current.from === b && current.to === a);
            return (
              <line
                key={`${a}-${b}`}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke={isActive ? "#22d3ee" : "rgb(148 163 184 / 0.25)"}
                strokeWidth={isActive ? 0.5 : 0.3}
                strokeDasharray={isActive ? undefined : "1 1"}
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: isActive ? 2 : 1.2 }}
              />
            );
          })}
        </svg>

        {preset.nodes.map((node) => {
          const on = active.has(node.id);
          return (
            <motion.div
              key={node.id}
              className={cn(
                "absolute w-[22%] max-w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-ink-900/95 px-1.5 py-1.5 text-center sm:rounded-xl sm:px-2 sm:py-2",
                kindStyles[node.kind ?? "server"],
                !on && "opacity-45",
              )}
              style={{ left: `${node.x}%`, top: `${(node.y / height) * 100}%` }}
              animate={{ scale: on ? 1.05 : 1, boxShadow: on ? "0 0 24px rgba(34,211,238,0.25)" : "0 0 0 rgba(0,0,0,0)" }}
              transition={{ duration: 0.3 }}
            >
              <p className="truncate text-[9px] font-semibold leading-tight sm:text-xs">{node.label}</p>
              {node.sub && <p className="mt-0.5 hidden truncate font-mono text-[9px] text-mist-400 sm:block">{node.sub}</p>}
            </motion.div>
          );
        })}

        {from && to && !reduced && (
          <motion.span
            key={`${step}-${from.id}-${to.id}`}
            aria-hidden
            className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_4px_rgba(34,211,238,0.6)] sm:size-3"
            initial={{ left: `${from.x}%`, top: `${(from.y / height) * 100}%`, opacity: 0 }}
            animate={{ left: `${to.x}%`, top: `${(to.y / height) * 100}%`, opacity: [0, 1, 1, 0.9] }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          />
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className={cn("rounded-xl border p-3.5", toneStyles[current.tone ?? "info"])}
          aria-live="polite"
        >
          <p className="text-sm leading-relaxed text-mist-200">
            <span className="mr-2 font-mono text-xs text-cyan-300">{String(step + 1).padStart(2, "0")}</span>
            {current.caption}
          </p>
          {current.payload && (
            <pre className="mt-3 overflow-x-auto rounded-lg border border-white/[0.06] bg-ink-950/80 p-3 font-mono text-[0.75rem] leading-5 text-cyan-100">{current.payload}</pre>
          )}
        </motion.div>
      </AnimatePresence>

      <StepControls step={step} count={preset.steps.length} playing={playing} onPrev={prev} onNext={next} onTogglePlay={togglePlay} onReset={reset} onSelect={setStep} />
    </div>
  );
}
