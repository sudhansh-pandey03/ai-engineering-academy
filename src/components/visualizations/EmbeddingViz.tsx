"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Preset = "text" | "representation" | "models";

/** Hand-designed 8-dimensional "embeddings" so related sentences visibly share patterns. */
const sentences = [
  { text: "How many vacation days do I get?", topic: "leave", v: [0.81, 0.62, 0.1, -0.2, 0.05, 0.33, -0.1, 0.4] },
  { text: "What is my annual leave allowance?", topic: "leave", v: [0.78, 0.58, 0.14, -0.25, 0.02, 0.36, -0.05, 0.37] },
  { text: "My VPN password expired.", topic: "it", v: [-0.3, 0.05, 0.84, 0.6, -0.4, -0.1, 0.22, 0.05] },
  { text: "Can I expense a taxi ride?", topic: "finance", v: [0.1, -0.7, -0.2, 0.1, 0.83, -0.5, 0.3, -0.12] },
];

function cos(a: number[], b: number[]): number {
  const d = a.reduce((s, x, i) => s + x * b[i]!, 0);
  return d / (Math.hypot(...a) * Math.hypot(...b));
}

/** Embedding visualizers: text → vector, bag-of-words vs dense, and model trade-offs. */
export function EmbeddingViz({ preset }: { preset: Preset }) {
  if (preset === "representation") return <Representation />;
  if (preset === "models") return <ModelCalculator />;
  return <TextToVector />;
}

function VectorBars({ v, color }: { v: number[]; color: string }) {
  return (
    <div className="flex h-20 items-center gap-1" aria-hidden>
      {v.map((x, i) => (
        <div key={i} className="relative flex h-full flex-1 flex-col justify-center">
          <motion.div className="mx-auto w-full rounded-sm" style={{ backgroundColor: color, originY: x >= 0 ? 1 : 0 }} initial={{ height: 0 }} animate={{ height: `${Math.abs(x) * 50}%`, y: x >= 0 ? `-${Math.abs(x) * 25}%` : `${Math.abs(x) * 25}%` }} transition={{ type: "spring", stiffness: 140, damping: 18, delay: i * 0.03 }} />
        </div>
      ))}
    </div>
  );
}

