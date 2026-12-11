"use client";

import { CheckCircle2 } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import { Badge } from "@/components/ui/Badge";

export function LessonStatusBadge({ slug }: { slug: string }) {
  const { progress, ready } = useProgress();
  if (!ready || !progress.completedLessons.includes(slug)) return null;
  return (
    <Badge tone="emerald">
      <CheckCircle2 className="size-3" aria-hidden /> Completed
    </Badge>
  );
}
