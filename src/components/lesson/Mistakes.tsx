import { AlertOctagon, Check } from "lucide-react";
import { LessonSection } from "./LessonSection";

export interface MistakeItem {
  mistake: string;
  fix: string;
}

/** Section 9: common mistakes, each paired with the fix. */
export function Mistakes({ items }: { items: MistakeItem[] }) {
  return (
    <LessonSection id="mistakes" icon={AlertOctagon}>
      <ul className="not-prose grid list-none gap-3 p-0">
        {items.map((item) => (
          <li key={item.mistake} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
            <p className="flex items-start gap-2 text-sm font-medium text-rose-200">
              <span aria-hidden className="mt-px font-mono">✕</span>
              <span>{item.mistake}</span>
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm text-mist-300">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-300" aria-hidden />
              <span>{item.fix}</span>
            </p>
          </li>
        ))}
      </ul>
    </LessonSection>
  );
}