function TextToVector() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);
  const sa = sentences[a]!;
  const sb = sentences[b]!;
  const sim = cos(sa.v, sb.v);
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        {[{ idx: a, set: setA, color: "#a78bfa", label: "Text A" }, { idx: b, set: setB, color: "#22d3ee", label: "Text B" }].map(({ idx, set, color, label }) => {
          const s = sentences[idx]!;
          return (
            <div key={label} className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-3">
              <label className="text-xs text-mist-400">
                {label}
                <select value={idx} onChange={(e) => set(Number(e.target.value))} className="mt-1 block w-full rounded-lg border border-white/10 bg-ink-900 px-2 py-1.5 text-sm text-mist-100">
                  {sentences.map((x, i) => (
                    <option key={x.text} value={i}>
                      {x.text}
                    </option>
                  ))}
                </select>
              </label>
              <VectorBars v={s.v} color={color} />
              <p className="truncate font-mono text-[0.65rem] text-mist-400">[{s.v.map((x) => x.toFixed(2)).join(", ")}]</p>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-mist-300">Cosine similarity</span>
        <div className="h-3 flex-1 rounded bg-white/[0.05]">
          <motion.div className="h-full rounded bg-gradient-to-r from-violet-500 to-cyan-400" animate={{ width: `${Math.max(0, sim) * 100}%` }} />
        </div>
        <span className="w-12 font-mono text-sm text-cyan-200">{sim.toFixed(2)}</span>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200" aria-live="polite">
        {sim > 0.9
          ? "Different words, same meaning: the vectors have almost the same shape, so similarity is high. This is what makes semantic search work."
          : sim > 0.3
            ? "Somewhat related meanings produce partially similar vectors."
            : "Unrelated meanings produce vectors pointing in different directions: low similarity."}
      </p>
      <p className="text-xs text-mist-400">Illustrative 8-dimension vectors. Real embedding models output hundreds of dimensions (often 384–3072).</p>
    </div>
  );
}

const vocab = ["how", "many", "vacation", "days", "do", "i", "get", "what", "is", "my", "annual", "leave", "allowance"];

function bow(text: string): number[] {
  const words = text.toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/);
  return vocab.map((w) => words.filter((x) => x === w).length);
}

function Representation() {
  const [mode, setMode] = useState<"bow" | "dense">("bow");
  const q1 = sentences[0]!;
  const q2 = sentences[1]!;
  const b1 = bow(q1.text);
  const b2 = bow(q2.text);
  const bowSim = cos(b1, b2) || 0;
  const denseSim = cos(q1.v, q2.v);
  return (
    <div className="space-y-4">
      <div className="flex gap-2" role="radiogroup" aria-label="Representation">
        {(["bow", "dense"] as const).map((m) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={cn("rounded-lg px-3 py-1.5 text-sm", mode === m ? "bg-violet-500/25 text-violet-100" : "bg-white/5 text-mist-300")}>
            {m === "bow" ? "Bag of words (sparse)" : "Embedding (dense)"}
          </button>
        ))}
      </div>
      {mode === "bow" ? (
        <div className="overflow-x-auto rounded-xl border border-white/[0.06] bg-ink-950/70 p-3">
          <table className="font-mono text-[0.7rem]">
            <thead>
              <tr>
                <th className="pr-3 text-left font-normal text-mist-400">word</th>
                {vocab.map((w) => (
                  <th key={w} className="px-1 font-normal text-mist-400">
                    {w}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[b1, b2].map((row, r) => (
                <tr key={r}>
                  <td className="pr-3 text-mist-300">Q{r + 1}</td>
                  {row.map((c, i) => (
                    <td key={i} className={cn("px-1 text-center", c ? (b1[i] && b2[i] ? "text-emerald-300" : "text-violet-200") : "text-mist-400/30")}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-3">
            <p className="text-xs text-mist-300">Q1: {q1.text}</p>
            <VectorBars v={q1.v} color="#a78bfa" />
          </div>
          <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-3">
            <p className="text-xs text-mist-300">Q2: {q2.text}</p>
            <VectorBars v={q2.v} color="#22d3ee" />
          </div>
        </div>
      )}
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200" aria-live="polite">
        {mode === "bow"
          ? `Counting words, the two questions share only “i”, so similarity = ${bowSim.toFixed(2)}. Keyword methods miss that “vacation days” and “annual leave” mean the same thing.`
          : `Dense embeddings encode meaning learned from huge amounts of text, so the paraphrases end up nearly identical: similarity = ${denseSim.toFixed(2)}.`}
      </p>
    </div>
  );
}

const models = [
  { name: "all-MiniLM-L6-v2", dims: 384, where: "local, open-source", note: "Fast on CPU, good quality for English. The capstone default." },
  { name: "bge-base-en-v1.5", dims: 768, where: "local, open-source", note: "Higher quality, roughly 2–3× slower than MiniLM." },
  { name: "hosted API model", dims: 1536, where: "hosted, paid per token", note: "Strong multilingual quality with no local compute; costs money and sends text to a provider." },
];

function ModelCalculator() {
  const [model, setModel] = useState(0);
  const [chunks, setChunks] = useState(50000);
  const m = models[model]!;
  const bytes = chunks * m.dims * 4;
  const mb = bytes / 1024 / 1024;
  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-3">
        {models.map((x, i) => (
          <button key={x.name} type="button" onClick={() => setModel(i)} aria-pressed={model === i} className={cn("rounded-xl border p-3 text-left", model === i ? "border-cyan-400/50 bg-cyan-500/10" : "border-white/10 bg-white/[0.02] hover:border-white/20")}>
            <p className="font-mono text-xs text-mist-100">{x.name}</p>
            <p className="mt-1 text-xs text-mist-400">
              {x.dims} dims · {x.where}
            </p>
          </button>
        ))}
      </div>
      <label className="flex items-center gap-3 text-sm text-mist-300">
        Chunks
        <input type="range" min={1000} max={1000000} step={1000} value={chunks} onChange={(e) => setChunks(Number(e.target.value))} className="flex-1 accent-violet-400" aria-label="Number of chunks" />
        <span className="w-20 text-right font-mono text-mist-100">{chunks.toLocaleString()}</span>
      </label>
      <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-4">
        <p className="text-sm text-mist-200">
          Vector storage: <span className="font-mono text-cyan-200">{chunks.toLocaleString()}</span> × <span className="font-mono text-violet-200">{m.dims}</span> dims × 4 bytes ≈{" "}
          <span className="font-mono text-lg text-mist-100">{mb < 1024 ? `${mb.toFixed(0)} MB` : `${(mb / 1024).toFixed(2)} GB`}</span>
        </p>
        <p className="mt-2 text-sm text-mist-300">{m.note}</p>
      </div>
      <p className="text-xs text-mist-400">More dimensions can capture more nuance but cost storage, memory and search time. Always embed queries and documents with the SAME model.</p>
    </div>
  );
}
