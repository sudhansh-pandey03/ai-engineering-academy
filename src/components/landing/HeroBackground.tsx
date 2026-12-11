"use client";

import { motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const nodes = [
  { x: 80, y: 120, l: "docs" }, { x: 220, y: 60, l: "parse" }, { x: 360, y: 140, l: "chunk" }, { x: 500, y: 70, l: "embed" },
  { x: 640, y: 150, l: "vectors" }, { x: 780, y: 80, l: "retrieve" }, { x: 920, y: 160, l: "rerank" }, { x: 1060, y: 90, l: "LLM" },
  { x: 1180, y: 170, l: "answer" }, { x: 150, y: 300, l: "api" }, { x: 420, y: 330, l: "guard" }, { x: 700, y: 310, l: "agent" },
  { x: 980, y: 340, l: "tools" }, { x: 1150, y: 320, l: "eval" },
];
const edges: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [9, 10], [10, 5], [10, 11], [11, 12], [12, 7], [8, 13], [9, 0]];

/** Decorative-but-meaningful backdrop: the RAG pipeline with data pulses flowing through it. */
export function HeroBackground() {
  const reduced = useReducedMotionPreference();
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <svg viewBox="0 0 1260 420" className="absolute left-1/2 top-6 w-[1260px] max-w-none -translate-x-1/2 opacity-60 sm:top-10" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="hero-edge" x1="0" x2="1">
            <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.5" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {edges.map(([a, b], i) => {
          const na = nodes[a]!;
          const nb = nodes[b]!;
          const d = `M ${na.x} ${na.y} L ${nb.x} ${nb.y}`;
          return (
            <g key={i}>
              <path d={d} stroke="url(#hero-edge)" strokeWidth={1} fill="none" />
              {!reduced && (
                <motion.circle r={2.5} fill="#a5f3fc" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], cx: [na.x, nb.x], cy: [na.y, nb.y] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.45, ease: "easeInOut", repeatDelay: 1.5 }} />
              )}
            </g>
          );
        })}
        {nodes.map((n, i) => (
          <g key={n.l}>
            <motion.circle cx={n.x} cy={n.y} r={5} fill="#0e1322" stroke={i % 2 ? "#22d3ee" : "#a78bfa"} strokeWidth={1.5} animate={reduced ? undefined : { r: [5, 6.5, 5] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }} />
            <text x={n.x} y={n.y - 12} textAnchor="middle" fontSize={11} fill="#8b95b5" fontFamily="var(--font-jetbrains-mono)">
              {n.l}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
    </div>
  );
}
