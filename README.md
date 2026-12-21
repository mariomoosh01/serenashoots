# Serena Shoots

Portfolio site for Serena Juchnowski, outdoor writer, competitive shooter, and photographer.

This repo is a React rebuild of a static HTML prototype (three pages sharing one stylesheet). The foundation is in place; most page sections still need to be ported. See [Migration status](#migration-status).

## Stack

- [React 19](https://react.dev) with TypeScript
- [Vite](https://vite.dev) for dev server and build
- [React Router](https://reactrouter.com) for client-side routing
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting
- Plain CSS: one global stylesheet with CSS custom properties, no CSS framework

## Getting started

Requires Node 20.19+ (Node 22 recommended).

```bash
npm install
npm run dev
```

The dev server prints a local URL, normally http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run lint` | Run oxlint |

## Project structure

```
index.html              HTML shell: title, meta description, Google Fonts
public/
  logo.svg              Placeholder logo (see Assets)
src/
  main.tsx              Entry point: router + global stylesheet
  App.tsx               Route table
  components/
    Layout.tsx          Header + routed page + footer
    Header.tsx          Top social bar, overlapping logo, nav, mobile menu
    Footer.tsx          Footer, also the #contact target on every page
    ScrollManager.tsx   Scroll to #hash targets / top on route change
    PageHero.tsx        Dark banner with breadcrumbs for sub pages
    PhotoSlot.tsx       Striped placeholder where a photo will go
    PortingNotice.tsx   Temporary list of sections not ported yet
  data/
    site.ts             Routes, nav, social links, footer links, logo path
  pages/
    Home.tsx            /
    Shooting.tsx        /shooting
    HighPower.tsx       /shooting/high-power
    NotFound.tsx        any other path
  styles/
    site.css            Global stylesheet, ported from the prototype
```

## Routes

| Route | Page | Prototype file |
| --- | --- | --- |
| `/` | Home | `index.html` |
| `/shooting` | Shooting | `shooting.html` |
| `/shooting/high-power` | High Power | `high-power.html` |

Sections on the home page are reached with hashes, for example `/#about` and `/#work`. The footer has `id="contact"` on every page.

## Migration status

Done:

- Vite + React + TypeScript + React Router setup
- Global stylesheet, ported with the original class names
- Shared layout: header (sticky, logo that shrinks on scroll, Shooting dropdown, mobile menu) and footer
- Home hero, and the page banner on Shooting and High Power

Still to port (each page lists these on screen until they are done):

- **Home:** credentials strip, social feed, about, services, published portfolio, photography showcase, journal, Shooting Insider, follow strip, newsletter signup
- **Shooting:** highlights, disciplines grid
- **High Power:** stat row, story section, photo grid

When a page is complete, remove its `PortingNotice`. When all are complete, delete `PortingNotice.tsx`.

## Assets

`public/logo.svg` is a **placeholder**. The real badge logo is a PNG embedded in the prototype and could not be exported automatically. To use it, add the file to `public/` (for example `public/logo.png`) and update `LOGO_SRC` in `src/data/site.ts` and the favicon link in `index.html`.

All photos in the prototype are placeholders too (`PhotoSlot`).

## Open decisions

- **Colour palette.** The prototype has a floating background-colour picker for previewing options, marked "remove once a palette is chosen". The picker was not ported. The colour variants are still in `site.css` (`html:root[data-bg="..."]` and `[data-palette="..."]`); the default is cream with navy and red. Once a palette is chosen, make it the `:root` default and delete the variants and the `.pal` rules.
- **Hosting.** Not chosen yet. The app uses `BrowserRouter`, so the host must serve `index.html` for unknown paths (Netlify, Vercel and Cloudflare Pages can; GitHub Pages needs a workaround or `HashRouter`).
- **Top-bar social icons.** In the prototype all four link to `#`. They still do.
- **Newsletter form and social feed.** Both are static mock-ups in the prototype with nothing behind them.

## Known issues carried over from the prototype

These exist in the original CSS and were kept so the port stays faithful. They should be fixed as part of the port.

- The last breadcrumb item on sub pages (the current page name) is dark text on the dark banner and is close to invisible.
- In the mobile menu, the Shooting sub-links are light text on the light background and cannot be read.
- On narrow screens the large logo overlaps the first item of the open mobile menu.
