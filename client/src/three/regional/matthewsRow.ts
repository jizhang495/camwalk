import type { Home, HomeChange, HomeOptions, WallPlan } from './homeTypes'

// The town house of St Matthew's Gardens, built about 2000 and repeated all
// round the square. From its window end W to its store end S it is five metres
// wide: sash, front door in an open porch, boarded store. Sizes were read off
// squared-up photographs of 92 (June 2025) and 141 (February 2024), heights off
// the Environment Agency survey flown on 11 December 2019.
const white = '#ebe8df'
const lead = '#8b9498'
// Even buff brick of about 2000. The stock scan is far too mottled, so take its relief alone.
const brick = 'painted:#cfb38c'

/** Heights over the pavement. Most backs are one long slope, those of the north block a second mansard. */
export const longBack = { ridgeAt: 2.9, rearEaves: 5.5, depth: 7.3 } satisfies HomeOptions
/**
 * The mapped fronts step by a few centimetres. So each house keeps a mansard of its own, with the ridge
 * in the middle. No photograph shows the back. The survey has two bumps to a house on the rear slope of 10,
 * 12, 22 and 24, two metres or so apart, so all of them have two dormers there. Their size is that in front.
 */
export const steepBack = {
  crown: 3.65,
  depth: 7.3,
  rearDormers: [
    [0.3, 0.6, 2, 7.45, 0.5],
    [0.74, 0.6, 2, 7.45, 0.5],
  ],
} satisfies HomeOptions
export const townRow = {
  type: 'mansardRow',
  eaves: 6.5,
  knee: [1.7, 0.5],
  ridge: 9.3,
  depth: 7.3,
  overhang: 0.05,
  thrift: true,
  wall: brick,
  // Segmental heads, courses and the cogged cornice are of the same brick, seen in a slightly warmer light.
  lintel: 'painted:#d5bb92',
  arch: 'segment',
  allHeads: true,
  dentil: 'painted:#cbae88',
  cogged: 'eaves',
  band: 'painted:#cbae88',
  bandAt: [5.62],
  bandHigh: 0.15,
  cover: 'slate:#55595e',
  crest: '#5a5e63',
  trim: lead,
  gutter: lead,
  pipe: '#26292b',
  upstand: lead,
  frame: '#f0efea',
  sill: white,
  glazing: 'sash',
  panes: [2, 1],
  heads: [2.3, 4.85],
  tall: [1.45, 1.5],
  door: 2.35,
  porch: 'recess',
  porchSize: [0.95, 0.75],
  stepColour: '#8a867c',
  doorStyle: 'tall',
  paint: white,
  lower: [[0.18, 0.85, 1]],
  upperWindows: [
    [0.18, 0.85, 1],
    [0.75, 0.85, 1],
  ],
  dormerWall: `board:${white}`,
  stack: 'middle',
  stackWall: 'render:#dccfae',
  stackHigh: 1.05,
  pots: 1,
  garden: 'open',
  paving: 'flags',
  // Railings stand on one course of dark blue bricks.
  gardenWall: 'painted:#43464a',
  railFoot: 0.12,
  drive: 'none',
  bins: false,
} satisfies HomeChange & { type: 'mansardRow' }

type Hex = `#${string}`
type Window = NonNullable<HomeOptions['dormers']>[number]
/** Three white dormers. The glass has two rows of panes in some houses and three in others. */
export const dormers = (tall: boolean): Window[] =>
  [0.18, 0.46, 0.75].map((at): Window => (tall ? [at, 0.55, 2, 7.72, 0.82] : [at, 0.6, 2, 7.45, 0.5]))

type Patch = NonNullable<HomeOptions['patches']>[number]
/** Boarded store door flush with the wall, and the blind panel between the bedroom windows. */
const trimmings = (store: Hex, head: number): Patch[] => [
  [0.86, 0.85, -0.3, head - 0.03, `plank:${store}`],
  [0.86, 0.97, head - 0.03, head + 0.19, 'painted:#d5bb92'],
  [0.47, 0.45, 3.35, 5.05, 'painted:#c1a680'],
  [0.47, 0.6, 3.21, 3.34, `board:${white}`],
  alarm(0.355),
]
const alarm = (at: number): Patch => [at, 0.17, 4.3, 4.6, 'board:#e3e2dc']
type Fence = NonNullable<HomeOptions['fences']>[number]
/** Black railings before the wall, open at the two doors. The first and last number are along the front. */
function railings(deep: number, ...runs: [from: number, to: number][]): Fence[] {
  const out = -deep
  return runs.flatMap(([a, b]): Fence[] => [
    ['rail', [a, out], [b, out], 0.95],
    ['rail', [a, out + 0.06], [a, -0.06], 0.95],
    ['rail', [b, out + 0.06], [b, -0.06], 0.95],
  ])
}

/**
 * Garden front, seen in photographs of 92 (June 2025), 149 (February 2026) and 17 (April 2026): a splayed
 * bay with four sashes under a white band and a small slate roof at the store end, one sash beside it and
 * two above. The real bay runs on down into the sunk yard.
 */
