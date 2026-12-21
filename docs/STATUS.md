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
- Pages were reviewed in a browser with the real fonts at 1280, 760 and 390px, in English and Spanish.
- **Not done:** a pixel comparison against the prototype itself. The prototype could be read but not exported or rendered from this environment, so "matches the original" rests on the copied CSS rules and markup, not on a side-by-side image diff. Compare the two visually before launch.

## Needs a decision or input from the owner

- **Spanish copy is a draft.** It was written during the build and has not been reviewed by a native speaker or by Serena. Her bio, services and journal excerpt are in her voice, so she should approve them.
- **Logo.** `public/logo.svg` is a placeholder. Add the real badge to `public/`, then update `LOGO_SRC` in `src/data/site.ts` and the favicon link in `index.html`.
- **Photos.** Every photo is a placeholder (`PhotoSlot`).
- **Top-bar social icons** all link to `#`, as in the prototype.
- **Two portfolio articles** (American Handgunner, Deer & Deer Hunting) have no public link, so they are shown as outlet and title only, without a screenshot. Give them a URL to turn them into full cards.
- **Portfolio screenshots** are still images captured on 2026-12-21 and stored in `src/features/home/screens/` (1264x764 JPEG). They do not update by themselves; recapture one if the publication redesigns its page. They show Shoot On's page design and logo, so confirm the outlet is happy for them to be used.
- **Portfolio summaries** are the opening sentence of each article's own summary on the publication's site, not the full summary. The Spanish versions are draft translations.
- **Newsletter form and social feed** are static mock-ups with nothing behind them. When either becomes real, add its origin to the Content-Security-Policy in `netlify.toml`.
- **Language switcher placement** (top bar, right of the social icons) is new UI that the original design does not have.
- **Copyright year** is computed from the current date; the prototype hard-codes 2026.
- **Meta description** in `index.html` was written during the build and is English only.

## Approved departures from the original

Visual bugs in the prototype that the owner approved fixing. Each is marked with a `Fix:` comment in the CSS.

- **Breadcrumb:** the current page name was dark text on the dark banner; it is now cream like the banner heading.
- **Mobile menu sub-links:** the Shooting sub-links were cream on the light menu; they now use the same colours as the other menu links.
- **Logo over the mobile menu:** the large logo covered the first menu item; it now shrinks to its small size while the menu is open.
- **"Read" label on phones:** the label stretched across the row, so its red underline did too; it is now as wide as the word.
- **Published Portfolio showcase:** at the owner's request the plain list of article links was replaced by a featured card plus a grid. Each card shows a screenshot of the article page in a browser frame, the publication date, a summary and a "Read more" link; the whole card is clickable.
- **No dark scheme, one palette:** the owner chose the default cream and tan palette, light only. The prototype's dark scheme (which made headings near-black on a dark background) and its alternative palette and background options were removed from `tokens.css`.
- **Hero role separator:** the prototype's CSS (`content:" \\2022 "`) would show the literal text `\2022`; the port shows a bullet with a space on each side.

## Known issues inherited from the prototype

Kept as they are, per the "match the original exactly" rule:

- The hero's "Hero photo goes here" label sits behind the heading text. It goes away when the real photo is added.
- Unused styles from the prototype (`.tile*`, `.pubs*`, `.brand-name`) were not carried over.
