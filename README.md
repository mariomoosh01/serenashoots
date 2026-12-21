# Serena Shoots

The website of Serena Juchnowski: outdoor writer, competitive shooter, and photographer.

It presents her competition record, published work, photography, journal, and services, with dedicated pages for each shooting discipline.

## Tech stack

- [React 19](https://react.dev) and TypeScript
- [Vite](https://vite.dev) for development and builds
- [React Router](https://reactrouter.com) for client-side routing
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting
- Plain CSS with custom properties for theming, including a dark colour scheme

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
| `npm run lint` | Lint the codebase |

## Project structure

```
index.html              HTML shell: metadata and fonts
public/                 Static files served from the site root
src/
  main.tsx              Application entry point
  App.tsx               Route definitions
  components/           Shared UI: layout, header, footer, page banner
  data/site.ts          Routes, navigation, social and footer links
  pages/                One component per route
  styles/site.css       Global stylesheet and design tokens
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

Colours are defined once as CSS custom properties in `src/styles/site.css` and used throughout. Typography is Barlow Condensed for headings and labels and Inter for body text, both loaded from Google Fonts.

## Deployment

`npm run build` produces a static site in `dist/` that can be served by any static host. Because routing happens in the browser, the host must return `index.html` for paths it does not recognise.

## Contributing

Work on a branch and open a pull request against `main`. Before opening one, make sure `npm run build` and `npm run lint` pass. Current status and open items are tracked in [`docs/STATUS.md`](docs/STATUS.md).
