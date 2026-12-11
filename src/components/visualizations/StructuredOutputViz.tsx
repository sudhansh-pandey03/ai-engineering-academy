"use client";

import { AnimatePresence, motion } from "motion/react";
import { StepControls } from "./StepControls";
import { useStepper } from "./useStepper";
import { cn } from "@/lib/utils";

interface Frame {
  title: string;
  output: string;
  status: "neutral" | "ok" | "error";
  note: string;
}

const schemaFrames: Frame[] = [
  { title: "Free-text output", status: "error", output: "Sure! New hires get 20 days of vacation. You might also want\nto ask about sick leave. Confidence: pretty high :)", note: "Prose is great for humans but terrible for code: where is the answer? What is the confidence as a number?" },
  { title: "The schema (contract)", status: "neutral", output: 'class AssistantAnswer(BaseModel):\n    answer: str\n    confidence: float  # 0.0 – 1.0\n    follow_ups: list[str]', note: "A Pydantic model defines exactly which fields exist and their types. It becomes a JSON Schema the API can enforce." },
  { title: "Structured output", status: "ok", output: '{\n  "answer": "New hires receive 20 days of paid leave.",\n  "confidence": 0.92,\n  "follow_ups": ["How does sick leave work?"]\n}', note: "With structured outputs, the response is constrained to the schema: always valid JSON with the right fields." },
  { title: "Typed object in your code", status: "ok", output: "result.answer        # str\nresult.confidence    # 0.92\nresult.follow_ups[0] # 'How does sick leave work?'", note: "Parsed into a typed object, the rest of your application can rely on it, with editor autocomplete and type checks." },
];

const repairFrames: Frame[] = [
  { title: "Model output arrives", status: "neutral", output: '```json\n{"answer": "20 days", "confidence": "high"}\n```', note: "Without schema enforcement, models sometimes wrap JSON in markdown fences or use the wrong types." },
  { title: "Parse", status: "error", output: "json.loads(text)\n→ JSONDecodeError: Expecting value: line 1 column 1", note: "Never assume raw output parses. Catch the error instead of crashing the request." },
  { title: "Validate", status: "error", output: "AssistantAnswer.model_validate(data)\n→ confidence: Input should be a valid number", note: "Even valid JSON can break your contract. Validation catches wrong types and missing fields." },
  { title: "Retry with the error", status: "neutral", output: 'Your previous reply failed validation:\n"confidence: Input should be a valid number".\nReturn only valid JSON matching the schema.', note: "One retry that includes the validation error usually fixes it. Bound it to 1–2 attempts." },
  { title: "Prefer prevention", status: "ok", output: 'client.messages.parse(..., output_format=AssistantAnswer)\n→ result.parsed_output.confidence == 0.9', note: "Best fix: use the API's structured-output support so invalid output can't happen. Keep validation as a safety net." },
];

/** Steps from free text to validated, typed output (preset "schema") or through parse/validate/retry (preset "repair"). */
export function StructuredOutputViz({ preset }: { preset: "schema" | "repair" }) {
  const frames = preset === "schema" ? schemaFrames : repairFrames;
  const { step, setStep, playing, togglePlay, next, prev, reset } = useStepper(frames.length, 2800);
  const frame = frames[step]!;
  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        <motion.div key={`${preset}-${step}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }} className={cn("rounded-xl border p-4", frame.status === "ok" ? "border-emerald-400/30 bg-emerald-500/[0.05]" : frame.status === "error" ? "border-rose-400/30 bg-rose-500/[0.06]" : "border-white/10 bg-ink-950/70")}>
          <p className="text-sm font-semibold text-mist-100">{frame.title}</p>
          <pre className="mt-2 overflow-x-auto whitespace-pre font-mono text-[0.78rem] leading-5 text-mist-200">{frame.output}</pre>
        </motion.div>
      </AnimatePresence>
      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-mist-200" aria-live="polite">
        {frame.note}
      </p>
      <StepControls step={step} count={frames.length} playing={playing} onPrev={prev} onNext={next} onTogglePlay={togglePlay} onReset={reset} onSelect={setStep} />
    </div>
  );
}
