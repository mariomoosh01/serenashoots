/**
 * Home page facts that are the same in every language: figures, brand names,
 * links, dates, and the titles of published pieces (shown in the language
 * they were published in).
 */

export const CREDENTIALS = [
  { id: 'rifleman', num: '2019' },
  { id: 'presidents', num: '3×' },
  { id: 'bylines', num: '350+' },
  { id: 'years', num: '8+' },
] as const

/** Number of placeholder tiles in the social feed preview. */
export const FEED_TILE_COUNT = 6

export const SPONSORS = ['Sightron Optics', 'Sierra Bullets', 'Krieger Barrels'] as const

export const SERVICES = ['writing', 'testing', 'photography', 'consulting'] as const

/** `href: '#'` marks pieces the original has no link for yet. */
export const PUBLISHED_WORK = [
  {
    outlet: 'Shoot On',
    title: 'Field Test: Sightron S-TAC 1–4.5×24 SR1',
    href: 'https://shoot-on.com/field-test-sightron-s-tac-1-4-5x24-sr1/',
  },
  {
    outlet: 'Shoot On',
    title: 'Tested: Browning 1911-22 Black Label Compact',
    href: 'https://shoot-on.com/tested-browning-1911-22-black-label-compact/',
  },
  {
    outlet: 'Shoot On',
    title: 'The Daisy Model 25 — 108 Years and Counting',
    href: 'https://shoot-on.com/the-daisy-model-25-108-years-and-counting/',
  },
  {
    outlet: 'Shoot On',
    title: 'Field Test: Mantis Blackbeard Auto-Resetting Training System',
    href: 'https://shoot-on.com/field-test-mantis-blackbeard-auto-resetting-training-system/',
  },
  {
    outlet: 'American Handgunner',
    title: 'Student Handgunner: A Rifle Competitor Takes On…Handguns',
    href: '#',
  },
  {
    outlet: 'Deer & Deer Hunting',
    title: 'It’s Different for Girls: Hunting’s Benefits Extend Far Beyond the Harvest',
    href: '#',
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
