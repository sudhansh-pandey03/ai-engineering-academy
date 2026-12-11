"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const rings = [
  { id: "ai", label: "Artificial Intelligence", r: 46, color: "#a78bfa", text: "Any technique that makes computers perform tasks we associate with intelligence. Includes hand-written rules (a keyword spam filter) as well as learning systems." },
  { id: "ml", label: "Machine Learning", r: 35, color: "#60a5fa", text: "Systems that learn patterns from data instead of following hand-written rules. Show it 10,000 labelled emails and it learns what spam looks like." },
  { id: "dl", label: "Deep Learning", r: 24, color: "#22d3ee", text: "Machine learning with many-layered neural networks. They learn their own features from raw data (pixels, characters), which made modern vision and language models possible." },
  { id: "llm", label: "LLMs", r: 13, color: "#5eead4", text: "Deep learning models trained on huge amounts of text to predict the next token. Claude and GPT-style models are LLMs. AI engineers build products on top of them." },
] as const;

type RingId = (typeof rings)[number]["id"];

/** Nested-circle map AI ⊃ ML ⊃ DL ⊃ LLMs (preset "field"), or rules vs learning (preset "learning"). */
export function AiFieldMap({ preset }: { preset: "field" | "learning" }) {
  if (preset === "learning") return <LearningCompare />;
  return <FieldRings />;
}

function FieldRings() {
  const [active, setActive] = useState<RingId>("llm");
  const current = rings.find((r) => r.id === active)!;
  return (
    <div className="grid items-center gap-4 md:grid-cols-2">
      <svg viewBox="0 0 100 100" className="mx-auto w-full max-w-xs" role="group" aria-label="AI field map: select a ring">
        {rings.map((ring, i) => {
          const cy = 50 + (46 - ring.r) * 0.55;
          return (
            <motion.g
              key={ring.id}
              role="button"
              tabIndex={0}
              aria-pressed={active === ring.id}
              aria-label={ring.label}
              onClick={() => setActive(ring.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(ring.id);
                }
              }}
              className="cursor-pointer outline-none"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.12, type: "spring", stiffness: 140 }}
              style={{ transformOrigin: "50px 50px" }}
            >
              <circle cx={50} cy={cy} r={ring.r} fill={ring.color} fillOpacity={active === ring.id ? 0.28 : 0.08} stroke={ring.color} strokeWidth={active === ring.id ? 0.9 : 0.4} />
              <text x={50} y={cy - ring.r + 6} textAnchor="middle" fontSize={3.6} className="fill-mist-100 font-semibold">
                {ring.label}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4" aria-live="polite">
        <p className="font-display font-semibold" style={{ color: current.color }}>
          {current.label}
        </p>
        <p className="mt-2 text-sm text-mist-200">{current.text}</p>
        <p className="mt-3 text-xs text-mist-400">Select a ring to explore. Each field is a subset of the one around it.</p>
      </div>
    </div>
  );
}

const approaches = {
  rules: { label: "Rules", title: "Traditional programming", flow: ["Rules (you write them)", "+ Data", "→ Answers"], text: "You write if/else rules: if 'free money' in email → spam. Precise, but it breaks on every case you didn't imagine." },
  ml: { label: "Machine learning", title: "Machine learning", flow: ["Data", "+ Answers (labels)", "→ Rules (learned)"], text: "You provide examples with correct answers; the algorithm learns the rules. Classic ML still relies on hand-picked features such as word counts." },
  dl: { label: "Deep learning", title: "Deep learning", flow: ["Raw data", "+ Labels / next words", "→ Features AND rules (learned)"], text: "Many-layered neural networks learn their own features from raw text or pixels. They need lots of data and compute, but they scale to language itself." },
} as const;

function LearningCompare() {
  const [mode, setMode] = useState<keyof typeof approaches>("rules");
  const content = approaches[mode];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Approach">
        {(Object.keys(approaches) as (keyof typeof approaches)[]).map((m) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={cn("rounded-lg px-3 py-1.5 text-sm", mode === m ? "bg-violet-500/25 text-violet-100" : "bg-white/5 text-mist-300")}>
            {approaches[m].label}
          </button>
        ))}
      </div>
      <motion.div key={mode} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-white/10 bg-ink-950/70 p-4" aria-live="polite">
        <p className="font-display font-semibold text-mist-100">{content.title}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {content.flow.map((f, i) => (
            <motion.span key={f} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.15 }} className={cn("rounded-lg border px-3 py-2 font-mono text-xs", i === content.flow.length - 1 ? "border-cyan-400/40 text-cyan-200" : "border-white/10 text-mist-200")}>
              {f}
            </motion.span>
          ))}
        </div>
        <p className="mt-3 text-sm text-mist-300">{content.text}</p>
      </motion.div>
    </div>
  );
}
