import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0–1
  label: string;
  className?: string;
  /** Hex colour for the fill; defaults to the brand gradient. */
  color?: string;
}

export function ProgressBar({ value, label, className, color }: ProgressBarProps) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]", className)}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-700 ease-out", !color && "bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400")}
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
}
