# Product Requirements: AI Engineering Academy

## Vision

**"Become an AI Engineer by Building AI."** This is a free, public learning platform that takes a learner from their first API call to a production-grade AI system. Every concept is taught by building one real application: the **AI Knowledge Assistant**. It is a FastAPI service that ingests documents, answers questions with citations (RAG), runs a bounded tool-using agent, and ships with guardrails, evals, observability and a deployment pipeline.

## Audience

- Developers with basic programming exposure who want to become AI engineers.
- Self-taught learners who want one coherent project instead of disconnected tutorials.
- Engineers from other fields moving into applied AI.

## Principles

1. **One project, built incrementally.** Each lesson adds or changes a specific file in the capstone.
2. **Understand before use.** Every lesson follows the same 12 sections, from "what" and "why" to code, mistakes and a knowledge check.
3. **No unexplained code.** Every code walkthrough explains every line range.
4. **Honest UI.** There are no fake completions, no fake AI calls, and no claims of syncing.

## Scope

### In scope

- **Landing page:** hero, learning-path preview, simulated project preview, a capstone visualization that assembles as the learner progresses, and a CTA.
  - Start Learning → the first lesson.
  - View Curriculum → `/roadmap`.
- **Roadmap (`/roadmap`):** 8 phases, 83 lessons, progress per phase, milestones, resume, and reset with confirmation.
- **Lesson engine (`/learn/[slug]`):**
  - MDX lessons with the 12 sections.
  - Animated visuals and a capstone architecture diagram highlighting the current component.
  - Shiki code walkthroughs, practice tasks, common mistakes, and a knowledge check.
  - Project integration, and mark-complete with prev/next navigation.
- **Capstone (`/project`):** evolving architecture diagram, milestones, a codebase tree that grows with completed lessons, and a final showcase unlocked at 100%.
- **Progress:** stored in `localStorage` only. The learner can resume where they left off. Stored data is sanitised and versioned. Progress syncs across tabs, and there is an in-memory fallback when storage is blocked.
- **States:** loading, empty (no progress yet), error boundary, 404 for unknown routes and lesson slugs.

### Out of scope (non-goals)

- Accounts, login, signup or any authentication.
- A backend, a database or cross-device sync.
- Live AI calls from the website. All AI interactions on the site are labelled simulations. Learners make real API calls in their own capstone with their own key.
- Payments, analytics or tracking.

## Functional requirements

| ID | Requirement |
|---|---|
| F1 | The hero shows the headline "Become an AI Engineer by Building AI." and the supporting copy. There are no login buttons. |
| F2 | Every lesson renders all 12 sections, in this order: What, Why, Analogy, Technical, Visual, Architecture, Code walkthrough, Practice, Mistakes, Knowledge check, Project integration, Mark complete. |
| F3 | A lesson can be marked complete only after its knowledge check is passed (≥ 60%). Completion can be undone. |
| F4 | A phase milestone is complete **only** when every lesson in that phase is complete. An architecture node is complete only when every lesson mapped to it is complete. |
| F5 | "Resume" opens the next incomplete lesson, or the last visited lesson when everything is complete. |
| F6 | Reset requires an explicit confirmation dialog and clears all progress. |
| F7 | The site explains that progress lives in this browser, that clearing site data erases it, and that it does not sync across devices. |
| F8 | Animations respect `prefers-reduced-motion`. |
| F9 | Pages do not scroll horizontally at 320px width or wider. |
| F10 | Unknown lesson slugs return the 404 page. |

## Non-functional requirements

- **Performance:** every route is statically generated. Shiki highlighting runs at build time on the server. Client JavaScript is limited to interactive pieces.
- **Accessibility:** keyboard reachable controls, focus visible, semantic landmarks, labelled progress and visuals (see `DESIGN_SYSTEM.md`).
- **Security:** no secrets in the client. The site needs no environment variables (`NEXT_PUBLIC_SITE_URL` is optional). It has no third-party scripts.
- **Deployability:** `next build` succeeds with zero configuration on Vercel.

## Definition of Done

- [x] All 83 lessons exist, pass `npm run content:check`, and render with all 12 sections.
- [x] Landing, roadmap, lesson, project and not-found pages work, with no dead buttons.
- [x] Progress persists, resumes, resets with confirmation, and never shows fake completion (unit tested).
- [x] The capstone visualization evolves with progress.
- [x] Reduced motion is respected and there is no horizontal overflow on mobile.
- [x] `npm run typecheck`, `npm run lint`, `npm test` and `npm run build` pass.
- [x] Docs are up to date: README, PROJECT_FILE_MAP, PRODUCT_REQUIREMENTS, CURRICULUM, DESIGN_SYSTEM.
