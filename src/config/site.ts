import type { PhaseAccent } from "@/types/phase";

export const siteConfig = {
  name: "AI Engineering Academy",
  shortName: "AIEA",
  description:
    "Become an AI Engineer by building AI. Learn every concept from your first API call to production-grade AI systems by building one real AI Knowledge Assistant.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  projectName: "AI Knowledge Assistant",
  projectRepoName: "knowledge-assistant",
} as const;


/** Static class strings per accent so Tailwind can detect them at build time. */
export const phaseAccents: Record<PhaseAccent, { text: string; bg: string; border: string; glow: string; hex: string }> = {
  violet: { text: "text-violet-300", bg: "bg-violet-500/15", border: "border-violet-400/40", glow: "shadow-violet-500/30", hex: "#a78bfa" },
  indigo: { text: "text-indigo-300", bg: "bg-indigo-500/15", border: "border-indigo-400/40", glow: "shadow-indigo-500/30", hex: "#818cf8" },
  blue: { text: "text-blue-300", bg: "bg-blue-500/15", border: "border-blue-400/40", glow: "shadow-blue-500/30", hex: "#60a5fa" },
  cyan: { text: "text-cyan-300", bg: "bg-cyan-500/15", border: "border-cyan-400/40", glow: "shadow-cyan-500/30", hex: "#22d3ee" },
  teal: { text: "text-teal-300", bg: "bg-teal-500/15", border: "border-teal-400/40", glow: "shadow-teal-500/30", hex: "#2dd4bf" },
  emerald: { text: "text-emerald-300", bg: "bg-emerald-500/15", border: "border-emerald-400/40", glow: "shadow-emerald-500/30", hex: "#34d399" },
  amber: { text: "text-amber-300", bg: "bg-amber-500/15", border: "border-amber-400/40", glow: "shadow-amber-500/30", hex: "#fbbf24" },
  rose: { text: "text-rose-300", bg: "bg-rose-500/15", border: "border-rose-400/40", glow: "shadow-rose-500/30", hex: "#fb7185" },
};
