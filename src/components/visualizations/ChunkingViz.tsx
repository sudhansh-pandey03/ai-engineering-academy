"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const DOC =
  "Leave policy. Full-time employees receive 20 days of paid vacation per year. Vacation accrues monthly from the first day of employment. Up to 5 unused days roll over into the next year. Contractors are not eligible for paid vacation, but may take unpaid leave with manager approval. Sick leave is tracked separately and does not reduce vacation balance. Requests must be submitted in the HR portal at least two weeks in advance.";
const KEY_FACT = "Contractors are not eligible for paid vacation, but may take unpaid leave with manager approval.";

const chunkColors = ["bg-violet-500/20 border-violet-400/40", "bg-blue-500/20 border-blue-400/40", "bg-cyan-500/20 border-cyan-400/40", "bg-teal-500/20 border-teal-400/40", "bg-fuchsia-500/15 border-fuchsia-400/40"];

interface Chunk {
  start: number;
  end: number;
  overlapEnd: number; // characters from start that overlap the previous chunk
}

function fixedChunks(size: number, overlap: number): Chunk[] {
  const out: Chunk[] = [];
  const step = Math.max(1, size - overlap);
  for (let start = 0; start < DOC.length; start += step) {
    out.push({ start, end: Math.min(DOC.length, start + size), overlapEnd: out.length === 0 ? start : Math.min(DOC.length, start + overlap) });
    if (start + size >= DOC.length) break;
  }
  return out;
}

function sentenceChunks(size: number, overlapSentences: number): Chunk[] {
  const sentences: { start: number; end: number }[] = [];
  const re = /[^.!?]+[.!?]\s*/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(DOC))) sentences.push({ start: m.index, end: m.index + m[0].length });
  const out: Chunk[] = [];
  let i = 0;
  while (i < sentences.length) {
    const startIdx = i;
    let end = sentences[i]!.end;
    i++;
    while (i < sentences.length && sentences[i]!.end - sentences[startIdx]!.start <= size) {
      end = sentences[i]!.end;
      i++;
    }
    const back = out.length ? Math.min(overlapSentences, startIdx) : 0;
    const realStart = sentences[startIdx - back]!.start;
    out.push({ start: realStart, end, overlapEnd: back ? sentences[startIdx]!.start : realStart });
    if (i >= sentences.length) break;
  }
  return out;
}

/** Interactive chunking: size, overlap and strategy, with a check for whether a key fact survives intact. */
export function ChunkingViz({ preset }: { preset: "size" | "overlap" }) {
  const [strategy, setStrategy] = useState<"fixed" | "sentence">(preset === "size" ? "fixed" : "fixed");
  const [size, setSize] = useState(preset === "size" ? 120 : 150);
  const [overlap, setOverlap] = useState(preset === "overlap" ? 40 : 0);
  const overlapSentences = Math.round(overlap / 40);

  const chunks = useMemo(() => (strategy === "fixed" ? fixedChunks(size, overlap) : sentenceChunks(size, overlapSentences)), [strategy, size, overlap, overlapSentences]);
  const factStart = DOC.indexOf(KEY_FACT);
  const factEnd = factStart + KEY_FACT.length;
  const intact = chunks.some((c) => c.start <= factStart && c.end >= factEnd);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Chunking strategy">
        {(["fixed", "sentence"] as const).map((s) => (
          <button key={s} type="button" role="radio" aria-checked={strategy === s} onClick={() => setStrategy(s)} className={cn("rounded-lg px-3 py-1.5 text-sm", strategy === s ? "bg-violet-500/25 text-violet-100" : "bg-white/5 text-mist-300")}>
            {s === "fixed" ? "Fixed characters" : "Sentence-aware"}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex items-center gap-3 text-sm text-mist-300">
          Size
          <input type="range" min={60} max={300} step={10} value={size} onChange={(e) => setSize(Number(e.target.value))} className="flex-1 accent-violet-400" aria-label="Chunk size in characters" />
          <span className="w-14 font-mono text-mist-100">{size} ch</span>
        </label>
        <label className="flex items-center gap-3 text-sm text-mist-300">
          Overlap
          <input type="range" min={0} max={100} step={10} value={overlap} onChange={(e) => setOverlap(Math.min(Number(e.target.value), size - 20))} className="flex-1 accent-cyan-400" aria-label="Overlap in characters" />
          <span className="w-14 font-mono text-mist-100">{strategy === "fixed" ? `${overlap} ch` : `${overlapSentences} sent.`}</span>
        </label>
      </div>
      <ol className="max-h-80 space-y-2 overflow-y-auto pr-1">
        {chunks.map((c, i) => {
          const containsFact = c.start <= factStart && c.end >= factEnd;
          return (
            <motion.li key={`${strategy}-${size}-${overlap}-${i}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }} className={cn("rounded-lg border p-2.5 text-[0.8rem] leading-relaxed text-mist-200", chunkColors[i % chunkColors.length], containsFact && "ring-1 ring-emerald-300/70")}>
              <span className="mr-2 font-mono text-[0.68rem] text-mist-400">#{i + 1}</span>
              {c.overlapEnd > c.start && <mark className="rounded bg-amber-400/25 px-0.5 text-amber-100">{DOC.slice(c.start, c.overlapEnd)}</mark>}
              {DOC.slice(c.overlapEnd, c.end)}
            </motion.li>
          );
        })}
      </ol>
      <div className={cn("rounded-xl border p-3 text-sm", intact ? "border-emerald-400/30 bg-emerald-500/[0.07] text-emerald-100" : "border-rose-400/30 bg-rose-500/[0.08] text-rose-100")} aria-live="polite">
        <p>
          {chunks.length} chunks. Test question: “Can contractors take paid vacation?”{" "}
          {intact ? "The answer sentence is intact in one chunk (green outline), so retrieval can find the whole fact." : "The answer sentence is split across chunks. Retrieval may return half a fact, and “not eligible” could be lost."}
        </p>
      </div>
      <p className="text-xs text-mist-400">
        Highlighted text is overlap repeated from the previous chunk. Overlap and sentence boundaries protect facts at chunk borders, at the cost of storing some text twice.
      </p>
    </div>
  );
}
