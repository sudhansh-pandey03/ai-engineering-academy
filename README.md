# AI Engineering Academy

**Become an AI Engineer by Building AI.** This is a free learning platform that goes from your first API call to production-grade AI systems. You learn every concept by building one real application, the **AI Knowledge Assistant**.

- 8 phases, 83 lessons, each with the same 12-section structure.
- Interactive visualizations, line-by-line code walkthroughs, knowledge checks.
- A capstone architecture that assembles itself as you complete lessons.
- No accounts. No tracking. Progress lives in your browser.

## Tech stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict), Tailwind CSS v4, Motion, MDX (`@next/mdx`), Shiki, Lucide icons, Vitest.

| Dependency | Why it is here |
|---|---|
| `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx` | Lessons are authored in MDX |
| `remark-frontmatter`, `remark-mdx-frontmatter` | Parse lesson YAML frontmatter and export it from each MDX file |
| `shiki` | Build-time syntax highlighting for code walkthroughs |
| `motion` | Animations (respecting reduced motion) |
| `lucide-react` | Icons |
| `tailwindcss`, `@tailwindcss/postcss` | Styling |
| `vitest` | Unit tests for progress and navigation logic |
| `eslint`, `eslint-config-next`, `typescript`, `@types/*` | Linting and type checking |

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

The site needs **no environment variables and no API keys**. `.env.example` documents one optional variable, `NEXT_PUBLIC_SITE_URL`, used for metadata.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (all 89 pages are statically generated) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest unit tests |
| `npm run content:check` | Validate every lesson (frontmatter, 12 sections, quizzes, code line ranges) |
| `npm run check` | Content check, typecheck, lint and tests |

## Deploying

The site is fully static and deploys to Vercel with zero configuration:

1. Push the repository to GitHub.
2. Import it in Vercel. The framework (Next.js) is detected automatically.
3. Optionally set `NEXT_PUBLIC_SITE_URL` to your domain.

Any host that runs `next build` and `next start` works too.

## How progress works

- Progress (completed lessons, quiz scores, last visited lesson) is saved in your browser's **localStorage** under `ai-engineering-academy:progress`.
- **Clearing your browser data, or using a private window, erases it.** It does not sync across devices or browsers.
- A lesson can be marked complete only after you pass its knowledge check. Milestones complete only when every lesson in the phase is complete.
- If storage is blocked, the site still works for the current visit and tells you progress will not be saved.
- **Reset progress** is available on the Roadmap and Project pages, behind a confirmation dialog.

## About the AI on this site

This website makes **no AI calls**. The assistant preview on the home page and the visualizations are clearly labelled simulations. You make real API calls in your own capstone project, with your own Anthropic API key, following the lessons.

## Project structure

```
src/app/              routes: /, /roadmap, /learn/[lessonSlug], /project, not-found
src/components/       layout, landing, roadmap, lesson, project, visualizations, ui
src/data/             lessons, phases, capstone architecture, visual flow data
src/lib/              lesson navigation, progress logic + storage, Shiki
content/lessons/      83 MDX lessons in 8 phase folders
tests/                Vitest unit tests
docs/                 file map, requirements, curriculum, design system
```

See [docs/PROJECT_FILE_MAP.md](docs/PROJECT_FILE_MAP.md) for every file, and [docs/CURRICULUM.md](docs/CURRICULUM.md) for how to write lessons.
