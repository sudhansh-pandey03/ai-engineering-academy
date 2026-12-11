"use client";

import { useReducedMotion } from "motion/react";

/**
 * True when the user prefers reduced motion. Visualizers use this to swap
 * continuous animation for static, step-based explanations.
 */
export function useReducedMotionPreference(): boolean {
  return useReducedMotion() ?? false;
}
