"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { cosine, docColors, docLabels, dot, euclidean, vectorPoints, type VectorPoint } from "./vector-data";

type Preset = "similarity" | "store" | "metrics" | "filter" | "index";
type Metric = "cosine" | "dot" | "euclidean";

const queries = [
  { label: "How much vacation do new employees get?", x: 0.62, y: 0.42 },
  { label: "My VPN login stopped working", x: -0.6, y: 0.38 },
  { label: "Can I claim my dinner on a trip?", x: -0.25, y: -0.62 },
];

const SIZE = 300;
const toPx = (v: number) => SIZE / 2 + v * (SIZE / 2.3);

/** Interactive 2D vector space: click to place a query and see nearest neighbours. */
export function VectorSpace({ preset }: { preset: Preset }) {
  const [query, setQuery] = useState(queries[0]!);
  const [metric, setMetric] = useState<Metric>("cosine");
  const [filter, setFilter] = useState<"all" | VectorPoint["doc"]>("all");
  const k = 3;

  const candidates = vectorPoints.filter((p) => preset !== "filter" || filter === "all" || p.doc === filter);

  // Index preset: compare against cluster centroids first, then search only the closest cluster.
  const clusters = (["handbook", "it-guide", "finance"] as const).map((doc) => {
    const pts = vectorPoints.filter((p) => p.doc === doc);
    return { doc, x: pts.reduce((s, p) => s + p.x, 0) / pts.length, y: pts.reduce((s, p) => s + p.y, 0) / pts.length };
  });
  const nearestCluster = [...clusters].sort((a, b) => cosine(query, b) - cosine(query, a))[0]!;
  const searchSpace = preset === "index" ? candidates.filter((p) => p.doc === nearestCluster.doc) : candidates;

  const score = (p: VectorPoint) => (metric === "cosine" ? cosine(query, p) : metric === "dot" ? dot(query, p) : -euclidean(query, p));
  const ranked = [...searchSpace].sort((a, b) => score(b) - score(a));
  const top = ranked.slice(0, k);
  const topIds = new Set(top.map((p) => p.id));
  const shown = (v: number) => (metric === "euclidean" ? (-v).toFixed(2) : v.toFixed(2));

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * SIZE;
    const py = ((e.clientY - rect.top) / rect.height) * SIZE;
    setQuery({ label: "Custom query (clicked point)", x: (px - SIZE / 2) / (SIZE / 2.3), y: -(py - SIZE / 2) / (SIZE / 2.3) });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {queries.map((q) => (
          <button key={q.label} type="button" onClick={() => setQuery(q)} aria-pressed={query.label === q.label} className={cn("rounded-lg px-2.5 py-1 text-xs", query.label === q.label ? "bg-cyan-500/20 text-cyan-100" : "bg-white/5 text-mist-300 hover:text-mist-100")}>
            {q.label}
          </button>
        ))}
      </div>
      {preset === "metrics" && (
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Similarity metric">
          {(["cosine", "dot", "euclidean"] as const).map((m) => (
            <button key={m} type="button" role="radio" aria-checked={metric === m} onClick={() => setMetric(m)} className={cn("rounded-lg px-2.5 py-1 font-mono text-xs", metric === m ? "bg-violet-500/25 text-violet-100" : "bg-white/5 text-mist-300")}>
              {m}
            </button>
          ))}
        </div>
      )}
      {preset === "filter" && (
        <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label="Metadata filter">
          <span className="text-xs text-mist-400">where document =</span>
          {(["all", "handbook", "it-guide", "finance"] as const).map((f) => (
            <button key={f} type="button" role="radio" aria-checked={filter === f} onClick={() => setFilter(f)} className={cn("rounded-lg px-2.5 py-1 font-mono text-xs", filter === f ? "bg-violet-500/25 text-violet-100" : "bg-white/5 text-mist-300")}>
              {f === "all" ? "any" : docLabels[f]}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} onClick={handleClick} className="w-full cursor-crosshair rounded-xl border border-white/[0.06] bg-ink-950/70" role="img" aria-label="2D embedding space. Click to place a query.">
          <line x1={SIZE / 2} y1={8} x2={SIZE / 2} y2={SIZE - 8} stroke="rgb(255 255 255 / 0.06)" />
          <line x1={8} y1={SIZE / 2} x2={SIZE - 8} y2={SIZE / 2} stroke="rgb(255 255 255 / 0.06)" />
          {preset === "index" &&
            clusters.map((c) => (
              <circle key={c.doc} cx={toPx(c.x)} cy={toPx(-c.y)} r={62} fill={docColors[c.doc]} fillOpacity={c.doc === nearestCluster.doc ? 0.1 : 0.03} stroke={docColors[c.doc]} strokeOpacity={c.doc === nearestCluster.doc ? 0.6 : 0.15} strokeDasharray="4 4" />
            ))}
          {metric === "cosine" && preset !== "index" && (
            <line x1={SIZE / 2} y1={SIZE / 2} x2={toPx(query.x * 1.15)} y2={toPx(-query.y * 1.15)} stroke="#22d3ee" strokeOpacity={0.25} strokeDasharray="3 3" />
          )}
          {top.map((p) => (
            <motion.line key={`l-${p.id}-${query.x}`} x1={toPx(query.x)} y1={toPx(-query.y)} x2={toPx(p.x)} y2={toPx(-p.y)} stroke="#22d3ee" strokeOpacity={0.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
          ))}
          {vectorPoints.map((p) => {
            const excluded = !searchSpace.includes(p);
            return (
              <circle key={p.id} cx={toPx(p.x)} cy={toPx(-p.y)} r={topIds.has(p.id) ? 6 : 4} fill={docColors[p.doc]} fillOpacity={excluded ? 0.12 : topIds.has(p.id) ? 1 : 0.55} stroke={topIds.has(p.id) ? "#fff" : "none"} strokeWidth={1.2}>
                <title>{p.text}</title>
              </circle>
            );
          })}
          <motion.g animate={{ x: toPx(query.x), y: toPx(-query.y) }} transition={{ type: "spring", stiffness: 160, damping: 18 }}>
            <circle r={9} fill="#22d3ee" fillOpacity={0.2} />
            <path d="M -5 0 L 5 0 M 0 -5 L 0 5" stroke="#e0f2fe" strokeWidth={2} />
          </motion.g>
        </svg>

        <div className="space-y-2" aria-live="polite">
          <p className="text-xs text-mist-400">
            Top {k} by <span className="font-mono text-cyan-300">{metric}</span>
            {metric === "euclidean" ? " distance (lower = closer)" : " similarity (higher = closer)"}:
          </p>
          {top.map((p, i) => (
            <motion.div key={`${p.id}-${metric}-${filter}`} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.68rem]" style={{ color: docColors[p.doc] }}>
                  {preset === "store" ? `id: ${p.id} · ${docLabels[p.doc]}` : docLabels[p.doc]}
                </span>
                <span className="font-mono text-xs text-cyan-200">{shown(score(p))}</span>
              </div>
              <p className="mt-1 text-sm text-mist-200">{p.text}</p>
              {preset === "store" && <p className="mt-1 font-mono text-[0.65rem] text-mist-400">vector: [{p.x.toFixed(2)}, {p.y.toFixed(2)}, …] · metadata: {`{doc: "${p.doc}"}`}</p>}
            </motion.div>
          ))}
        </div>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200">{explanation(preset, metric, searchSpace.length, nearestCluster.doc)}</p>
      <p className="text-xs text-mist-400">A 2D illustration: real embeddings have hundreds of dimensions, but nearest-neighbour search works the same way. Click anywhere in the space to move the query.</p>
    </div>
  );
}

function explanation(preset: Preset, metric: Metric, compared: number, cluster: VectorPoint["doc"]): string {
  switch (preset) {
    case "similarity":
      return "Texts with similar meaning land close together, even when they share no words. Cosine similarity compares the DIRECTION of two vectors: 1.0 means identical meaning, 0 means unrelated.";
    case "store":
      return "A vector database stores each chunk's vector together with its original text and metadata. A query returns the records, not just numbers, ready to show the user or to cite.";
    case "metrics":
      return metric === "cosine"
        ? "Cosine ignores vector length and only compares direction. It is the default for text embeddings."
        : metric === "dot"
          ? "Dot product mixes direction and length. For normalised vectors (length 1) it ranks identically to cosine, and it is faster."
          : "Euclidean distance measures straight-line distance. Notice how it favours points near the query position, not points in the same direction.";
    case "filter":
      return `Metadata filtering removes candidates BEFORE ranking. Only ${compared} chunks were compared. Use it to scope searches to a document, a user or a date range.`;
    case "index":
      return `An approximate index avoids comparing against every vector. Here the query is first compared with 3 cluster centres, then only with the ${compared} chunks in the closest one (${docLabels[cluster]}) instead of all ${vectorPoints.length}. Much faster, with a small risk of missing a neighbour in another cluster.`;
  }
}
