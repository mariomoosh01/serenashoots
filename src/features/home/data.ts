/**
 * Home page facts that are the same in every language: figures, brand names,
 * links, dates, and the titles of published pieces (shown in the language
 * they were published in).
 */

import browningScreen from './screens/browning.jpg'
import daisyScreen from './screens/daisy.jpg'
import mantisScreen from './screens/mantis.jpg'
import sightronScreen from './screens/sightron.jpg'

export const CREDENTIALS = [
  { id: 'rifleman', num: '2019' },
  { id: 'presidents', num: '3×' },
  { id: 'bylines', num: '350+' },
  { id: 'years', num: '8+' },
] as const

/** Number of tiles in the social feed grid. Posts fill them first; the rest stay placeholders. */
export const FEED_TILE_COUNT = 6

export const SPONSORS = ['Sightron Optics', 'Sierra Bullets', 'Krieger Barrels'] as const

export const SERVICES = ['writing', 'testing', 'photography', 'consulting'] as const


/** Size of every file in `screens/`, so the browser can reserve the space before the image loads. */
export const SCREEN_SIZE = { width: 1264, height: 764 } as const

/** An article with a public page: shown with a screenshot, summary and link. */
export type LinkedWork = {
  id: 'sightron' | 'browning' | 'daisy' | 'mantis'
  outlet: string
  /** Host shown in the screenshot's browser bar. */
  site: string
  title: string
  href: string
  /** ISO publication date. */
  date: string
  /** Screenshot of the top of the article page, captured 2026-12-21. */
  screen: string
}

/**
 * Published articles, newest first. The first one is the featured card.
 * To add one: save a 1264x764 screenshot in `screens/`, add an entry here,
 * add its id to `LinkedWork`, and add its summary to both locale files.
 */
export const PUBLISHED_WORK: readonly LinkedWork[] = [
  {
    id: 'sightron',
    outlet: 'Shoot On',
    site: 'shoot-on.com',
    title: 'Field Test: Sightron S-TAC 1–4.5×24 SR1',
    href: 'https://shoot-on.com/field-test-sightron-s-tac-1-4-5x24-sr1/',
    date: '2023-06-30',
    screen: sightronScreen,
  },
  {
    id: 'browning',
    outlet: 'Shoot On',
    site: 'shoot-on.com',
    title: 'Tested: Browning 1911-22 Black Label Compact',
    href: 'https://shoot-on.com/tested-browning-1911-22-black-label-compact/',
    date: '2023-05-22',
    screen: browningScreen,
  },
  {
    id: 'daisy',
    outlet: 'Shoot On',
    site: 'shoot-on.com',
    title: 'The Daisy Model 25 — 108 Years and Counting',
    href: 'https://shoot-on.com/the-daisy-model-25-108-years-and-counting/',
    date: '2022-10-19',
    screen: daisyScreen,
  },
  {
    id: 'mantis',
    outlet: 'Shoot On',
    site: 'shoot-on.com',
    title: 'Field Test: Mantis Blackbeard Auto-Resetting Training System',
    href: 'https://shoot-on.com/field-test-mantis-blackbeard-auto-resetting-training-system/',
    date: '2022-06-16',
    screen: mantisScreen,
  },
]

/** Articles with no public link yet: shown as title and outlet only. Move one to PUBLISHED_WORK once it has a URL. */
export const UNLINKED_WORK = [
  { outlet: 'American Handgunner', title: 'Student Handgunner: A Rifle Competitor Takes On…Handguns' },
  {
    outlet: 'Deer & Deer Hunting',
    title: 'It’s Different for Girls: Hunting’s Benefits Extend Far Beyond the Harvest',
  },
] as const

export const ALSO_PUBLISHED_IN = [
  'Desert Tech',
  'Great Lakes Outdoors',
  'Junior Shooters Mag',
  'Ultimate Reloader',
] as const

export const JOURNAL_FEATURE = {
  title: 'A Different Sort of Birthday',
  date: '2022-03-24',
  minutes: 3,
  href: 'https://serenashoots.com/a-different-sort-of-birthday/',
} as const

/** `month` is year-month: the original shows only "Mar 2022". */
export const JOURNAL_POSTS = [
  {
    title: 'Buck 112 Ranger LT Knife: A Review',
    month: '2022-03',
    href: 'https://serenashoots.com/buck-112-ranger-lt-knife-a-review/',
  },
  {
    title: 'Life in the Pits: Fred the Mouse',
    month: '2020-01',
    href: 'https://serenashoots.com/life-in-the-pits-fred-the-mouse/',
  },
  {
    title: 'I Can’t Imagine My Life Without Them',
    month: '2019-01',
    href: 'https://serenashoots.com/i-cant-imagine-my-life-without-them/',
  },
] as const

export const INSIDER_AUTHOR_URL = 'https://shootinginsider.com/author/serena/'

/** Titles are copied as published, including the original spelling. */
export const INSIDER_POSTS = [
  {
    title: 'TESTED: Rock River Arms .350 Legend CAR A4 Rifle',
    date: '2023-10-19',
    href: 'https://shootinginsider.com/tested-rock-river-arms-350-legend-car-a4-rifle/',
  },
  {
    title: 'Rocky Mountain Air Gun Challenge 2022',
    date: '2023-06-07',
    href: 'https://shootinginsider.com/rocky-mountain-air-gun-challenge-2022/',
  },
  {
    title: 'Shooting Sports Provide Endless Opportunites',
    date: '2023-01-11',
    href: 'https://shootinginsider.com/shooting-sports-provide-endless-opportunites/',
  },
  {
    title: 'Demystifying Competitive Shooting',
    date: '2023-01-11',
    href: 'https://shootinginsider.com/demystifying-competitive-shooting/',
  },
] as const

/** Number of placeholder photos beside the newsletter form. */
export const NEWSLETTER_PHOTO_COUNT = 3
