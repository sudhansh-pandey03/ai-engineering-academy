import type { ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

const kinds = {
  note: { icon: Info, cls: "border-blue-400/30 bg-blue-500/[0.07] text-blue-100", label: "Note" },
  tip: { icon: Lightbulb, cls: "border-emerald-400/30 bg-emerald-500/[0.07] text-emerald-100", label: "Tip" },
  warning: { icon: AlertTriangle, cls: "border-amber-400/30 bg-amber-500/[0.07] text-amber-100", label: "Watch out" },
  security: { icon: ShieldAlert, cls: "border-rose-400/30 bg-rose-500/[0.07] text-rose-100", label: "Security" },
} as const;

/** Inline callout for MDX: <Callout type="tip">…</Callout> */
export function ConceptCallout({ type = "note", title, children }: { type?: keyof typeof kinds; title?: string; children: ReactNode }) {
  const k = kinds[type];
  const Icon = k.icon;
  return (
    <aside className={cn("not-prose my-5 flex gap-3 rounded-xl border p-4 text-sm leading-relaxed", k.cls)}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div>
        <p className="font-semibold">{title ?? k.label}</p>
        <div className="mt-1 opacity-90 [&_code]:font-mono [&_code]:text-[0.9em]">{children}</div>
      </div>
    </aside>
  );
}
