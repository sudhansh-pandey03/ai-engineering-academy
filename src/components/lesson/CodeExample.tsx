import { FileCode2 } from "lucide-react";
import { highlight, type CodeLanguage } from "@/lib/shiki";
import { CodeWalkthroughClient, type WalkthroughStep } from "./CodeWalkthroughClient";

interface CodeProps {
  code: string;
  lang?: CodeLanguage;
  filename?: string;
}

/** Highlighted code block (server component). Use for short snippets that are explained in surrounding prose. */
export async function Code({ code, lang = "python", filename }: CodeProps) {
  const html = await highlight(code, lang);
  return (
    <figure className="not-prose my-5 overflow-hidden rounded-xl border border-white/10 bg-ink-900">
      {filename && (
        <figcaption className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2 font-mono text-xs text-mist-400">
          <FileCode2 className="size-3.5" aria-hidden /> {filename}
        </figcaption>
      )}
      <div className="shiki-block" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}

interface CodeWalkthroughProps extends CodeProps {
  /** Explanations tied to line ranges, e.g. { lines: "3-5", text: "…" }. */
  steps: WalkthroughStep[];
}

/** Code with a step-by-step, line-highlighted explanation (section 7 of every lesson). */
export async function CodeWalkthrough({ code, lang = "python", filename, steps }: CodeWalkthroughProps) {
  const html = await highlight(code, lang);
  return <CodeWalkthroughClient html={html} filename={filename} steps={steps} />;
}
