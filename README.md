# Serena Shoots

The website of Serena Juchnowski: outdoor writer, competitive shooter, and photographer.

It presents her competition record, published work, photography, journal, and services, with dedicated pages for each shooting discipline. The site is available in English and Spanish.

## Tech stack

- [React 19](https://react.dev) and TypeScript
- [Vite](https://vite.dev) for development and builds
- [React Router](https://reactrouter.com) for client-side routing
- [i18next](https://www.i18next.com) with react-i18next for English and Spanish
- [TanStack Query](https://tanstack.com/query) for data loaded from the backend
- [Vitest](https://vitest.dev) and [React Testing Library](https://testing-library.com/react) for tests
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting
- [Netlify](https://www.netlify.com) for hosting
- [CSS Modules](https://github.com/css-modules/css-modules) for component styles, with CSS custom properties for the colour palette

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
  App.tsx               Route definitions, one set per language
  components/           UI shared across features: layout, header, footer, page banner, grids
  data/site.ts          Routes, links and names shared across the site
  features/
    home/               Landing page: one component per section, plus its data
    shooting/           Shooting and High Power pages
    not-found/          404 page
  i18n/                 Language setup, hooks, locale-aware links
    locales/            Translations: en.ts (source of truth) and es.ts
  lib/                  Small shared helpers (class names, date formatting)
  styles/               Global CSS: design tokens, element defaults, shared utility classes
  test/setup.ts         Test environment setup
docs/                   Project notes for contributors
```

## Backend

The social feed on the home page is the only part of the site that loads data. It comes from a separate service, [serenashoots-api](https://github.com/mariomoosh01/serenashoots-api), under the site's own origin at `/api`:

- **Production:** Netlify proxies `/api/*` to `https://api.serenashoots.com` (see `netlify.toml`).
- **Development:** Vite proxies `/api` to `http://localhost:8080`. If the backend runs on another port, start the site with `API_PROXY_TARGET=http://localhost:8085 npm run dev`.

The site works without the backend: the feed tiles stay placeholders that link to Serena's profiles.

## Routes

| English | Spanish | Page |
| --- | --- | --- |
| `/` | `/es` | Home |
| `/shooting` | `/es/shooting` | Shooting overview |
| `/shooting/high-power` | `/es/shooting/high-power` | High Power |

Home page sections are addressable by hash, for example `/#about`, `/#work`, and `/es/#journal`.

## Languages

English is the default and is served without a prefix; Spanish is served under `/es`. The language switcher in the top bar opens the current page in the other language, and every internal link keeps the visitor in the language they are reading.

- Translations live in `src/i18n/locales/`. `en.ts` is the source of truth and `es.ts` must match its shape exactly; a missing or extra key fails the type-check, and a test compares the two.
- Components read text with the `useT()` hook and link with `<LocaleLink>`.
- Dates are formatted per language with `Intl.DateTimeFormat`.
- Names of people, brands and publications, official award and discipline names, and the titles of published articles are intentionally not translated.

To add a language: add its code to `LOCALES` in `src/i18n/locales.ts`, create `src/i18n/locales/<code>.ts`, and register it in `src/i18n/i18n.ts`. Routes and the switcher pick it up automatically.

## Design

The palette is cream and tan with navy and red, defined once as CSS custom properties in `src/styles/tokens.css` and used throughout. The site is light only. Each component keeps its own styles in a CSS Module beside it, so class names cannot clash between components. Typography is Barlow Condensed for headings and labels and Inter for body text, both loaded from Google Fonts.

## Deployment

The site is hosted on Netlify and configured in [`netlify.toml`](netlify.toml):

- **Build:** `npm run check`, so a lint, test or type error blocks the deploy. Output is published from `dist/`.
- **Routing:** unknown paths are rewritten to `index.html` so client-side routes work on reload and deep links.
- **Security headers:** a strict Content-Security-Policy, plus `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and HSTS.
- **Caching:** fingerprinted files under `/assets` are cached long-term.

To deploy, connect the repository to a Netlify site; no build settings need to be entered in the Netlify UI. The Content-Security-Policy is an allowlist, so any new external origin (fonts, images, embeds, APIs) must be added to it.

## Contributing

Work on a branch and open a pull request against `main`. Before opening one, make sure `npm run check` passes. Current status and open items are tracked in [`docs/STATUS.md`](docs/STATUS.md).
