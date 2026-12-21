/**
 * English copy. This is the source of truth: its shape is the `Translation`
 * type that every other locale must match exactly.
 *
 * Names of people, brands, publications, badges and published article titles
 * are not translated and live in the feature's data file instead.
 */
const en = {
  common: {
    photo: 'Photo',
    logoAlt: 'Serena Shoots badge logo',
  },
  meta: {
    home: 'Serena Shoots',
    shooting: 'Shooting | Serena Shoots',
    highPower: 'High Power | Serena Shoots',
    notFound: 'Page not found | Serena Shoots',
  },
  header: {
    followAlong: 'Follow along',
    socialOn: 'Serena Shoots on {{network}}',
    brandHome: 'Serena Shoots, home',
    brandTop: 'Serena Shoots, back to top',
    menu: 'Menu',
    primaryNav: 'Primary',
    language: 'Language',
  },
  nav: {
    home: 'Home',
    about: 'About',
    portfolio: 'Portfolio',
    shooting: 'Shooting',
    journal: 'Journal',
    contact: 'Contact',
    subscribe: 'Subscribe',
    photography: 'Photography',
  },
  disciplines: {
    highPower: 'High Power',
    silhouette: 'Silhouette',
    bullseyePistol: 'Bullseye Pistol',
    hunting: 'Hunting',
  },
  footer: {
    tagline: 'Serena Juchnowski — outdoor writer, competitive shooter, and photographer.',
    site: 'Site',
    workWithMe: 'Work with me',
    legal: 'Legal',
    email: 'Email',
    sponsorships: 'Sponsorships',
    privacy: 'Privacy Policy',
    terms: 'Terms',
    copyright: '© {{year}} Serena Shoots. All rights reserved.',
  },
  home: {
    hero: {
      tag: 'Field-Tested',
      roles: {
        writer: 'Outdoor Writer',
        shooter: 'Competitive Shooter',
        hunter: 'Hunter',
      },
      lede: 'Stories, field experience, and gear insights from the firing line to the backcountry.',
      readArticles: 'Read Articles',
      aboutSerena: 'About Serena',
      workWithMe: 'Work With Me',
      photoLabel: 'Hero photo goes here',
    },
    creds: {
      rifleman: 'Distinguished Rifleman’s Badge, the highest U.S. Government honor for marksmanship',
      presidents: 'President’s Hundred finishes, plus a CMP National Record in 200‑Yard Standing',
      bylines: 'Bylines across the outdoor industry, covering guns, gear, and the range',
      years: 'Years creating editorial content, brand strategy, and social media for the outdoor industry',
    },
    social: {
      tag: 'Social',
      title: 'Latest from the Feed',
      sub: 'Fresh posts from the range and the field, pulled straight from Instagram and Facebook.',
      tileLabel: 'Latest post',
      note: 'Preview layout. On the live site, a feed plugin fills these tiles with your newest posts automatically.',
    },
    about: {
      tag: 'Get to know me',
      title: 'About Serena',
      p1: 'I’m a content creator, competitive shooter, and hunter, passionate about the outdoors and sharing it with others. I grew up in an outdoors family but didn’t start shooting until eighth grade, or hunting until sixteen — since then I’ve devoted myself to the shooting sports.',
      p2: 'I volunteer as secretary at my local club, coach new shooters, and use writing and photography to educate others about shooting and hunting. I compete in Service Rifle, Long Range, and silhouette, and I’m in pursuit of the Distinguished Pistol Shot Badge. I’m also a proud member of the Ultimate Reloader team, working primarily behind the scenes as an editor.',
      representing: 'Currently representing as a competitive shooter',
      readBio: 'Read Full Bio',
    },
    services: {
      tag: 'How I can help',
      title: 'Services',
      sub: 'Available for freelance assignments and brand partnerships across the outdoor and shooting industry. I shoot for several brands, but I work with everyone, and my services are separate from those partnerships.',
      contact: 'Contact Me',
      items: {
        writing: { title: 'Feature Writing', text: 'Long-form stories on hunting, competition, and the outdoor life.' },
        testing: { title: 'Field Testing', text: 'Hands-on gear and firearm reviews from the range and the field.' },
        photography: { title: 'Photography', text: 'Editorial and product photography for print and digital features.' },
        consulting: { title: 'Consulting', text: 'Brand strategy and content consulting for shooting sports companies.' },
      },
    },
    work: {
      tag: 'Selected work',
      title: 'Published Portfolio',
      sub: 'A sample of field tests, product reviews, and features written for outlets across the shooting and hunting industry.',
      readMore: 'Read more',
      readMoreAbout: 'Read more: {{title}}',
      alsoIn: 'Also published in',
      // The opening sentence of each article's own summary on the publication's site.
      summaries: {
        sightron: 'Considering an optic for High Power Service Rifle competition?',
        browning: 'Browning’s rimfire version of the famed 1911 delivered mixed results in our field trials',
        daisy: 'Most hunters and shooters today started out with a Daisy Red Ryder.',
        mantis: 'AR-15 owners listen up…dry fire training finally gets real!',
      },
    },
    photography: {
      tag: 'Behind the lens',
      title: 'Photography Showcase',
      sub: 'A selection of field and editorial photography — swap in your own images here.',
    },
    journal: {
      tag: 'From the journal',
      title: 'Journal',
      sub: 'Personal essays and stories from the range and the field, in my own voice.',
      readTime: '{{date}} · {{minutes}} min read',
      featureExcerpt:
        'May 5, 2019, 8:16pm: I stared at the computer screen, a rubric pulled up on one monitor and a blank document on the other. Ten pages. I just needed ten pages — and I could barely manage a single word.',
      continueReading: 'Continue reading',
    },
    insider: {
      tag: 'Co-owner & contributor',
      title: 'Latest from Shooting Insider',
      sub: 'Gear tests, competition coverage, and how-tos published on the site I co-own.',
      allPosts: 'All my posts',
      note: 'Shooting Insider is co-owned by Serena Juchnowski.',
    },
    follow: {
      title: 'Follow Serena Shoots',
      text: 'Behind-the-scenes from the range, the field, and everywhere the writing happens.',
    },
    newsletter: {
      title: 'Join My Newsletter',
      text: 'Get new stories, reviews, and field reports delivered straight to your inbox.',
      placeholder: 'you@email.com',
      emailLabel: 'Email address',
      submit: 'Subscribe',
    },
  },
  shooting: {
    hero: {
      tag: 'On the firing line',
      title: 'Shooting',
      lede: 'Competing in Service Rifle, Long Range, and silhouette, and chasing the Distinguished Pistol Shot Badge.',
    },
    highlights: {
      tag: 'Competition record',
      title: 'Highlights',
      items: {
        rifleman: {
          title: 'Distinguished Rifleman',
          text: 'Earned the Distinguished Rifleman’s Badge in 2019, the highest U.S. Government honor for marksmanship.',
        },
        presidents: {
          title: 'President’s Hundred',
          text: 'Three President’s Hundred finishes, plus a CMP National Record in 200‑Yard Standing.',
        },
        pistol: {
          title: 'Distinguished Pistol',
          text: 'Pursuing the Distinguished Pistol Shot Badge alongside my rifle work.',
        },
        coaching: {
          title: 'Coaching & Club',
          text: 'Secretary at my local club, coaching new shooters and teaching others through writing and photography.',
        },
      },
    },
    disciplines: {
      tag: 'Where I compete and hunt',
      title: 'Disciplines',
      sub: 'Each discipline is getting its own page.',
      comingSoon: 'Page coming soon',
      openHighPower: 'Open High Power',
      note: 'Short descriptions are placeholders drawn from your site. Edit them in your own words.',
      items: {
        highPower:
          'Service Rifle and Long Range competition, from the 200‑yard standing line to the long‑range firing line.',
        silhouette: 'Competing in silhouette matches alongside my rifle and pistol work.',
        bullseyePistol: 'Working toward the Distinguished Pistol Shot Badge.',
        hunting: 'Hunting since sixteen, and a steady source of stories and photography.',
      },
    },
  },
  highPower: {
    hero: {
      tag: 'Service Rifle & Long Range',
      lede: 'Service Rifle and Long Range competition, from the 200‑yard standing line to the long‑range firing line.',
    },
    stats: {
      rifleman: 'Distinguished Rifleman’s Badge, the highest U.S. Government honor for marksmanship',
      presidents: 'President’s Hundred finishes',
      record: 'National Record in 200‑Yard Standing',
    },
    story: {
      tag: 'My story',
      title: 'On the line',
      text: 'This is where the story of your High Power career goes: how you started, the matches that shaped you, and what you are working toward next.',
      back: 'Back to Shooting',
    },
    photos: {
      tag: 'Photos',
      title: 'From the Firing Line',
      sub: 'Swap in your own match photos here.',
      note: 'Placeholder copy and photo slots. Replace with your own story and images.',
    },
  },
  notFound: {
    crumb: 'Not found',
    tag: '404',
    title: 'Page not found',
    lede: 'That page does not exist. It may have moved, or the link may be wrong.',
    back: 'Back to home',
  },
}

export default en

/** The shape every locale file must have. */
export type Translation = typeof en
