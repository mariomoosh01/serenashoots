# Project status

Working notes for contributors. Keep this file current as work lands.

## Background

The site is being rebuilt in React from a static HTML prototype of three pages (`index.html`, `shooting.html`, `high-power.html`) that share one stylesheet. The prototype is not in this repository.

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

When a page is complete, remove its `PortingNotice`. When all are complete, delete `src/components/PortingNotice.tsx`.

## Assets

- `public/logo.svg` is a placeholder. To use the real badge logo, add the file to `public/` (for example `public/logo.png`), then update `LOGO_SRC` in `src/data/site.ts` and the favicon link in `index.html`.
- All photos are placeholders, rendered with `PhotoSlot`.

## Open decisions

- **Colour palette.** The prototype has a floating colour picker for previewing options. It was not ported. The variants remain in `site.css` (`html:root[data-bg="..."]` and `[data-palette="..."]`); the default is cream with navy and red. Once a palette is chosen, make it the `:root` default and delete the variants and the `.pal` rules.
- **Hosting.** Not chosen. The app uses `BrowserRouter`, so the host must serve `index.html` for unknown paths. Netlify, Vercel and Cloudflare Pages support this; GitHub Pages needs a workaround or `HashRouter`.
- **Top-bar social icons.** All four link to `#`, as in the prototype.
- **Newsletter form and social feed.** Both are static mock-ups with nothing behind them.

## Known issues

Inherited from the prototype's CSS and not yet fixed:

- The last breadcrumb item on sub pages (the current page name) is dark text on the dark banner and is close to invisible.
- In the mobile menu, the Shooting sub-links are light text on the light background and cannot be read.
- On narrow screens the large logo overlaps the first item of the open mobile menu.
