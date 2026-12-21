# Serena Shoots

The website of Serena Juchnowski: outdoor writer, competitive shooter, and photographer.

It presents her competition record, published work, photography, journal, and services, with dedicated pages for each shooting discipline.

## Tech stack

- [React 19](https://react.dev) and TypeScript
- [Vite](https://vite.dev) for development and builds
- [React Router](https://reactrouter.com) for client-side routing
- [Vitest](https://vitest.dev) and [React Testing Library](https://testing-library.com/react) for tests
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting
- [Netlify](https://www.netlify.com) for hosting
- [CSS Modules](https://github.com/css-modules/css-modules) for component styles, with CSS custom properties for theming and a dark colour scheme

## Getting started

### Prerequisites

- Node.js 20.19 or later (22 recommended)
- npm

### Installation

```bash
git clone https://github.com/mariomoosh01/serenashoots.git
cd serenashoots
npm install
```

### Development

```bash
npm run dev
```

The dev server starts with hot reload and prints its local URL, normally http://localhost:5173.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint the codebase (warnings fail) |
| `npm run typecheck` | Type-check without building |
| `npm test` | Run the test suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run check` | Lint, test and build; the same checks the deploy runs |

## Project structure

```
index.html              HTML shell: metadata and fonts
netlify.toml            Netlify build, redirects and security headers
public/                 Static files served from the site root
src/
  main.tsx              Application entry point
  App.tsx               Route definitions
  components/           Shared UI: layout, header, footer, page banner (each with its CSS Module)
  data/site.ts          Routes, navigation, social and footer links
  lib/                  Small shared helpers
  pages/                One component per route
  styles/               Global CSS: design tokens, element defaults, shared utility classes
  test/setup.ts         Test environment setup
docs/                   Project notes for contributors
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/shooting` | Shooting overview |
| `/shooting/high-power` | High Power |

Home page sections are addressable by hash, for example `/#about`, `/#work`, and `/#journal`.

## Design

Colours are defined once as CSS custom properties in `src/styles/tokens.css` and used throughout. Each component keeps its own styles in a CSS Module beside it, so class names cannot clash between components. Typography is Barlow Condensed for headings and labels and Inter for body text, both loaded from Google Fonts.

## Deployment

The site is hosted on Netlify and configured in [`netlify.toml`](netlify.toml):

- **Build:** `npm run check`, so a lint, test or type error blocks the deploy. Output is published from `dist/`.
- **Routing:** unknown paths are rewritten to `index.html` so client-side routes work on reload and deep links.
- **Security headers:** a strict Content-Security-Policy, plus `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and HSTS.
- **Caching:** fingerprinted files under `/assets` are cached long-term.

To deploy, connect the repository to a Netlify site; no build settings need to be entered in the Netlify UI. The Content-Security-Policy is an allowlist, so any new external origin (fonts, images, embeds, APIs) must be added to it.

## Contributing

Work on a branch and open a pull request against `main`. Before opening one, make sure `npm run check` passes. Current status and open items are tracked in [`docs/STATUS.md`](docs/STATUS.md).
