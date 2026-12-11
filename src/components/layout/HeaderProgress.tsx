"use client";

import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";
import { overallProgress } from "@/lib/progress/progress-utils";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { formatPercent } from "@/lib/utils";

/** Compact overall-progress indicator shown in the header. */
export function HeaderProgress() {
  const { progress, ready } = useProgress();
  const summary = overallProgress(progress);
  const label = ready ? `${summary.completed} of ${summary.total} lessons complete` : "Loading progress";
  return (
    <Link href="/project" className="flex items-center gap-2 rounded-xl px-2 py-1 text-xs text-mist-300 transition-colors hover:bg-white/5 hover:text-mist-100" title={label}>
      <ProgressRing value={ready ? summary.ratio : 0} size={30} stroke={3} label={label} />
      <span className="hidden font-mono sm:inline">{ready ? formatPercent(summary.ratio) : "–"}</span>
    </Link>
  );
}
