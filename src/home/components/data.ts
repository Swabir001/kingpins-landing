export const LOGO = '/photos/logo.webp'

/** The venue's own photos — served locally as WebP for fast loading. */
export const IMG = {
  floorBright: '/photos/floor-bright.webp',
  reception: '/photos/reception.webp',
  snackBar: '/photos/snack-bar.webp',
  bowlingAction: '/photos/bowling-action.webp',
  floorNight: '/photos/floor-night.webp',
  basketball: '/photos/basketball.webp',
  neonBikes: '/photos/neon-bikes.webp',
  kidRider: '/photos/kid-rider.webp',
  ps5: '/photos/ps5.webp',
  pool: '/photos/pool.webp',
  racingFloor: '/photos/racing-floor.webp',
  mocktail: '/photos/mocktail.webp',
}

export const WHATSAPP =
  'https://wa.me/254101341600?text=Hi%20Kingpins%2C%20I%27d%20like%20to%20book%20a%20lane'
export const PHONE_TEL = 'tel:+254101341600'
export const PHONE_LABEL = '0101 341 600'
export const DIRECTIONS =
  'https://www.google.com/maps/dir/?api=1&destination=Kingpins+Bowling+Arcade+Mombasa'
export const MAP_EMBED =
  'https://maps.google.com/maps?q=Kingpins%20Bowling%20Arcade%20Mombasa&z=16&output=embed'
export const INSTAGRAM = 'https://instagram.com/kingpinske'
export const TIKTOK = 'https://tiktok.com/@kingpinske'

export type Neon = 'blue' | 'pink' | 'green' | 'red'

export type Activity = {
  id: string
  title: string
  line: string
  price?: string
  src: string | null
  file: string
  /** object-position used to crop the photo to the subject */
  pos?: string
  neon: Neon
}

export const ACTIVITIES: Activity[] = [
  {
    id: 'bowling',
    title: 'Bowling',
    line: 'Grab a ball, find your lane, and pretend you meant that spare.',
    price: 'From KES 800',
    src: IMG.bowlingAction,
    file: 'bowling-action.jpg',
    pos: '50% 84%',
    neon: 'red',
  },
  {
    id: 'arcade',
    title: 'Arcade',
    line: 'Rows of neon cabinets and one rule: one more go.',
    price: 'KES 150 a coin',
    src: IMG.floorNight,
    file: 'arcade-floor.jpg',
    pos: '30% 60%',
    neon: 'pink',
  },
  {
    id: 'basketball',
    title: 'Basketball shootout',
    line: 'A clock, a pile of balls and a lot of trash talk.',
    price: 'Arcade coins',
    src: IMG.basketball,
    file: 'basketball.jpg',
    pos: '50% 30%',
    neon: 'pink',
  },
  {
    id: 'racing',
    title: 'Racing games',
    line: 'Hop on a bike, lean into the turns, blame the handlebars when you lose.',
    price: 'Arcade coins',
    src: IMG.neonBikes,
    file: 'racing.jpg',
    pos: '50% 55%',
    neon: 'green',
  },
  {
    id: 'kids',
    title: "Kids' games",
    line: 'Smaller riders, same big grins. Plenty here for the little ones.',
    price: 'Arcade coins',
    src: IMG.kidRider,
    file: 'kids-arcade.jpg',
    pos: '50% 40%',
    neon: 'blue',
  },
  {
    id: 'ps5',
    title: 'PS5',
    line: 'FIFA with the boys. Winner stays on.',
    price: 'From KES 400',
    src: IMG.ps5,
    file: 'ps5.jpg',
    pos: '50% 18%',
    neon: 'blue',
  },
  {
    id: 'pool',
    title: 'Pool',
    line: 'Rack them up by the windows and call your pocket.',
    price: 'KES 250 a game',
    src: IMG.pool,
    file: 'pool.jpg',
    pos: '50% 50%',
    neon: 'green',
  },
  {
    id: 'airhockey',
    title: 'Air hockey',
    line: 'Fast, loud and over in two minutes. Best of three?',
    price: 'Arcade coins',
    src: IMG.racingFloor,
    file: 'arcade-floor.jpg',
    pos: '92% 88%',
    neon: 'blue',
  },
  {
    id: 'snacks',
    title: 'Snacks & drinks',
    line: 'Popcorn, milkshakes, coffee, ice cream and mocktails to keep you going.',
    src: IMG.mocktail,
    file: 'snacks.jpg',
    pos: '50% 45%',
    neon: 'pink',
  },
]

export const NEON_HEX: Record<Neon, string> = {
  blue: '#2D7BFF',
  pink: '#FF2BD6',
  green: '#39FF88',
  red: '#F0313C',
}
