# Project status

Working notes for contributors. Keep this file current as work lands.

## Background

The site was rebuilt in React from a static HTML prototype of three pages (`index.html`, `shooting.html`, `high-power.html`) that shared one stylesheet. The prototype is not in this repository.

## Done

- All three pages are fully ported: every section of Home, Shooting and High Power.
- Styles: tokens, element defaults and shared utility classes are global (`src/styles/`); everything else is in CSS Modules beside its component. The original rules were moved mechanically, keeping selector shapes.
- English and Spanish (`/` and `/es`), with a language switcher, per-language page titles, `<html lang>` and date formats.
- Error boundary around page content.
- Netlify configuration (`netlify.toml`). Not yet connected to a Netlify site or deployed.
- Strict TypeScript, lint with warnings as errors, 25 tests (routing, section order, dates, footer, mobile menu, both languages, translation completeness).

## How the port was verified, and its limit

- Text, links, section order and `id`s were checked against the prototype's markup.
- Pages were reviewed in a browser with the real fonts at 1280, 760 and 390px, in English and Spanish, light and dark.
- **Not done:** a pixel comparison against the prototype itself. The prototype could be read but not exported or rendered from this environment, so "matches the original" rests on the copied CSS rules and markup, not on a side-by-side image diff. Compare the two visually before launch.

## Needs a decision or input from the owner

- **Spanish copy is a draft.** It was written during the build and has not been reviewed by a native speaker or by Serena. Her bio, services and journal excerpt are in her voice, so she should approve them.
- **Hero role separator.** The prototype's CSS reads `content:" \\2022 "`, which a browser shows as the literal text `\2022` between the roles. The port shows a bullet (•) instead. Confirm which is intended.
- **Logo.** `public/logo.svg` is a placeholder. Add the real badge to `public/`, then update `LOGO_SRC` in `src/data/site.ts` and the favicon link in `index.html`.
- **Photos.** Every photo is a placeholder (`PhotoSlot`).
- **Colour palette.** The prototype had a floating picker for previewing options; it was not ported and its widget styles were dropped. The colour variants remain in `tokens.css`. Once one is chosen, make it the `:root` default and delete the variants.
- **Top-bar social icons** all link to `#`, as in the prototype.
- **Two portfolio articles** (American Handgunner, Deer & Deer Hunting) link to `#`, as in the prototype.
- **Newsletter form and social feed** are static mock-ups with nothing behind them. When either becomes real, add its origin to the Content-Security-Policy in `netlify.toml`.
- **Language switcher placement** (top bar, right of the social icons) is new UI that the original design does not have.
- **Copyright year** is computed from the current date; the prototype hard-codes 2026.
- **Meta description** in `index.html` was written during the build and is English only.

## Known issues inherited from the prototype

Kept as they are, per the "match the original exactly" rule:

- The last breadcrumb item on sub pages (the current page name) is dark text on the dark banner and is close to invisible in the light scheme.
- In the mobile menu, the Shooting sub-links are light text on the light background and cannot be read.
- On narrow screens the large logo overlaps the first item of the open mobile menu.
- Dark scheme: headings, the active nav link, stat figures and outlined buttons use `--slate-deep`, which the dark scheme sets to a near-black, so they almost disappear against the dark background.
- On phones, the "Read" label under each portfolio article stretches to full width, so its red underline spans the row.
- The hero's "Hero photo goes here" label sits behind the heading text.
- Unused styles from the prototype (`.tile*`, `.pubs*`, `.brand-name`) were not carried over.
