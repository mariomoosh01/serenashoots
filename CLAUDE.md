# CLAUDE.md

Setup, scripts and project structure are in @README.md. This file only covers what is not obvious from the code.

## Before finishing a change

- `npm run build` and `npm run lint` must both pass with no warnings.
- There are no tests. Check affected pages in a browser at desktop width and at about 390px.

## Rules

- Routes and shared links live in `src/data/site.ts`. Never hard-code a path or social URL in a component.
- Internal navigation uses `<Link>`, including hash links (`/#about`, `#contact`). `ScrollManager` does the scrolling; do not add scroll code to pages.
- All styling goes in `src/styles/site.css`. No CSS modules, Tailwind, CSS-in-JS or UI libraries unless asked.
- Use the colour custom properties on `:root` (`--canvas`, `--ink`, `--slate-deep`, `--tan`, and so on). Do not add hex values for anything they cover; they are what makes the dark scheme work.
- Section `id`s are link targets for the nav and footer. Do not rename them.
- Site copy is Serena's own. Do not reword bios, credentials, article titles or dates, and do not invent text or images for placeholders.
- No new dependencies without asking.

## Gotchas

- `site.css` styles bare `section`, `header` and `footer` elements. Every `<section>` gets 92px vertical padding; use a `<div>` for full-bleed strips that should not.
- The header logo is absolutely positioned from the `--topbar-h` custom property that `Header.tsx` measures at runtime. Changes to the top bar or logo need checking at both widths, scrolled and unscrolled.
- oxlint enforces render purity: no `new Date()` or `Math.random()` in a component body.
- TypeScript runs with `verbatimModuleSyntax` and `erasableSyntaxOnly`: use `import type` for types, and no enums or parameter properties.

## Work tracking

Unfinished sections, open decisions and known bugs are in `docs/STATUS.md`. Read it before starting, update it in the same change, and keep that material out of the README.

## Git

Branch from `main` and open a pull request; do not push to `main`. `gh pr create` does not work in cloud sessions, so use `gh api repos/mariomoosh01/serenashoots/pulls`.
