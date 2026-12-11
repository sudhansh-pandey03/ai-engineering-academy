"use client";

import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepControlsProps {
  step: number;
  count: number;
  playing: boolean;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onReset: () => void;
  onSelect: (i: number) => void;
}

const btn = "grid size-8 place-items-center rounded-lg bg-white/5 text-mist-300 transition-colors hover:bg-white/10 hover:text-mist-100 disabled:opacity-30";

export function StepControls({ step, count, playing, onPrev, onNext, onTogglePlay, onReset, onSelect }: StepControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={btn} onClick={onPrev} disabled={step === 0} aria-label="Previous step">
        <ChevronLeft className="size-4" />
      </button>
      <button type="button" className={btn} onClick={onTogglePlay} aria-label={playing ? "Pause" : "Play all steps"}>
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
      <button type="button" className={btn} onClick={onNext} disabled={step === count - 1} aria-label="Next step">
        <ChevronRight className="size-4" />
      </button>
      <button type="button" className={btn} onClick={onReset} aria-label="Restart">
        <RotateCcw className="size-3.5" />
      </button>
      <div className="ml-1 flex flex-wrap gap-1" role="tablist" aria-label="Steps">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === step}
            aria-label={`Step ${i + 1}`}
            onClick={() => onSelect(i)}
            className={cn("h-2 rounded-full transition-all", i === step ? "w-6 bg-cyan-300" : i < step ? "w-2 bg-violet-400/70" : "w-2 bg-white/15")}
          />
        ))}
      </div>
      <span className="ml-auto font-mono text-xs text-mist-400">
        {step + 1}/{count}
      </span>
    </div>
  );
}
