"use client";

import { Info } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";

/** Honest explanation of where progress is stored, and a warning when storage is blocked. */
export function StorageNotice() {
  const { status } = useProgress();
  if (status === "unavailable") {
    return (
      <p role="status" className="flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-sm text-amber-100">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        Your browser is blocking local storage, so progress will only last for this visit. All lessons still work normally.
      </p>
    );
  }
  return (
    <p className="flex items-start gap-2 text-xs text-mist-400">
      <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
      Progress is saved in this browser only (no account needed). Clearing site data will clear it, and it does not sync across devices.
    </p>
  );
}
