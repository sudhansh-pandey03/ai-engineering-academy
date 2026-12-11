"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

/**
 * Educational tokenizer simulation. Real tokenizers (e.g. BPE) learn sub-word
 * pieces from data; this splits words into plausible pieces so learners see the
 * idea: common words are one token, rare or long words become several.
 */
const common = new Set(["the", "a", "an", "is", "of", "to", "and", "in", "what", "how", "do", "does", "new", "get", "many", "days", "our", "for", "it", "we", "you", "policy", "hello", "world", "ai", "model", "data", "text", "token", "tokens", "learn", "about", "with"]);
const suffixes = ["ization", "ation", "ing", "ness", "ment", "able", "ed", "er", "ly", "s"];

function splitWord(word: string): string[] {
  const lower = word.toLowerCase();
  if (word.length <= 4 || common.has(lower)) return [word];
  for (const suf of suffixes) {
    if (lower.endsWith(suf) && word.length - suf.length >= 3) {
      return [...splitWord(word.slice(0, word.length - suf.length)), word.slice(word.length - suf.length)];
    }
  }
  const pieces: string[] = [];
  for (let i = 0; i < word.length; i += 5) pieces.push(word.slice(i, i + 5));
  return pieces;
}

export function simulateTokens(text: string): string[] {
  const parts = text.match(/\s*[A-Za-z]+|\s*\d{1,3}|\s*[^\sA-Za-z\d]/g) ?? [];
  return parts.flatMap((p) => {
    const lead = p.match(/^\s*/)?.[0] ?? "";
    const core = p.slice(lead.length);
    if (/^[A-Za-z]+$/.test(core)) return splitWord(core).map((piece, i) => (i === 0 ? lead + piece : piece));
    return [p];
  });
}

function tokenId(token: string): number {
  let h = 2166136261;
  for (const ch of token) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return Math.abs(h) % 100000;
}

const palette = ["bg-violet-500/25 border-violet-400/40", "bg-blue-500/25 border-blue-400/40", "bg-cyan-500/25 border-cyan-400/40", "bg-teal-500/25 border-teal-400/40", "bg-fuchsia-500/20 border-fuchsia-400/40"];

export function TokenFlow() {
  const [text, setText] = useState("How many vacation days do new employees get?");
  const [showIds, setShowIds] = useState(false);
  const tokens = useMemo(() => simulateTokens(text), [text]);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-xs text-mist-400">Type any text to tokenise it:</span>
        <input
          value={text}
          maxLength={160}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-ink-950/70 px-3 py-2.5 font-mono text-sm text-mist-100 focus:border-cyan-400/50 focus:outline-none"
        />
      </label>
      <div className="min-h-16 rounded-xl border border-white/[0.06] bg-ink-950/70 p-3" aria-live="polite">
        <div className="flex flex-wrap gap-1">
          <AnimatePresence initial={false}>
            {tokens.map((t, i) => (
              <motion.span
                key={`${i}-${t}`}
                layout
                initial={{ opacity: 0, y: -8, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2, delay: Math.min(i * 0.02, 0.3) }}
                className={`rounded-md border px-1.5 py-0.5 font-mono text-xs text-mist-100 ${palette[i % palette.length]}`}
              >
                {showIds ? tokenId(t) : t.replace(/ /g, "·")}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <span className="text-mist-300">
          <span className="font-mono text-cyan-300">{tokens.length}</span> tokens
        </span>
        <span className="text-mist-300">
          <span className="font-mono text-violet-300">{words}</span> words
        </span>
        <span className="text-mist-300">
          <span className="font-mono text-mist-100">{text.length}</span> characters
        </span>
        <label className="flex cursor-pointer items-center gap-2 text-xs text-mist-300 sm:ml-auto">
          <input type="checkbox" checked={showIds} onChange={(e) => setShowIds(e.target.checked)} className="accent-cyan-400" />
          Show token IDs (what the model actually receives)
        </label>
      </div>
      <p className="text-xs text-mist-400">
        Simulation for learning: real tokenizers learn their vocabulary from data, so exact splits and IDs differ per model. The pattern holds: common words are one token, rare
        words split into pieces, and “·” marks a leading space that belongs to the token.
      </p>
    </div>
  );
}