export function gardenFront(end: 'L' | 'R', wide: number): WallPlan {
  // From the garden the store end is on the other hand.
  const at = (u: number) => (end === 'L' ? u : 1 - u)
  const broad = Math.min(2.6, wide * 0.62)
  const middle = at((0.15 + broad / 2) / wide)
  const beside: Window = [at(0.8), 0.85, 1]
  return {
    bay: {
      shape: 'canted',
      storeys: 1,
      wide: broad,
      out: 0.65,
      top: 'hip',
      brick,
      fascia: white,
      lights: 2,
      at: middle,
    },
    lower: [beside],
    upper: [[middle, 0.85, 1], beside],
  }
}
/** Paving before the store door, which the path to the front door leaves out: low strips from the footway to the wall. */
function threshold(deep: number, from: number, to: number): Fence[] {
  const count = Math.ceil((to - from) / 0.23)
  // The kit ends a wall longer than 1.2 m in raised piers, so a deep front takes two lengths.
  const parts = deep > 1.1 ? 2 : 1,
    long = deep / parts
  return Array.from({ length: count * parts }, (_, i): Fence => {
    const u = from + 0.115 + ((to - from - 0.23) * (i % count)) / (count - 1),
      out = -0.02 - long * Math.floor(i / count)
    return ['wall', [u, out - long], [u, out], 0.05, '#8f897d']
  })
}

/**
 * Back garden as deep as an Ordnance Survey extract of the row 85 to 155 shows it, between board fences.
 * Each house keeps the fence on its left, seen from the street, and the one at the end.
 */
type Plot = {
  deep: number
  left?: boolean
  right?: boolean
  end?: 'fence' | 'hedge' | false
  /** Two rows meet in a corner here. One of the two houses draws the fence which halves it. */
  halved?: boolean
}
function boards(wide: number, depth: number, { deep, left = true, right, end = 'fence', halved }: Plot) {
  const [near, far] = [depth + 0.08, depth + deep]
  const list: Fence[] = []
  if (left) list.push(['fence', [0, near], [0, far - 0.06], 1.8])
  if (right) list.push(['fence', [wide, near], [wide, far - 0.06], 1.8])
  if (end) list.push([end, [0.02, far], [wide - 0.02, far], 1.8])
  // From the corner where the two back walls meet, clear of the bay.
  if (halved)
    list.push([
      'fence',
      left ? [wide - 0.8, near + 0.8] : [0.8, near + 0.8],
      [left ? 0.1 : wide - 0.1, far - 0.1],
      1.8,
    ])
  return list
}

type About = {
  /** Colours of the front door and the store. */
  door?: Hex
  store?: Hex
  /** Without a lower ground floor there is no sunk yard and no railing. */
  yard?: boolean
  /** From the wall to the railing, which stands at the back of the footway. */
  deep?: number
  plot?: Plot
  change?: HomeChange
}
/**
 * One house by its width. `L` has the sash at the left end seen from the street and the store at the
 * right, `R` the other way round.
 */
export function townHouse(
  id: string,
  end: 'L' | 'R',
  wide: number,
  { door = '#3a4046', store = white, yard = true, deep = 1, plot, change = {} }: About = {}
): Home {
  const at = (u: number) => (end === 'L' ? u : wide - u)
  const run = (a: number, b: number): [number, number] => (end === 'L' ? [at(a), at(b)] : [at(b), at(a)])
  const depth = change.depth ?? 7.3
  const yards = [run(0.07, 1.6), run(3.1, wide * 0.86 - 0.52)]
  return [
    id,
    end,
    {
      paint: door,
      patches: trimmings(store, change.heads?.[0] ?? townRow.heads[0]),
      fences: [
        ...(yard ? railings(deep, ...yards) : []),
        ...threshold(deep, ...run(wide * 0.86 - 0.48, wide)),
        ...(plot ? boards(wide, depth, plot) : []),
      ],
      walls: {
        left: {},
        right: {},
        rear: gardenFront(end, wide),
      },
      ...change,
    },
  ]
}

/** The end house beside the middle block is 3.8 m wide and has a door and one sash. */
export function narrowHouse(
  id: string,
  end: 'L' | 'R',
  wide: number,
  plot: Plot,
  change: HomeChange = {}
): Home {
  const house = townHouse(id, end, wide, { change })
  const [from, to] = end === 'L' ? [1.7, wide - 0.07] : [0.07, wide - 1.7]
  return [
    id,
    end,
    {
      ...house[2],
      door: 0.95,
      lower: [[0.66, 0.85, 1]],
      upperWindows: [[0.53, 0.8, 1, 4.85, 1.1]],
      dormers: [
        [0.29, 0.6, 2, 7.45, 0.5],
        [0.73, 0.6, 2, 7.45, 0.5],
      ],
      patches: [alarm(0.25)],
      fences: [...railings(1, [from, to]), ...boards(wide, 7.3, plot)],
    },
  ]
}
