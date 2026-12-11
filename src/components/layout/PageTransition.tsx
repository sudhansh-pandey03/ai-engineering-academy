"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Fades and lifts each page in on navigation (used by app/template.tsx). */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
