"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Global client providers. reducedMotion="user" makes every Motion animation respect the OS setting. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
