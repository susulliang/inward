/**
 * Modular data for the INWARD solar system.
 * Sun = "Inward" (Core), Orbiting Stars/Planets = Parties, Healings, Socials, Elixirs, Sound.
 * Color palette stays strictly within Photo 1's milky off-white, sky-blue, sage-cream, and chrome tones.
 */

export const CELESTIAL_BODIES = [
  {
    id: 'inward',
    name: 'INWARD',
    kicker: 'SOLAR CORE // 00',
    isSun: true,
    tagline: 'Day Dream, Day Bar — a Space Age sanctuary for slow afternoons & luminous nights.',
    description:
      'Anchored at the center of our orbit, Inward blends low-ABV botanical mixology, street-skate energy, and retro-futuristic calm. Drift in for golden-hour pours, stay as the room tilts into cosmic sound.',
    orbitRadius: 0,
    orbitSpeed: 0,
    orbitTilt: 0,
    initialAngle: 0,
    radius: 2.35,
    colorHex: '#F9DEC2',
    accentHex: '#F5B57D',
    chromeRing: true,
    coordinates: '31.23° N / 121.47° E',
    hours: 'DAILY 14:00 — 02:00',
    graphicType: 'sun',
    itemsTitle: 'HOUSE SIGNATURES',
    items: [
      {
        title: 'Cloud Nine Whisk',
        sub: 'Jasmine distillate, white verjus, salted cream foam, 4.5% ABV',
        badge: 'DAY BAR'
      },
      {
        title: 'Chrome Horizon',
        sub: 'Yuzu sake, cucumber mist, silver-leaf tonic, 6.0% ABV',
        badge: 'SESSION'
      },
      {
        title: 'Daydreamer Espresso',
        sub: 'Cold-drip oat milk, cardamom amaro, zero-proof option',
        badge: '0.0% / LOW'
      }
    ],
    ctaLabel: 'Book a Daydream Table'
  },
  {
    id: 'parties',
    name: 'PARTIES',
    kicker: 'ORBITAL SECTOR // 01',
    isSun: false,
    tagline: 'High-altitude vinyl sessions, rooftop skate-deck pop-ups & late-night club orbits.',
    description:
      'When the pale moon rises, Inward shifts gear. Expect Balearic house, leftfield breaks, and chrome-lit dancefloors curated by local selectors and touring guests.',
    orbitRadius: 5.1,
    orbitSpeed: 0.24,
    orbitTilt: 0.08,
    initialAngle: 0.4,
    radius: 0.52,
    colorHex: '#457B9D',
    accentHex: '#E63946',
    chromeRing: true,
    coordinates: 'ORBIT 01 // 128 BPM',
    hours: 'FRI – SUN 21:00 — 02:00',
    graphicType: 'parties',
    itemsTitle: 'UPCOMING ORBITS',
    items: [
      {
        title: 'Zero-G Skate Jam & Boogie',
        sub: 'DJ Kiko + Live Visuals on the milky dome',
        badge: 'FRI 22:00'
      },
      {
        title: 'Space Age Disco',
        sub: 'All-vinyl cosmic funk & low-ABV punch bowls',
        badge: 'SAT 21:30'
      },
      {
        title: 'Sunday Sunset Drift',
        sub: 'Open-deck terrace session into deep dub',
        badge: 'SUN 17:00'
      }
    ],
    ctaLabel: 'RSVP Guestlist'
  },
  {
    id: 'healings',
    name: 'HEALINGS',
    kicker: 'ORBITAL SECTOR // 02',
    isSun: false,
    tagline: 'Breathwork, crystal sound baths & adaptogenic tea rituals under soft sky light.',
    description:
      'Before the club wakes, our sage-toned atrium hosts restorative daytime gatherings. Unwind your nervous system with resonant frequencies, guided movement, and herbal infusions.',
    orbitRadius: 7.4,
    orbitSpeed: 0.16,
    orbitTilt: -0.1,
    initialAngle: 2.3,
    radius: 1.15,
    colorHex: '#A8DADC',
    accentHex: '#F1FAEE',
    chromeRing: false,
    coordinates: 'ORBIT 02 // 432 HZ',
    hours: 'WED – SUN 14:00 — 18:00',
    graphicType: 'healings',
    itemsTitle: 'DAYTIME RITUALS',
    items: [
      {
        title: 'Milky Moon Sound Bath',
        sub: 'Quartz bowls & ambient synth drone with Mei Lin',
        badge: 'THU 15:30'
      },
      {
        title: 'Slow Stretch & Matcha',
        sub: 'Mobility flow for skaters + ceremonial Uji whisk',
        badge: 'SAT 14:00'
      },
      {
        title: 'Breath & Tea Ceremony',
        sub: 'Oolong tasting & guided somatic reset',
        badge: 'SUN 15:00'
      }
    ],
    ctaLabel: 'Reserve Mat & Tea'
  },
  {
    id: 'socials',
    name: 'SOCIALS',
    kicker: 'ORBITAL SECTOR // 03',
    isSun: false,
    tagline: 'Creative mixers, zine swaps, analog photo walks & long-table community hangs.',
    description:
      'Inward is built for the hours in between. Pull up a chrome stool, trade film rolls, sketch on coasters, or meet fellow daydreamers over crisp session cocktails.',
    orbitRadius: 9.8,
    orbitSpeed: 0.11,
    orbitTilt: 0.06,
    initialAngle: 4.1,
    radius: 0.88,
    colorHex: '#E63946',
    accentHex: '#F1FAEE',
    chromeRing: true,
    coordinates: 'ORBIT 03 // OPEN TABLE',
    hours: 'TUE – THU 16:00 — 21:00',
    graphicType: 'socials',
    itemsTitle: 'COMMUNITY HANGS',
    items: [
      {
        title: '35mm Film & Spritz Club',
        sub: 'Bring a roll, swap prints, half-off session spritzes',
        badge: 'TUE 18:00'
      },
      {
        title: 'Street Zine & Sticker Exchange',
        sub: 'Independent illustrators, risers & risograph prints',
        badge: 'WED 19:00'
      },
      {
        title: 'Founders & Freaks Mixer',
        sub: 'No-pitch hangout for designers, DJs & skaters',
        badge: 'THU 18:30'
      }
    ],
    ctaLabel: 'Join Next Social'
  },
  {
    id: 'elixirs',
    name: 'ELIXIRS',
    kicker: 'ORBITAL SECTOR // 04',
    isSun: false,
    tagline: 'Aerated botanicals, clarified citrus & Space Age low-ABV bar lab.',
    description:
      'Our chrome whisk bar crafts weightless, cloud-like drinks designed to keep you clear-headed and floating—from savory tomato-gin mists to sparkling white-tea highballs.',
    orbitRadius: 12.1,
    orbitSpeed: 0.08,
    orbitTilt: -0.05,
    initialAngle: 5.5,
    radius: 0.44,
    colorHex: '#1D3557',
    accentHex: '#A8DADC',
    chromeRing: false,
    coordinates: 'ORBIT 04 // LAB BAR',
    hours: 'DAILY 14:00 — 01:30',
    graphicType: 'elixirs',
    itemsTitle: 'LAB POURINGS',
    items: [
      {
        title: 'Silver Whisk Fizz',
        sub: 'Clarified pear, elderflower, gentle sea salt, 3.8% ABV',
        badge: '¥78'
      },
      {
        title: 'Blue Sky Milk Punch',
        sub: 'Butterfly pea whey, white rum, bergamot, 7.5% ABV',
        badge: '¥88'
      },
      {
        title: 'Sage Orbit Tonic',
        sub: 'Garden sage hydrosol, gentian root, sparkling water',
        badge: '¥58 / 0%'
      }
    ],
    ctaLabel: 'View Full Bar Menu'
  }
];
