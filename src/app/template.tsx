import type { ReactNode } from "react";
import { PageTransition } from "@/components/layout/PageTransition";

/** Re-mounts on every navigation, giving each route a smooth enter transition. */
export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
