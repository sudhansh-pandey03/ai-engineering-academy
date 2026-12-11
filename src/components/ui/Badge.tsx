import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "violet" | "cyan" | "emerald" | "amber" | "rose";

const tones: Record<Tone, string> = {
  neutral: "border-white/10 bg-white/5 text-mist-300",
  violet: "border-violet-400/30 bg-violet-500/10 text-violet-200",
  cyan: "border-cyan-400/30 bg-cyan-500/10 text-cyan-200",
  emerald: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
  amber: "border-amber-400/30 bg-amber-500/10 text-amber-200",
  rose: "border-rose-400/30 bg-rose-500/10 text-rose-200",
};

export function Badge({ tone = "neutral", className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}
