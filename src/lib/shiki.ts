import { createHighlighter, type Highlighter } from "shiki";

/** Languages used across lesson content. Add here before using a new one in MDX. */
export const supportedLanguages = ["python", "bash", "json", "yaml", "dockerfile", "toml", "ini", "markdown", "text", "http"] as const;
export type CodeLanguage = (typeof supportedLanguages)[number];

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter(): Promise<Highlighter> {
  highlighterPromise ??= createHighlighter({ themes: ["github-dark-default"], langs: supportedLanguages.filter((l) => l !== "text") });
  return highlighterPromise;
}

/** Server-side syntax highlighting; returns HTML with one `.line` span per source line. */
export async function highlight(code: string, lang: CodeLanguage): Promise<string> {
  const highlighter = await getHighlighter();
  return highlighter.codeToHtml(code.replace(/^\n+|\s+$/g, ""), { lang, theme: "github-dark-default" });
}
