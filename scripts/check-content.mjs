#!/usr/bin/env node
/**
 * Content integrity check. Verifies that:
 *  - every lesson in src/data/lessons.ts has an MDX file in its phase folder,
 *  - no MDX file exists without a curriculum entry,
 *  - frontmatter (title, phase, order, duration) matches the curriculum data,
 *  - every lesson contains all 12 structural sections, and its knowledge check
 *    and code walkthrough are present.
 * Run with: npm run content:check
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { lessons } = await import(join(root, "src/data/lessons.ts").replace(/\\/g, "/").replace(/^([A-Za-z]):/, "file:///$1:"));
const { phases } = await import(join(root, "src/data/phases.ts").replace(/\\/g, "/").replace(/^([A-Za-z]):/, "file:///$1:"));

const required = ["<What>", "<Why>", "<Analogy", "<Technical>", "<Visual", "<Architecture", "<CodeSection>", "<CodeWalkthrough", "<Practice>", "<Mistakes", "<KnowledgeCheck", "<Integration>"];
const errors = [];

function frontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const get = (key) => match[1].match(new RegExp(`^${key}:\\s*"?(.*?)"?\\s*$`, "m"))?.[1];
  return { title: get("title"), phase: get("phase"), order: Number(get("order")), duration: Number(get("duration")), hasObjectives: /^objectives:\s*$/m.test(match[1]), milestone: get("milestone") };
}

const slugs = new Set();
for (const lesson of lessons) {
  if (slugs.has(lesson.slug)) errors.push(`Duplicate slug: ${lesson.slug}`);
  slugs.add(lesson.slug);
  const phase = phases.find((p) => p.id === lesson.phaseId);
  const file = join(root, "content/lessons", phase.contentDir, `${lesson.slug}.mdx`);
  if (!existsSync(file)) {
    errors.push(`Missing MDX: ${phase.contentDir}/${lesson.slug}.mdx`);
    continue;
  }
  const source = readFileSync(file, "utf8");
  const fm = frontmatter(source);
  if (!fm) {
    errors.push(`${lesson.slug}: missing frontmatter`);
    continue;
  }
  if (fm.title !== lesson.title) errors.push(`${lesson.slug}: title "${fm.title}" ≠ data "${lesson.title}"`);
  if (fm.phase !== lesson.phaseId) errors.push(`${lesson.slug}: phase ${fm.phase} ≠ ${lesson.phaseId}`);
  if (fm.order !== lesson.order) errors.push(`${lesson.slug}: order ${fm.order} ≠ ${lesson.order}`);
  if (fm.duration !== lesson.duration) errors.push(`${lesson.slug}: duration ${fm.duration} ≠ ${lesson.duration}`);
  if (!fm.hasObjectives) errors.push(`${lesson.slug}: frontmatter has no objectives list`);
  if (fm.milestone !== phase.milestone.title) errors.push(`${lesson.slug}: milestone "${fm.milestone}" ≠ "${phase.milestone.title}"`);
  for (const tag of required) if (!source.includes(tag)) errors.push(`${lesson.slug}: missing section ${tag}`);
  const questions = (source.match(/\bq:\s*"/g) ?? []).length;
  if (questions < 3) errors.push(`${lesson.slug}: knowledge check needs at least 3 questions (found ${questions})`);
  if (/code=\{`/.test(source)) errors.push(`${lesson.slug}: use code={String.raw\`...\`} so backslashes survive`);
  for (const block of source.matchAll(/<CodeWalkthrough[\s\S]*?code=\{String\.raw`([\s\S]*?)`\}([\s\S]*?)\/>/g)) {
    const lineCount = block[1].split("\n").length;
    for (const range of block[2].matchAll(/lines:\s*"(\d+)(?:-(\d+))?"/g)) {
      const end = Number(range[2] ?? range[1]);
      if (end > lineCount || Number(range[1]) < 1) {
        errors.push(`${lesson.slug}: walkthrough step "${range[0]}" is outside the ${lineCount}-line code block`);
      }
    }
  }
  if (/^\|.*\|\s*$/m.test(source.replace(/String\.raw`[\s\S]*?`/g, ""))) {
    errors.push(`${lesson.slug}: Markdown tables need remark-gfm, which is not enabled; use a list instead`);
  }
}

for (const phase of phases) {
  const dir = join(root, "content/lessons", phase.contentDir);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir)) {
    if (f.endsWith(".mdx") && !slugs.has(f.replace(/\.mdx$/, ""))) errors.push(`Orphan MDX without curriculum entry: ${phase.contentDir}/${f}`);
  }
}

if (errors.length) {
  console.error(`✗ Content check failed (${errors.length} problem${errors.length === 1 ? "" : "s"}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ Content check passed: ${lessons.length} lessons across ${phases.length} phases.`);
