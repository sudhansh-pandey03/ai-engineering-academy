# Design System

A dark, calm, "engineering console" look: deep ink backgrounds, glass surfaces, and a violet → blue → cyan brand gradient. All tokens live in `src/app/globals.css` (`@theme`, Tailwind v4). There is no `tailwind.config.ts`.

## Colour

| Token | Value | Use |
|---|---|---|
| `ink-950` | `#05070f` | Page background |
| `ink-900` / `ink-850` | `#0a0e1a` / `#0e1322` | Code blocks, cards, dialogs |
| `ink-800` / `700` / `600` | `#131a2c` / `#1c2540` / `#2a3558` | Raised surfaces, borders, tracks |
| `mist-100` | `#e8ebf5` | Headings, emphasis |
| `mist-200` | `#cdd3e6` | Body text |
| `mist-300` / `mist-400` | `#aab3cf` / `#8b95b5` | Secondary and tertiary text (`mist-400` only at ≥ 12px on ink backgrounds) |
| `brand-violet` / `brand-blue` / `brand-cyan` | `#8b5cf6` / `#3b82f6` / `#22d3ee` | Brand gradient, focus ring (cyan) |

**Phase accents** (`src/config/site.ts` → `phaseAccents`): violet, indigo, blue, cyan, teal, emerald, amber, rose, one per phase in that order. Class strings are written out in full so Tailwind detects them.

**Build states** (architecture diagram, lesson nodes): locked = muted `ink-600`/`mist-400`; in-progress = amber; complete = emerald. State is always also shown by icon or text, never by colour alone.

## Typography

- **Display:** Space Grotesk (`font-display`), used for `h1`–`h4`, tight tracking.
- **Body:** Inter (`font-sans`).
- **Code:** JetBrains Mono (`font-mono`).
- Fonts load through `next/font` with `display: swap`.
- Hero headline scales from `text-4xl` to `text-7xl`. Section headings use `SectionHeading` (eyebrow, title, description).

## Surfaces and utilities

- `.glass`: 8% white border, `ink-850/70`, backdrop blur. Used for cards, header and dialogs.
- `.glow-border`: violet ring plus soft shadow, for featured cards.
- `.text-gradient`: brand gradient text, used sparingly (hero, key numbers).
- `.grid-bg`: faint engineering grid behind hero sections.
- `.lesson-prose`: typography for MDX lesson bodies.
- `.shiki-block`: highlighted code with line numbers and walkthrough focus (`data-focus`, `.is-focused`).

## Components (`src/components/ui`)

- **Button / ButtonLink:** variants `primary` (gradient), `secondary` (glass), `ghost`, `danger`; sizes `sm` (h-9), `md` (h-11), `lg` (h-13). Use `ButtonLink` for navigation, so there are no buttons that only push a route.
- **Card:** glass surface with rounded-2xl corners.
- **Badge:** small pill for status and labels.
- **ProgressBar:** `role="progressbar"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`.
- **ProgressRing:** circular progress with an accessible label.
- **SectionHeading:** eyebrow + `h2` + description.

## Layout

- `PageContainer`: `max-w-7xl` with responsive gutters (`px-4 sm:px-6 lg:px-8`).
- Lessons: content column plus a sticky sidebar from `lg` up. Below that, the sidebar collapses under the header.
- `body` has `overflow-x: hidden` as a safety net. Code blocks, the diagram and tables scroll inside their own container (`overflow-x-auto`), so the page never scrolls sideways on mobile.

## Motion

- Uses the `motion` library (`motion/react`). `Providers` sets `MotionConfig reducedMotion="user"`.
- CSS animations and transitions are collapsed to near zero under `prefers-reduced-motion: reduce`.
- Step-based visualizations (`useStepper`) never auto-play when reduced motion is on. The user steps manually.
- Durations are 150–400 ms for UI and 600–900 ms for diagram reveals. Easing is ease-out.
- Motion explains something: a flow, a state change or progress. It is never decorative loops on content.

## Accessibility

- There is a skip link to `#main`, and a visible cyan focus ring (`:focus-visible`).
- Use semantic landmarks (`header`, `main`, `nav`, `footer`) and one `h1` per page.
- Dialogs use native `<dialog>`, which gives focus trap and Esc to close. The mobile menu closes on Esc.
- Each quiz question is a `fieldset` with a `legend` and native radio inputs. The result is announced through `aria-live`. Correct and incorrect marks carry text labels.
- Decorative SVG layers are `aria-hidden`. Step-based visuals describe their current step in a text caption (`aria-live="polite"`), and step controls are labelled tabs. Static diagrams have `role="img"` with an `aria-label`.
- Colour contrast: body text (`mist-200` on `ink-950`) exceeds WCAG AA.

## Honesty rules (UI copy)

- Any AI output shown on the site is labelled **simulation** or **preview**. The site makes no AI calls.
- Progress copy says it is stored **in this browser**, that clearing site data erases it, and that it does not sync across devices.
- Completion and milestone states come only from `progress-utils` derivations, never from hard-coded flags.
