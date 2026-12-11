"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import { Button } from "@/components/ui/Button";

/** Reset with an explicit confirmation step (native <dialog> for focus trapping and Esc support). */
export function ResetProgressButton() {
  const { reset, progress } = useProgress();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const hasProgress = progress.completedLessons.length > 0 || Object.keys(progress.quizScores).length > 0;

  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => setOpen(true)} disabled={!hasProgress}>
        <RotateCcw className="size-4" aria-hidden /> Reset progress
      </Button>
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        aria-labelledby="reset-title"
        className="m-auto w-[min(92vw,420px)] rounded-2xl border border-white/10 bg-ink-850 p-6 text-mist-200 backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <h2 id="reset-title" className="text-lg font-semibold">Reset all progress?</h2>
        <p className="mt-2 text-sm text-mist-300">
          This clears completed lessons, quiz scores and your capstone progress from this browser. It cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={() => setOpen(false)} autoFocus>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              reset();
              setOpen(false);
            }}
          >
            Yes, reset
          </Button>
        </div>
      </dialog>
    </>
  );
}
