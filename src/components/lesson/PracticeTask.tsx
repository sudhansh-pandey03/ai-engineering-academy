import type { ReactNode } from "react";
import { ListChecks } from "lucide-react";

/** A concrete task inside the Practical implementation section. */
export function PracticeTask({ title = "Your task", children }: { title?: string; children: ReactNode }) {
  return (
    <div className="not-prose my-5 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.05] p-5">
      <p className="flex items-center gap-2 font-display font-semibold text-emerald-200">
        <ListChecks className="size-4" aria-hidden /> {title}
      </p>
      <div className="lesson-prose mt-3 text-sm">{children}</div>
    </div>
  );
}
