"use client";

import { motion } from "motion/react";
import { Check, Lock } from "lucide-react";
import { architectureEdges, architectureNodes } from "@/data/projectMilestones";
import { getPhase } from "@/data/phases";
import { phaseAccents } from "@/config/site";
import type { ArchitectureNodeId, BuildState } from "@/types/project";
import { cn } from "@/lib/utils";

const W = 140;
const H = 52;

const nodeById = new Map(architectureNodes.map((n) => [n.id, n]));

function edgePath(from: ArchitectureNodeId, to: ArchitectureNodeId): string {
  const a = nodeById.get(from)!;
  const b = nodeById.get(to)!;
  if (a.y === b.y) {
    const dir = b.x > a.x ? 1 : -1;
    return `M ${a.x + (W / 2) * dir} ${a.y} L ${b.x - (W / 2) * dir} ${b.y}`;
  }
  const dirY = b.y > a.y ? 1 : -1;
  const y1 = a.y + (H / 2) * dirY;
  const y2 = b.y - (H / 2) * dirY;
  const my = (y1 + y2) / 2;
  return `M ${a.x} ${y1} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${y2}`;
}

const layerLabels = [
  { y: 80, label: "KNOWLEDGE" },
  { y: 230, label: "REQUEST PATH" },
  { y: 380, label: "OUTPUT & AGENTS" },
  { y: 530, label: "PLATFORM" },
];

interface ArchitectureDiagramProps {
  states: Record<ArchitectureNodeId, BuildState>;
  /** Nodes to emphasise (e.g. the node the current lesson builds). */
  highlight?: ArchitectureNodeId[];
  selected?: ArchitectureNodeId | null;
  onSelect?: (id: ArchitectureNodeId) => void;
  className?: string;
  /** Accessible description of the diagram. */
  label?: string;
}

/**
 * The AI Knowledge Assistant architecture as an SVG. Node appearance is driven
 * entirely by the derived `states` prop, so it always matches lesson progress.
 */
export function ArchitectureDiagram({ states, highlight = [], selected, onSelect, className, label }: ArchitectureDiagramProps) {
  const highlightSet = new Set(highlight);
  return (
    <svg
      viewBox="0 0 1000 620"
      className={cn("h-auto w-full", className)}
      role="group"
      aria-label={label ?? "AI Knowledge Assistant architecture"}
    >
      <defs>
        <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="rgb(148 163 184 / 0.5)" />
        </marker>
        <filter id="arch-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {layerLabels.map((l) => (
        <text key={l.label} x={6} y={l.y - 34} className="fill-mist-400/50 font-mono" fontSize="10" letterSpacing="2">
          {l.label}
        </text>
      ))}

      {architectureEdges.map((e) => {
        const live = states[e.from] === "complete" && states[e.to] === "complete";
        const d = edgePath(e.from, e.to);
        return (
          <g key={`${e.from}-${e.to}`}>
            <path d={d} fill="none" stroke={live ? "rgb(34 211 238 / 0.55)" : "rgb(148 163 184 / 0.18)"} strokeWidth={live ? 1.8 : 1.2} markerEnd="url(#arch-arrow)" />
            {live && (
              <motion.path
                d={d}
                fill="none"
                stroke="#a5f3fc"
                strokeWidth={2}
                strokeDasharray="4 18"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -88 }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              />
            )}
          </g>
        );
      })}

      {architectureNodes.map((node) => {
        const state = states[node.id];
        const accent = phaseAccents[getPhase(node.phaseId).accent].hex;
        const isHighlighted = highlightSet.has(node.id);
        const isSelected = selected === node.id;
        const interactive = Boolean(onSelect);
        const stroke = state === "complete" ? accent : state === "in-progress" ? "#fbbf24" : "rgb(148 163 184 / 0.3)";
        return (
          <motion.g
            key={node.id}
            initial={false}
            animate={{ opacity: state === "locked" && !isHighlighted ? 0.55 : 1, scale: isHighlighted || isSelected ? 1.06 : 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            style={{ transformOrigin: `${node.x}px ${node.y}px`, transformBox: "view-box" }}
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={`${node.label}: ${state.replace("-", " ")}`}
            aria-pressed={interactive ? isSelected : undefined}
            onClick={() => onSelect?.(node.id)}
            onKeyDown={(e) => {
              if (interactive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onSelect?.(node.id);
              }
            }}
            className={cn(interactive && "cursor-pointer outline-none")}
          >
            {(state === "complete" || isHighlighted) && (
              <rect x={node.x - W / 2} y={node.y - H / 2} width={W} height={H} rx={14} fill={isHighlighted ? "#22d3ee" : accent} opacity={0.18} filter="url(#arch-glow)" />
            )}
            <rect
              x={node.x - W / 2}
              y={node.y - H / 2}
              width={W}
              height={H}
              rx={14}
              fill={state === "complete" ? "#111a30" : "#0b1020"}
              stroke={isHighlighted ? "#22d3ee" : isSelected ? "#e8ebf5" : stroke}
              strokeWidth={isHighlighted || isSelected ? 2 : 1.3}
              strokeDasharray={state === "locked" && !isHighlighted ? "5 5" : undefined}
            />
            <text x={node.x} y={node.y - 2} textAnchor="middle" fontSize="14" fontWeight={600} className={state === "locked" ? "fill-mist-400" : "fill-mist-100"}>
              {node.label}
            </text>
            <text x={node.x} y={node.y + 15} textAnchor="middle" fontSize="10" className="fill-mist-400 font-mono">
              {state === "complete" ? "BUILT" : state === "in-progress" ? "BUILDING" : `PHASE ${getPhase(node.phaseId).number}`}
            </text>
            <g transform={`translate(${node.x + W / 2 - 14}, ${node.y - H / 2 + 6})`}>
              {state === "complete" ? <Check width={11} height={11} color={accent} /> : state === "locked" ? <Lock width={10} height={10} color="rgb(148 163 184 / 0.5)" /> : null}
            </g>
          </motion.g>
        );
      })}
    </svg>
  );
}
