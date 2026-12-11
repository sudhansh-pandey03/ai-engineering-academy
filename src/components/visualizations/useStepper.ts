"use client";

import { useCallback, useEffect, useState } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

/**
 * Shared step state for visualizers. Autoplay is off by default and never
 * starts automatically when the user prefers reduced motion.
 */
export function useStepper(count: number, intervalMs = 2200) {
  const reduced = useReducedMotionPreference();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= count - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [playing, count, intervalMs]);

  const next = useCallback(() => setStep((s) => Math.min(count - 1, s + 1)), [count]);
  const prev = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);
  const reset = useCallback(() => {
    setStep(0);
    setPlaying(false);
  }, []);
  const togglePlay = useCallback(() => {
    setStep((s) => (s >= count - 1 ? 0 : s));
    setPlaying((p) => !p);
  }, [count]);

  return { step, setStep, playing, togglePlay, next, prev, reset, reduced };
}
