# CLAUDE.md

Guidance for Claude when working in this repository.

## What this is

Portfolio site for Serena Juchnowski (outdoor writer, competitive shooter, photographer), brand name "Serena Shoots". It is being ported from a static HTML prototype (`index.html`, `shooting.html`, `high-power.html`, one shared `site.css`) into a React single-page app. The prototype is not in this repo; the person you are working with can share it.

`docs/STATUS.md` has the migration status, open decisions, and known issues. Read it before starting a porting task and update it when the status changes. `README.md` is the public-facing overview: keep it about the site and how to run it, and keep migration notes out of it.

## Commands

```bash
npm install        # first time
npm run dev        # dev server with hot reload
npm run build      # tsc -b, then vite build to dist/
npm run lint       # oxlint
npm run preview    # serve dist/
```

There is no test suite yet. Before calling a change done, run `npm run build` and `npm run lint` (both must be clean) and look at the affected pages in a browser at desktop width and at about 390px wide.

## Stack

React 19, TypeScript (strict, `verbatimModuleSyntax`, `erasableSyntaxOnly`), Vite, React Router (`BrowserRouter`, declarative `<Routes>`), oxlint. Plain global CSS. No CSS framework, no state library, no data fetching.

## Layout of the code

- `src/main.tsx`: entry; mounts the router and imports `styles/site.css`.
- `src/App.tsx`: the route table. Every route renders inside `components/Layout.tsx`.
- `src/components/`: shared pieces (`Header`, `Footer`, `Layout`, `ScrollManager`, `PageHero`, `PhotoSlot`, `PortingNotice`).
- `src/pages/`: one file per route.
- `src/data/site.ts`: routes, nav, social links, footer links, logo path, contact email.
- `src/styles/site.css`: the single global stylesheet.
- `public/`: static files served from `/`.

## Conventions

- **Routes and shared links come from `src/data/site.ts`** (`ROUTES`, `SOCIAL`, and so on). Do not hard-code them in components.
- **Internal links use `<Link>`** from `react-router-dom`. Home-page sections are `/#about`, `/#work`, `/#journal`, `/#subscribe`, `/#photography`; the footer is `#contact` on every page. `ScrollManager` handles the scrolling. External links and `mailto:` use `<a>`.
- **Keep the prototype's CSS class names** and its markup structure when porting, so `site.css` keeps applying unchanged. Put new styles in `site.css` under a section comment. Do not add CSS modules, Tailwind, or styled-components unless asked.
- **Colours come from the CSS custom properties** on `:root` (`--canvas`, `--panel`, `--ink`, `--slate`, `--slate-deep`, `--moss`, `--tan`, `--hairline`). Do not introduce new hex values for things those cover. There is a dark scheme via `prefers-color-scheme` and `data-theme`.
- **Fonts:** Barlow Condensed for display text and labels, Inter for body. Loaded from Google Fonts in `index.html`.
- **Repeated content goes in typed arrays** and is rendered with `.map()` (work list, journal entries, services, stats), kept in the page file unless more than one page needs it.
- **Photos are placeholders.** Use `<PhotoSlot>`; its size comes from the grid class around it.
- Components are function components with a default export, one per file, with a `Props` type above them. Use `import type` for type-only imports.
- Components must stay pure during render (oxlint enforces this): no `new Date()` or `Math.random()` in the render body.

## Porting a section from the prototype

1. Copy the section's markup into the page component and convert it to JSX (`class` to `className`, self-close void tags, inline `style` strings to objects, `stroke-width` to `strokeWidth`).
2. Replace HTML entities with real characters. In string props use escapes, for example `'\u2011'` for the non-breaking hyphen used in "200‑Yard".
3. Change `href="index.html#x"` and `href="shooting.html"` style links to `<Link>` with the routes above.
4. Keep section `id`s exactly as they are; nav and footer links depend on them.
5. Move repeated items into an array.
6. Remove the entry from that page's `REMAINING` list. When the list is empty, remove the `PortingNotice` from the page.
7. Update "Migration status" in `docs/STATUS.md`.

Copy text exactly. Do not rewrite Serena's bio, credentials, article titles, or dates, and do not invent content for placeholders. Some prototype copy is explicitly placeholder (for example the High Power "My story" paragraph); keep it as is and leave the prototype's note next to it.

## Things to know

- The header logo is absolutely positioned and overlaps the hero. Its offset depends on the `--topbar-h` custom property, which `Header.tsx` measures and sets. The `scrolled` class on `<header>` shrinks it.
- `site.css` styles bare `header`, `footer`, and `section` elements. A new `<section>` gets 92px vertical padding automatically; use a `<div>` when that is not wanted (the prototype does this for `.creds`, `.follow`, `.newsletter`).
- `public/logo.svg` is a placeholder for the real badge logo.
- The prototype's floating palette picker was deliberately not ported. Its colour variants remain in `site.css` until a palette is chosen.
- Known visual bugs inherited from the prototype are listed in `docs/STATUS.md`. Fix them only when asked or as part of the task at hand, and say so when you do.

## Git

- `main` is the default branch. Do work on a branch and open a pull request unless told otherwise.
- Do not commit `node_modules/` or `dist/`.
