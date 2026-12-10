/**
 * Real bar events for INWARD (Chengdu) from the weekly poster.
 * Sun = "INWARD" (Core)
 * 6 Orbiting Planets = TUE, WED, THU, FRI, SAT, SUN
 */

export const CELESTIAL_BODIES = [
  {
    id: 'inward',
    name: 'INWARD',
    label: 'INWARD',
    navLabel: 'INWARD',
    kicker: 'SOLAR CORE // CHENGDU',
    isSun: true,
    tagline: 'Wishing You a Chill & Lovely Evening. — Open Daily 20:00–02:00.',
    description:
      'Located at 四川省成都市武侯区一环路南一段9号-1凯悦新城. Six nights a week of curated music, open-air cinema, open-deck DJ sets, and community sessions—paired with crisp cocktails and easy Chengdu nights.',
    orbitRadius: 0,
    orbitSpeed: 0,
    orbitTilt: 0,
    initialAngle: 0,
    radius: 2.2,
    colorHex: '#FFF6DE',
    accentHex: '#F7D89C',
    chromeRing: true,
    coordinates: '武侯区一环路南一段9号-1',
    hours: 'OPEN DAILY 20:00 — 02:00',
    graphicType: 'sun',
    itemsTitle: 'WEEKLY ORBIT SCHEDULE',
    items: [
      {
        title: 'TUE · MOTIVATION',
        sub: '主題音樂之夜 — Motivation Since 2018',
        badge: '20:00–02:00'
      },
      {
        title: 'WED · 點歌台',
        sub: 'YOU PICK THE MUSIC — Crowd-curated vinyl & requests',
        badge: '20:00–02:00'
      },
      {
        title: 'THU · 壩壩電影',
        sub: 'OPEN AIR MOVIE NIGHT — Courtyard screening & drinks',
        badge: '20:00–02:00'
      },
      {
        title: 'FRI · FRIDAY GROOVE',
        sub: '節奏與舞動 — Weekend rhythm & dancefloor warmup',
        badge: '20:00–02:00'
      },
      {
        title: 'SAT · OPEN DECK',
        sub: '開放式 DJ 舞台 — Plug in, spin & share the booth',
        badge: '20:00–02:00'
      },
      {
        title: 'SUN · FREE SESSION',
        sub: '自由活動 · 歡迎合作 — Pop-ups, jams & collabs',
        badge: '20:00–02:00'
      }
    ],
    ctaLabel: 'Save Weekly Lineup'
  },
  {
    id: 'tue',
    name: 'MOTIVATION',
    label: 'TUE · 主題音樂之夜 MOTIVATION',
    navLabel: 'TUE',
    kicker: 'TUESDAY // 主題音樂之夜',
    isSun: false,
    tagline: '主題音樂之夜 — Motivation Since 2018.',
    description:
      'Tuesday nights set the tone for the week with a focused themed music journey—spinning deep cuts, retro grooves, and late-night Motivation classics.',
    orbitRadius: 4.5,
    orbitSpeed: 0.23,
    orbitTilt: 0.08,
    initialAngle: 0.35,
    radius: 0.68,
    colorHex: '#F2A879',
    accentHex: '#FFE2CC',
    chromeRing: true,
    coordinates: 'TUE // THEMED NIGHT',
    hours: 'TUE 20:00 — 02:00',
    graphicType: 'tue',
    itemsTitle: 'TUESDAY HIGHLIGHTS',
    items: [
      {
        title: '主題音樂之夜 (Themed Music Set)',
        sub: 'Rotating weekly genre spotlight from Motivation Since 2018',
        badge: '21:00–01:00'
      },
      {
        title: 'Motivation Highball',
        sub: 'House citrus & botanical tonic pour for Tuesday selectors',
        badge: 'SPECIAL'
      }
    ],
    ctaLabel: 'RSVP Tuesday Night'
  },
  {
    id: 'wed',
    name: '點歌台',
    label: 'WED · 點歌台 YOU PICK',
    navLabel: 'WED',
    kicker: 'WEDNESDAY // YOU PICK THE MUSIC',
    isSun: false,
    tagline: '點歌台 — You Pick The Music.',
    description:
      'Midweek control belongs to the room. Drop your track requests at the bar, discover hidden favorites, and hear Chengdu’s best taste-makers trade songs.',
    orbitRadius: 6.3,
    orbitSpeed: 0.18,
    orbitTilt: -0.09,
    initialAngle: 2.75,
    radius: 0.72,
    colorHex: '#6EC8B8',
    accentHex: '#D8F5EF',
    chromeRing: false,
    coordinates: 'WED // REQUEST BOOTH',
    hours: 'WED 20:00 — 02:00',
    graphicType: 'wed',
    itemsTitle: 'WEDNESDAY FLOW',
    items: [
      {
        title: 'Open Request Slip',
        sub: 'Write your track & artist on a coaster, hand it to the booth',
        badge: 'ALL NIGHT'
      },
      {
        title: 'Midweek Chill Pour',
        sub: 'Easy-drinking sours and low-ABV spritzes',
        badge: '20:00–02:00'
      }
    ],
    ctaLabel: 'Drop a Song Request'
  },
  {
    id: 'thu',
    name: '壩壩電影',
    label: 'THU · 壩壩電影 MOVIE',
    navLabel: 'THU',
    kicker: 'THURSDAY // OPEN AIR MOVIE NIGHT',
    isSun: false,
    tagline: '壩壩電影 — Open Air Movie Night.',
    description:
      'Chengdu-style courtyard cinema under the night sky. Settle in with a cold glass for cult classics, indie reels, and post-screening soundtrack vibes.',
    orbitRadius: 8.1,
    orbitSpeed: 0.14,
    orbitTilt: 0.06,
    initialAngle: 5.65,
    radius: 0.76,
    colorHex: '#7CB3EC',
    accentHex: '#DCEEFF',
    chromeRing: true,
    coordinates: 'THU // OPEN AIR SCREEN',
    hours: 'THU 20:00 — 02:00',
    graphicType: 'thu',
    itemsTitle: 'THURSDAY SCREENING',
    items: [
      {
        title: 'Open Air Feature',
        sub: 'Curated cult & indie film screening in the open air',
        badge: '20:30'
      },
      {
        title: 'After-Credits Sound',
        sub: 'Warm ambient & OST cuts after the projector dims',
        badge: '22:30–02:00'
      }
    ],
    ctaLabel: 'Reserve Courtyard Seat'
  },
  {
    id: 'fri',
    name: 'FRIDAY GROOVE',
    label: 'FRI · 節奏與舞動 GROOVE',
    navLabel: 'FRI',
    kicker: 'FRIDAY // 節奏與舞動',
    isSun: false,
    tagline: '節奏與舞動 — Friday Groove.',
    description:
      'Shake off the week with infectious basslines, disco, house, and percussive rhythms that lift the room from chill conversation into full motion.',
    orbitRadius: 9.9,
    orbitSpeed: 0.11,
    orbitTilt: -0.07,
    initialAngle: 3.55,
    radius: 0.8,
    colorHex: '#B296EB',
    accentHex: '#EAE2FF',
    chromeRing: false,
    coordinates: 'FRI // GROOVE FLOOR',
    hours: 'FRI 20:00 — 02:00',
    graphicType: 'fri',
    itemsTitle: 'FRIDAY LINEUP',
    items: [
      {
        title: 'Warmup Grooves',
        sub: 'Nu-disco, boogie & soulful house selectors',
        badge: '20:00–22:30'
      },
      {
        title: 'Peak Rhythm Session',
        sub: 'High-energy club cuts till 2 AM',
        badge: '22:30–02:00'
      }
    ],
    ctaLabel: 'Join Friday Groove'
  },
  {
    id: 'sat',
    name: 'OPEN DECK',
    label: 'SAT · 開放式 DJ 舞台 OPEN DECK',
    navLabel: 'SAT',
    kicker: 'SATURDAY // 開放式 DJ 舞台',
    isSun: false,
    tagline: '開放式 DJ 舞台 — Open Deck.',
    description:
      'Saturday’s booth is open to local selectors, bedroom DJs, and touring friends. Bring your USB or vinyl, sign up for a slot, and share your sound.',
    orbitRadius: 11.7,
    orbitSpeed: 0.085,
    orbitTilt: 0.05,
    initialAngle: 1.05,
    radius: 0.76,
    colorHex: '#ECC775',
    accentHex: '#FFF2CC',
    chromeRing: true,
    coordinates: 'SAT // OPEN BOOTH',
    hours: 'SAT 20:00 — 02:00',
    graphicType: 'sat',
    itemsTitle: 'SATURDAY BOOTH',
    items: [
      {
        title: 'Open Deck Sign-Up',
        sub: '30–45 min slots on CDJs / turntables — all genres welcome',
        badge: '20:00 SIGNUP'
      },
      {
        title: 'Late Night B2B',
        sub: 'Spontaneous back-to-back sets closing out Saturday',
        badge: '00:00–02:00'
      }
    ],
    ctaLabel: 'Book Open Deck Slot'
  },
  {
    id: 'sun',
    name: 'FREE SESSION',
    label: 'SUN · 自由活動 FREE SESSION',
    navLabel: 'SUN',
    kicker: 'SUNDAY // 自由活動 · 歡迎合作',
    isSun: false,
    tagline: '自由活動 · 歡迎合作 — Free Session.',
    description:
      'An open canvas for Chengdu creatives: pop-up markets, live jams, art swaps, listening sessions, and collaborative nights. Reach out to co-host.',
    orbitRadius: 13.5,
    orbitSpeed: 0.065,
    orbitTilt: -0.05,
    initialAngle: 2.15,
    radius: 0.72,
    colorHex: '#EB9BB2',
    accentHex: '#FFE3EB',
    chromeRing: false,
    coordinates: 'SUN // COLLAB LAB',
    hours: 'SUN 20:00 — 02:00',
    graphicType: 'sun_day',
    itemsTitle: 'SUNDAY COLLABS',
    items: [
      {
        title: '自由活動 (Open Gathering)',
        sub: 'Pop-up booths, zine swaps & acoustic/synth jams',
        badge: '20:00–02:00'
      },
      {
        title: '歡迎合作 (Co-Host With Us)',
        sub: 'Pitch your collective, screening, or brand takeover',
        badge: 'OPEN CALL'
      }
    ],
    ctaLabel: 'Pitch a Sunday Collab'
  }
];
