# CLAUDE.md

Setup, scripts and project structure are in @README.md. Unfinished work, open decisions and known bugs are in `docs/STATUS.md`; read it before starting and update it in the same change.

## Workflow

- Always work on a branch and open a pull request. Never push to `main`. (`gh pr create` fails in cloud sessions; use `gh api repos/mariomoosh01/serenashoots/pulls`.)
- A change is done when `npm run check` passes (lint, tests, type-check, build) and the affected pages have been looked at in a browser at desktop width and about 390px.
- **Ask before** changing any site text, and before changing colours or fonts.

## Design

- Match the original design exactly. Do not improve or "fix" how anything looks, including visual bugs in the original: record them in `docs/STATUS.md` and report them instead.
- Site copy is Serena's own. Do not reword it or invent text or images for placeholders.

## Components

- Keep components small and pure. No side effects, `new Date()` or `Math.random()` in a render body.
- Favour composition (`children`, component props) over passing props down through layers.
- Extract reusable logic into custom hooks (`useSomething`).
- One component per file. As the app grows, organise by feature (`src/features/<name>/` holding its components, hooks, styles and tests) rather than by file type.
- Routes and shared links live in `src/data/site.ts`; never hard-code a path or social URL. Internal navigation uses `<Link>`, including hash links. `ScrollManager` owns scrolling.
- Section `id`s are link targets for the nav and footer. Do not rename them.

## Types and linting

- TypeScript is strict. No `any`, no `@ts-ignore` or `@ts-expect-error`, no non-null `!` beyond the root mount.
- Do not disable a lint rule to get a change through. Lint warnings fail the build.
- Use `import type` for types. No enums or constructor parameter properties (`erasableSyntaxOnly`).

## State and data

- Keep state in the component that needs it. Lift it only to the closest common parent when siblings must share it.
- Derive values during render. Do not mirror props or state into another `useState` kept in step with `useEffect`.
- Use a lazy initialiser for expensive initial state: `useState(() => parse())`.
- The site has no server data today. If it gains any, use TanStack Query rather than `useEffect` fetch chains, keep global UI state separate (Context or Zustand), and fetch independent data in parallel or at route level so there are no request waterfalls.

## Performance

- Lazy-load heavy secondary routes, modals and charts with `React.lazy` and `<Suspense>`.
- Virtualise lists of hundreds of rows (TanStack Virtual).
- No blanket `useMemo` or `useCallback`. The React Compiler is not enabled here, so profile first and memoise only a measured bottleneck.

## Reliability and testing

- Wrap critical sections in an error boundary so one failure does not blank the page.
- Tests use Vitest and React Testing Library, in `*.test.tsx` beside the code. Test what a visitor sees and does: query by role and visible text, never component internals or class names.
- New behaviour (navigation, toggles, forms) ships with a test.

## Styling

- Component styles go in a CSS Module beside the component (`Header.tsx` + `Header.module.css`), with camelCase class names, joined with `cx()` from `src/lib/cx.ts`.
- Global CSS is only `src/styles/`: `tokens.css` (custom properties), `base.css` (element defaults), `utilities.css` (shared classes: `wrap`, `display`, `tag`, `btn*`, `section-head`, `band-*`, `on-dark`). Use those by plain name; to adjust one inside a module write `.parent :global(.tag)`.
- `legacy.css` holds the original rules for sections not ported yet. When porting a section, move its rules into the new module and delete them there. Never add to it.
- A component is sized by its parent: accept a `className` prop (as `PhotoSlot` does) rather than reaching into another component's classes.
- Colours come from the tokens. Do not add hex values for anything they cover; they are what makes the dark scheme work.
- Specificity is load-bearing. Several original rules win only because of their selector shape (`html body header .ddMenu a`), so keep a rule's selector shape when moving it, and prove the result with before/after screenshots that are pixel-identical at 1280, 760 and 390px in light and dark.
- `base.css` gives every `<section>` 92px vertical padding; use a `<div>` for full-bleed strips that should not have it.
- The header logo is positioned from the `--topbar-h` property that `Header.tsx` measures at runtime. Check top bar or logo changes at all widths, scrolled and unscrolled.

## Security

- Never use `dangerouslySetInnerHTML`. React escapes text in JSX; keep it that way.
- Never put external or user-supplied values into `href`, `src` or `style` without validating them (`javascript:` URLs are the usual hole).
- Production sends a strict Content-Security-Policy from `netlify.toml`. A new external origin (font, image, script, embed, API) must be added there or it will work locally and be blocked when deployed. No inline `<script>` or `<style>` in `index.html`.

## Deployment

Netlify, configured in `netlify.toml`: runs `npm run check`, publishes `dist/`, rewrites unknown paths to `index.html`, and sets security and cache headers.
