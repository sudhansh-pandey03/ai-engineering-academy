"use client";

import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { StepControls } from "./StepControls";
import { useStepper } from "./useStepper";

interface TraceStep {
  line: number;
  vars: Record<string, string>;
  output?: string;
  note: string;
}

interface Program {
  code: string[];
  steps: TraceStep[];
}

const programs: Record<"variables" | "collections" | "functions", Program> = {
  variables: {
    code: ['name = "Knowledge Assistant"', "version = 1", "is_ready = False", 'print(f"{name} v{version}")', "version = version + 1", "is_ready = True"],
    steps: [
      { line: 1, vars: { name: '"Knowledge Assistant"' }, note: "Python runs top to bottom. A variable is a name pointing at a value; this one is a str." },
      { line: 2, vars: { name: '"Knowledge Assistant"', version: "1" }, note: "version holds an int. Python infers the type from the value; no declaration needed." },
      { line: 3, vars: { name: '"Knowledge Assistant"', version: "1", is_ready: "False" }, note: "Booleans are True or False (capitalised)." },
      { line: 4, vars: { name: '"Knowledge Assistant"', version: "1", is_ready: "False" }, output: "Knowledge Assistant v1", note: "An f-string inserts variable values into text. print() writes to the terminal." },
      { line: 5, vars: { name: '"Knowledge Assistant"', version: "2", is_ready: "False" }, note: "The right side is evaluated first (1 + 1), then the name is re-pointed at the new value 2." },
      { line: 6, vars: { name: '"Knowledge Assistant"', version: "2", is_ready: "True" }, note: "Variables can be reassigned at any time. The program ends after the last line." },
    ],
  },
  collections: {
    code: ["docs = []", 'doc = {"id": "d1", "title": "Handbook", "pages": 12}', "docs.append(doc)", 'docs.append({"id": "d2", "title": "FAQ", "pages": 3})', 'titles = [d["title"] for d in docs]', 'total = sum(d["pages"] for d in docs)'],
    steps: [
      { line: 1, vars: { docs: "[]" }, note: "A list is an ordered collection. We start with an empty list of documents." },
      { line: 2, vars: { docs: "[]", doc: '{id: "d1", title: "Handbook", pages: 12}' }, note: "A dict maps keys to values, perfect for one record with named fields." },
      { line: 3, vars: { docs: "[{d1…}]", doc: '{id: "d1", …}' }, note: ".append() adds the dict to the end of the list. The list now holds one document." },
      { line: 4, vars: { docs: "[{d1…}, {d2…}]", doc: '{id: "d1", …}' }, note: "Lists can hold many dicts: this is exactly how JSON arrays of objects look in Python." },
      { line: 5, vars: { docs: "[{d1…}, {d2…}]", titles: '["Handbook", "FAQ"]' }, note: 'A list comprehension builds a new list by looping: for each d in docs, take d["title"].' },
      { line: 6, vars: { docs: "[{d1…}, {d2…}]", titles: '["Handbook", "FAQ"]', total: "15" }, note: "sum() over a generator adds up the pages: 12 + 3 = 15." },
    ],
  },
  functions: {
    code: ["class Document:", "    def __init__(self, title, text):", "        self.title = title", "        self.text = text", "    def word_count(self):", "        return len(self.text.split())", "", 'doc = Document("FAQ", "How do refunds work")', "n = doc.word_count()"],
    steps: [
      { line: 1, vars: {}, note: "class defines a blueprint. Nothing runs yet; Python just remembers the definition." },
      { line: 8, vars: {}, note: "Calling Document(...) creates an object and automatically runs __init__ with the arguments." },
      { line: 3, vars: { "self.title": '"FAQ"' }, note: "self is the new object. Assigning self.title stores data ON the object (an attribute)." },
      { line: 4, vars: { "self.title": '"FAQ"', "self.text": '"How do refunds work"' }, note: "Each Document object carries its own title and text." },
      { line: 8, vars: { doc: "<Document FAQ>" }, note: "__init__ finishes and the new object is assigned to doc." },
      { line: 6, vars: { doc: "<Document FAQ>" }, note: "doc.word_count() runs the method with self = doc. split() makes a list of 4 words; len() counts them." },
      { line: 9, vars: { doc: "<Document FAQ>", n: "4" }, note: "The return value 4 comes back to the caller and is stored in n." },
    ],
  },
};

/** Steps through a tiny Python program, showing the current line, variables and output. */
export function ProgramTracer({ program }: { program: keyof typeof programs }) {
  const { code, steps } = programs[program];
  const { step, setStep, playing, togglePlay, next, prev, reset } = useStepper(steps.length, 2400);
  const current = steps[step]!;
  const output = steps.slice(0, step + 1).flatMap((s) => (s.output ? [s.output] : []));

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <pre className="overflow-x-auto rounded-xl border border-white/[0.06] bg-ink-950/70 p-3 font-mono text-[0.78rem] leading-6" aria-label="Program">
          {code.map((line, i) => (
            <div key={i} className={cn("relative rounded px-2 transition-colors", current.line === i + 1 ? "bg-violet-500/20 text-mist-100" : "text-mist-300")}>
              <span className="mr-3 inline-block w-4 select-none text-right text-mist-400/50">{i + 1}</span>
              {line || " "}
              {current.line === i + 1 && <motion.span layoutId={`tracer-${program}`} className="absolute -left-1 top-1/2 h-4 w-1 -translate-y-1/2 rounded bg-cyan-300" />}
            </div>
          ))}
        </pre>
        <div className="space-y-3">
          <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-3">
            <p className="mb-2 font-mono text-[0.68rem] uppercase tracking-widest text-mist-400">Variables</p>
            {Object.keys(current.vars).length === 0 ? (
              <p className="font-mono text-xs text-mist-400">(none yet)</p>
            ) : (
              <ul className="space-y-1 font-mono text-xs">
                <AnimatePresence initial={false}>
                  {Object.entries(current.vars).map(([k, v]) => (
                    <motion.li key={k} layout initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex gap-2">
                      <span className="text-violet-300">{k}</span>
                      <span className="text-mist-400">=</span>
                      <motion.span key={v} initial={{ color: "#67e8f9" }} animate={{ color: "#cdd3e6" }} transition={{ duration: 1 }} className="break-all">
                        {v}
                      </motion.span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
          <div className="rounded-xl border border-white/[0.06] bg-ink-950/70 p-3">
            <p className="mb-2 font-mono text-[0.68rem] uppercase tracking-widest text-mist-400">Terminal output</p>
            <p className="min-h-5 whitespace-pre font-mono text-xs text-emerald-300">{output.length ? output.join("\n") : "$ "}</p>
          </div>
        </div>
      </div>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200" aria-live="polite">
        <span className="mr-2 font-mono text-xs text-cyan-300">line {current.line}</span>
        {current.note}
      </p>
      <StepControls step={step} count={steps.length} playing={playing} onPrev={prev} onNext={next} onTogglePlay={togglePlay} onReset={reset} onSelect={setStep} />
    </div>
  );
}
