import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { chimney, ridgeTiles, roof, type Section } from './earlStreetParts'
import { chalk, dark, gauged, lead, lowLight, sash, slate, step, steps } from './dollsCloseParts'
import { breasts, doorSteps, linkBack, type Villa } from './dollsVillasPlan'
import { roundDoor } from './emmanuelRoadParts'
import { panelledDoor } from './jesusLaneHouses'
import { brick, door, downpipe, gable, groove, onFront, type Grade } from './parkerParts'
import { climber } from './wychfieldParts'
import { slope } from './wesleyCourt'

// 4 to 20 Maids' Causeway, the seven villas of Doll's Close by Charles Humfrey,
// 1815 to 1826, listed Grade II. RCHME, City of Cambridge (1959), monument 266, has a
// measured elevation of all seven and a photograph from the west:
// https://capturingcambridge.org/barnwell/maids-causeway/maids-causeway/
// https://cambridge2000.com/cambridge2000/html/0007/P7301969.html (No 12, July 2000)
// https://capturingcambridge.org/the-kite/short-street/short-street/ (Nos 4 and 6 behind
// Causeway House, a photograph of 2026)
// Sills, bands and parapets are read from that elevation, roofs and depths from the 2022
// height survey. Estimates: the backs, the rooms between the villas and their doors,
// all door colours but that of No 12, and the brick tints, which are matched by eye.
export const villaBrick = 'stock:#c5cbc7',
  warm = 'stock:#d9d8ca',
  rubbed = 'stock:#e6e7dc',
  buff = '#cfb68a',
  red = '#a05b45'
const band = 'stone:#b5afa3',
  coping = 'stone:#aaa498'
const both = [-1, 1]
const bays = [-3.3, 0, 3.3]
/** Heights of the type: sill band, cornice, top of the parapet, break and ridge of the mansard, rear eaves. */
const T = { band: 4.22, cornice: 7.18, top: 7.95, foot: 7.6, turn: 9.55, ridge: 10.2, rear: 8.25 }
const E = 0.3,
  turn = 1.2,
  crest = 2.6

/** Doorcase with fluted pilasters, a plain frieze and a pediment. The wall needs an opening to `head`. */
export function pedimented(k: Kit, o: Opening, tint: string) {
  const { x, w, sill: foot, head, depth } = o,
    z = -depth
  for (const s of both) {
    const u = x + s * (w / 2 + 0.14)
    k.box(u, (foot + head) / 2, 0.035, 0.26, head - foot, 0.09, chalk)
    k.box(u, foot + 0.13, 0.05, 0.29, 0.26, 0.12, chalk)
    k.box(u, head - 0.03, 0.05, 0.3, 0.08, 0.13, chalk)
    for (const t of [-0.075, -0.025, 0.025, 0.075])
      panel(k, u + t, (foot + 0.28 + head - 0.12) / 2, 0.082, 0.02, head - foot - 0.42, '#b9b6aa')
    k.box(x + s * (w / 2 - 0.03), (foot + head) / 2, z / 2 + 0.02, 0.07, head - foot, depth, chalk)
  }
  const wide = w + 0.62
  k.box(x, head + 0.12, 0.05, wide - 0.04, 0.22, 0.12, chalk)
  k.box(x, head + 0.27, 0.11, wide + 0.14, 0.08, 0.24, chalk)
  const l = head + 0.31,
    rise = 0.36,
    half = wide / 2 + 0.05
  k.tri([x - half, l, 0.1], [x + half, l, 0.1], [x, l + rise, 0.1], chalk)
  for (const s of both) {
    const tilt = -s * Math.atan2(rise, half),
      long = Math.hypot(rise, half)
    k.box(x + (s * half) / 2, l + rise / 2 + 0.03, 0.115, long + 0.05, 0.075, 0.25, chalk, 0, 0, tilt)
    k.box(x + (s * half) / 2, l + rise / 2 + 0.085, 0.12, long + 0.06, 0.03, 0.28, lead, 0, 0, tilt)
  }
  k.box(x, head - 0.03, z + 0.05, w - 0.08, 0.06, 0.12, chalk)
  panelledDoor(
    k,
    x,
    foot + 0.02,
    w - 0.12,
    head - foot - 0.08,
    z + 0.01,
    'enamel:' + tint,
    [
      [0.05, 0.37],
      [0.43, 0.77],
      [0.81, 0.96],
    ],
    groove(tint)
  )
}

/** Small light over the slates with a pair of casements under a low gable. */
function dormer(k: Kit, x: number, z: number, low: number) {
  const w = 1.16,
    h = 0.98,
    y = low + h / 2,
    deep = 0.95
  k.box(x, y, z - deep / 2, w, h, deep, chalk)
  for (const s of both) {
    const u = x + s * 0.255
    panel(k, u, y + 0.01, z + 0.012, 0.42, h - 0.2, 'glass:#46525d', 1, 0.7)
    panel(k, u, y + 0.01, z + 0.02, 0.022, h - 0.2, chalk)
    for (const t of [-0.13, 0.13]) panel(k, u, y + 0.01 + t, z + 0.021, 0.42, 0.02, chalk)
  }
  const top = low + h,
    half = w / 2 + 0.07,
    a: Point = [x, top + 0.2, z + 0.07]
  k.tri([x - half, top, z + 0.05], [x + half, top, z + 0.05], [x, top + 0.19, z + 0.05], chalk)
  k.box(x, top - 0.01, z + 0.03, 2 * half, 0.045, 0.09, chalk)
  for (const s of both)
    slope(k, lead, [x + s * half, top + 0.02, z + 0.07], [x + s * half, top + 0.02, z - deep], [x, top + 0.2, z - deep - 0.1], a)
}

/** Roof line from the parapet back to the rear eaves, as metres back and height. */
const mansard = (deep: number, rear = T.rear): Section => [
  [E, T.foot],
  [turn, T.turn],
  [crest, T.ridge],
  [deep, rear],
]

type Rear = (Opening & { door?: string })[]
/** Rear wall between two points along the house, seen from the garden. Openings count from its left end. */
export function back(k: Kit, [l, r]: Vec2, v: number, base: number, top: number, tint: string, holes: Rear) {
  brick(k, [r, v], [l, v], base, top, tint, holes, (o) => {
    const d = (o as Rear[number]).door
    if (d) return door(k, o, 'enamel:' + d, { light: 0.32, bars: 3 })
    sash(k, o, Math.round(o.x * 2))
    gauged(k, o, rubbed)
  })
}

type Look = {
  tint: string
  door: string
  pots?: string[][]
  /** Everything behind the front range, with its rear wall. */
  rear?: (k: Kit, base: number, grade: Grade) => void
}

/** The brick wall between two villas with the low room behind it. It runs east of the front. */
function link(k: Kit, v: Villa, base: number, grade: Grade, tint: string) {
  if (!v.link) return
  const { w, high, deep, door: paintwork } = v.link,
    n = -linkBack,
    far = n - deep,
    low = high - 1.15,
    l = -w - 0.05,
    r = 0.02,
    at = w / 2 + 0.1,
    ground = grade(-w / 2, 0)
  brick(
    k,
    [l, n],
    [r, n],
    base,
    high,
    tint,
    paintwork ? [opening(at, 0.92, ground + 0.12, ground + 2.3, 0.12)] : [],
    (o) => {
      door(k, o, 'enamel:' + paintwork, { light: 0.02, bars: 1 })
      gauged(k, o, rubbed)
      k.box(o.x, o.sill - 0.06, 0.08, o.w + 0.2, 0.14, 0.4, step)
    },
    tint
  )
  k.box((l + r) / 2, high + 0.03, n - 0.12, r - l, 0.08, 0.34, coping)
  brick(k, [r, n - 0.24], [l, n - 0.24], low, high, tint)
  const y = high - 0.22
  slope(k, slate, [l, y, n - 0.2], [r, y, n - 0.2], [r, low, far - 0.12], [l, low, far - 0.12])
  brick(k, [r, far], [l, far], base, low + 0.02, tint)
}

export function villaFront(k: Kit, v: Villa, base: number, grade: Grade, look: Pick<Look, 'tint' | 'door'>) {
  const { w } = v,
    c = w / 2,
    { tint } = look,
    foot = grade(c, 0.4) + doorSteps.high,
    outer = [bays[0], bays[2]]
  const cellar = outer.map((b): Opening => {
    const y = grade(c + b, 0.2) + 0.07
    return { ...opening(c + b, 1.3, y, Math.max(y + 0.34, Math.min(0.62, y + 0.5)), 0.14), kind: 'cellar' } as Opening
  })
  const entry = { ...opening(c, 1.04, foot, 2.92, 0.2), kind: 'door' } as Opening
  brick(
    k,
    [0, 0],
    [w, 0],
    base,
    T.top,
    tint,
    [
      ...bays.map((b) => opening(c + b, 1.2, 4.4, 6.44, 0.13)),
      ...outer.map((b) => opening(c + b, 1.2, 1.12, 3.54, 0.13)),
      entry,
      ...cellar,
    ],
    (o) => {
      const { kind } = o as Opening & { kind?: string }
      if (kind === 'door') return pedimented(k, o, look.door)
      if (kind === 'cellar') {
        lowLight(k, o, 4)
        return k.box(o.x, o.head + 0.1, 0.012, o.w + 0.22, 0.2, 0.06, chalk)
      }
      sash(k, o, Math.round(o.x + v.a[0]))
      gauged(k, o, rubbed)
    }
  )
  steps(k, c, foot - 0.02, grade(c, 0.9), 1.55)
  // Stone bands in relief, with short returns at both ends.
  k.box(c, T.band, 0.02, w + 0.08, 0.17, 0.09, band)
  // The plinth course stops at the doorcase.
  for (const s of both) k.box(c + s * (0.84 + (c - 0.84) / 2), 0.86, 0.012, c - 0.84, 0.1, 0.05, band)
  k.box(c, T.cornice, 0.03, w + 0.1, 0.1, 0.12, band)
  k.box(c, T.cornice + 0.1, 0.06, w + 0.16, 0.1, 0.18, band)
  k.box(c, T.cornice + 0.17, 0.05, w + 0.13, 0.05, 0.15, coping)
  // Parapet with a coping, and its back above the gutter.
  k.box(c, T.top + 0.025, -E / 2, w + 0.04, 0.07, E + 0.08, coping)
  brick(k, [w, -E], [0, -E], T.foot - 0.15, T.top, tint)
}

/** Slates, dormers and end walls of the front range. */
function villaRoof(k: Kit, v: Villa, base: number, tint: string, section: Section, ridge = true) {
  const { w } = v,
    deep = section[section.length - 1][0]
  roof(k, { l: 0, r: w, L: 0, R: w, dl: deep, dr: deep }, section, tint, { near: 0, rear: 0.16, ends: [base, base] })
  // Ends of the parapet, in front of the slates.
  for (const [a, b] of [
    [[w, 0], [w, -E]],
    [[0, -E], [0, 0]],
  ] as [Vec2, Vec2][])
    brick(k, a, b, base, T.top, tint)
  k.box(w / 2, T.turn + 0.03, 0.03 - turn, w + 0.04, 0.09, 0.1, '#d9d6cb')
  if (ridge) ridgeTiles(k, 0, w, crest, T.ridge)
  for (const b of bays) dormer(k, w / 2 + b, -0.42, T.top - 0.02)
}

const four = [buff, buff, red, buff]
/** One stack stands on each end wall, across the ridge. */
function ends(k: Kit, w: number, pots: string[][], tint: string, top = 11.35, back = 2.5) {
  for (const [x, row] of [
    [0.31, pots[0]],
    [w - 0.31, pots[1]],
  ] as [number, string[]][])
    chimney(k, x, back, [0.62, 1.5], 7, top, row, tint, 0.62)
}
const gutter = (k: Kit, l: number, r: number, v: number, y: number) =>
  k.box((l + r) / 2, y, v, r - l, 0.1, 0.11, dark)

/** A wing behind the front range with a gable to the garden. `y` holds its eaves on the east and west, and its ridge. */
function wing(
  k: Kit,
  [l, r]: Vec2,
  [near, far]: Vec2,
  base: number,
  y: { l: number; r: number; ridge: number; at: number },
  tint: string,
  holes: Rear,
  /** The ridge runs on into the slates of the front range. */
  into = 1.4,
  /** Where one side comes down low, the wall east of this place is square up to its windows. */
  split = r
) {
  const o = 0.14,
    fall = (a: number, b: number) => (y.ridge - a) / Math.abs(b),
    [fl, fr] = [fall(y.l, y.at - l), fall(y.r, r - y.at)]
  slope(k, slate, [l - o, y.l - o * fl, far - o], [l - o, y.l - o * fl, near + 0.3], [y.at, y.ridge, near + into], [y.at, y.ridge, far - o])
  slope(k, slate, [r + o, y.r - o * fr, near + 0.3], [r + o, y.r - o * fr, far - o], [y.at, y.ridge, far - o], [y.at, y.ridge, near + into])
  k.box(y.at, y.ridge + 0.02, (near + into + far) / 2, 0.19, 0.09, near + into - far, 'slate:#77767a')
  brick(k, [l, far], [l, near], base, y.l, tint)
  brick(k, [r, near], [r, far], base, y.r, tint)
  const edge = y.r + (r - split) * fr - 0.04,
    square = Math.min(y.l, edge) - 0.06
  back(k, [l, split], far, base, square, tint, holes)
  gable(
    k,
    [split, far],
    [l, far],
    square,
    [
      [0, edge],
      [split - y.at, y.ridge - 0.04],
      [split - l, y.l - 0.04],
    ],
    tint
  )
  if (split < r)
    gable(
      k,
      [r, far],
      [split, far],
      base,
      [
        [0, y.r - 0.04],
        [r - split, edge],
      ],
      tint
    )
}
/** A low room with a roof that falls to the garden. */
function lowRoom(k: Kit, [l, r]: Vec2, [near, far]: Vec2, base: number, [high, low]: Vec2, tint: string, holes: Rear) {
  slope(k, slate, [r + 0.1, high, near], [l - 0.1, high, near], [l - 0.1, low - 0.04, far - 0.14], [r + 0.1, low - 0.04, far - 0.14])
  gutter(k, l - 0.1, r + 0.1, far - 0.18, low - 0.05)
  const side: [number, number][] = [
    [0, low - 0.04],
    [near - far, high - 0.04],
  ]
  gable(k, [l, far], [l, near], base, side, tint)
  gable(
    k,
    [r, near],
    [r, far],
    base,
    [
      [0, high - 0.04],
      [near - far, low - 0.04],
    ],
    tint
  )
  back(k, [l, r], far, base, low, tint, holes)
}
const upstairs = (x: number, w = 1): Opening => opening(x, w, 4.4, 6.2, 0.1)
const downstairs = (x: number, w = 1.05): Opening => opening(x, w, 1.1, 3.1, 0.1)
const exit = (x: number, ground: number, tint = '#3c4a44') => ({
  ...opening(x, 1, ground + 0.15, ground + 2.6, 0.12),
  door: tint,
})

/** The type with its two stacks, joined to the next house. Each caller adds what stands behind it. */
function type(k: Kit, site: Feature, v: Villa, look: Look, section = mansard(v.deep)) {
  onFront(k, site, v.edge, (_, base, grade) => {
    villaFront(k, v, base, grade, look)
    villaRoof(k, v, base, look.tint, section)
    ends(k, v.w, look.pots ?? [four, [red, buff, buff]], look.tint)
    link(k, v, base, grade, look.tint)
    downpipe(k, v.w - 0.16, 0, grade(v.w - 0.1, 0.2), T.cornice - 0.1, dark)
    look.rear?.(k, base, grade)
  })
  return true
}

/** No 8, with a wing in the middle of the back. */
export const eight = (k: Kit, site: Feature, v: Villa) =>
  type(k, site, v, {
    tint: villaBrick,
    door: '#1d2320',
    rear: (k, base, grade) => {
      const [l, r, far] = [3.3, 7.8, -8.3],
        ground = grade(5, -9)
      back(k, [r, v.w], -v.deep, base, T.rear, villaBrick, [upstairs(1.7), downstairs(1.7)])
      back(k, [0, l], -v.deep, base, T.rear, villaBrick, [upstairs(1.7), exit(1.7, ground)])
      back(k, [l, r], -v.deep, 5, T.rear, villaBrick, [])
      gutter(k, 0, v.w, -v.deep - 0.2, T.rear - 0.13)
      wing(k, [l, r], [-v.deep, far], base, { l: 5.9, r: 5.9, ridge: 7.65, at: 5.55 }, villaBrick, [
        opening(2.25, 1, 3.75, 5.35, 0.1),
        opening(2.25, 1.05, 1, 2.8, 0.1),
      ], 0)
    },
  })

/** No 10, whose long wing on the east side has a roof that sweeps low towards the garden. */
export const ten = (k: Kit, site: Feature, v: Villa) =>
  type(k, site, v, {
    tint: 'stock:#cad0ca',
    door: '#22314a',
    pots: [
      [red, buff, red, buff],
      [buff, buff, buff, red],
    ],
    rear: (k, base, grade) => {
      const tint = 'stock:#cad0ca',
        ground = grade(9, -7)
      back(k, [7.1, v.w], -v.deep, base, T.rear, tint, [upstairs(1.3), upstairs(3.1), downstairs(1.3), exit(3.1, ground)])
      back(k, [0, 7.1], -v.deep, 4.4, T.rear, tint, [])
      gutter(k, 7.1, v.w, -v.deep - 0.2, T.rear - 0.13)
      wing(k, [0, 7.1], [-v.deep, -9.9], base, { l: 8.05, r: 4.75, ridge: 9.4, at: 2.35 }, tint, [upstairs(2)], 1.6, 3.9)
      lowRoom(k, [0, 7.1], [-9.9, -13.55], base, [3.45, 2.65], tint, [
        opening(1.4, 1.2, 0.95, 2.2, 0.1),
        { ...opening(3.4, 0.95, grade(3.4, -14) + 0.1, 2.3, 0.1), door: '#46534c' },
        opening(5.5, 1.2, 0.95, 2.2, 0.1),
      ])
    },
  })

/** No 12, doubled in depth under two roofs that run back from a valley behind the front range. */
export const twelve = (k: Kit, site: Feature, v: Villa) => {
  const tint = 'stock:#c0c5c0',
    w = v.w,
    far = -12.75,
    valley = -5.35,
    half = w / 2
  return type(
    k,
    site,
    v,
    {
      tint,
      door: '#1a2236',
      pots: [
        [buff, red, buff],
        [red, red, buff, buff],
      ],
      rear: (k, base, grade) => {
        const eaves = 8.15,
          ridge = 10.05,
          mid = 8.95,
          low = 7.75,
          ground = grade(half, far - 0.5)
        brick(k, [0, far], [0, valley], base, eaves, tint)
        brick(k, [w, valley], [w, far], base, eaves, tint)
        for (const [l, r, a, b] of [
          [0, half, eaves, mid],
          [half, w, mid, eaves],
        ]) {
          const c = (l + r) / 2,
            top: Point = [c, ridge, valley - 1.9],
            end: Point = [c, ridge, far - 0.12],
            [p, q] = [l ? l : -0.14, l ? w + 0.14 : r],
            [y, z] = [l ? a : a - 0.09, l ? b - 0.09 : b]
          slope(k, slate, [p, y, far - 0.12], [p, y, valley + 0.1], top, end)
          slope(k, slate, [q, z, valley + 0.1], [q, z, far - 0.12], end, top)
          slope(k, slate, [p, y, valley + 0.1], [q, z, valley + 0.1], top)
          k.box(c, ridge + 0.02, (valley - 1.9 + far) / 2, 0.19, 0.09, valley - 1.9 - far, 'slate:#77767a')
          gable(k, [r, far], [l, far], low, [[0, b - 0.04], [half / 2, ridge - 0.04], [half, a - 0.04]], tint)
        }
        brick(k, [0, valley], [w, valley], 7.4, eaves - 0.08, tint)
        for (const x of [-0.17, w + 0.17]) k.box(x, eaves - 0.13, (far + valley) / 2, 0.11, 0.1, valley - far, dark)
        back(k, [0, w], far, base, low, tint, [
          upstairs(2),
          upstairs(half),
          upstairs(w - 2),
          downstairs(2, 1.2),
          exit(half, ground, '#e4e2d8'),
          downstairs(w - 2, 1.2),
        ])
        chimney(k, 0.4, 9.2, [0.62, 1.2], 7.5, 11.1, [red, buff], tint, 0.6)
        // The creeper of July 2000 lies over the ground floor and leaves its windows free.
        for (const [l, r, a, b, seed] of [
          [1.1, w - 1.0, 3.66, 4.55, 3],
          [2.95, half - 0.86, 0.35, 4.75, 5],
          [half + 0.86, w - 2.95, 0.35, 4.75, 8],
        ])
          climber(k, [l, r], [a, b], { seed, thick: 0.1, size: 0.36, leaves: 9, tints: ['#8fa862', '#a3b56c', '#7f9a58', '#b1ba74'] })
      },
    },
    [
      [E, T.foot],
      [turn, T.turn],
      [crest, T.ridge],
      [-valley, 7.7],
    ]
  )
}

/** No 14. The roof runs lower over the deeper rooms at the back. */
export const fourteen = (k: Kit, site: Feature, v: Villa) =>
  type(k, site, v, {
    tint: 'stock:#c8cdc8',
    door: '#5b1f24',
    pots: [
      [red, red, buff, red],
      [buff, red],
    ],
    rear: (k, base, grade) => {
      const tint = 'stock:#c8cdc8',
        [l, r, far] = [0.4, 8.7, -7.3],
        low = 7.55,
        ground = grade(4, -8)
      back(k, [r, v.w], -v.deep, base, T.rear, tint, [upstairs(1.4), exit(1.4, ground, '#28343a')])
      back(k, [0, l], -v.deep, base, T.rear, tint, [])
      slope(k, slate, [r + 0.1, 8.33, -v.deep + 0.2], [l - 0.1, 8.33, -v.deep + 0.2], [l - 0.1, low - 0.05, far - 0.14], [r + 0.1, low - 0.05, far - 0.14])
      gable(k, [l, far], [l, -v.deep], base, [[0, low], [-v.deep - far, 8.2]], tint)
      gable(k, [r, -v.deep], [r, far], base, [[0, 8.2], [-v.deep - far, low]], tint)
      gutter(k, l - 0.1, r + 0.1, far - 0.19, low - 0.07)
      gutter(k, r, v.w, -v.deep - 0.2, T.rear - 0.13)
      back(k, [l, r], far, base, low, tint, [upstairs(1.6), upstairs(4.15), upstairs(6.7), downstairs(0.95)])
      // The low garden room is hardly visible in the survey. Its glass is an estimate.
      lowRoom(k, [0.9, 6.9], [far, far - 2.45], base, [2.95, 2.35], tint, [
        opening(1.5, 1.7, 0.7, 2.05, 0.1),
        { ...opening(3.2, 0.95, grade(4, far - 3) + 0.08, 2.15, 0.1), door: '#e6e4da' },
        opening(4.8, 1.7, 0.7, 2.05, 0.1),
      ])
    },
  })

/** No 16, the twin of No 8 with a longer wing. */
export const sixteen = (k: Kit, site: Feature, v: Villa) =>
  type(k, site, v, {
    tint: 'stock:#c3c9c6',
    door: '#20382f',
    pots: [
      [buff, buff, red, buff],
      [red, buff, buff, red],
    ],
    rear: (k, base, grade) => {
      const tint = 'stock:#c3c9c6',
        [l, r] = [3.7, 7.95],
        ground = grade(5, -9)
      back(k, [r, v.w], -v.deep, base, T.rear, tint, [upstairs(1.8), downstairs(1.8)])
      back(k, [0, l], -v.deep, base, T.rear, tint, [upstairs(1.8), exit(1.8, ground, '#34424c')])
      back(k, [l, r], -v.deep, 5, T.rear, tint, [])
      gutter(k, 0, v.w, -v.deep - 0.2, T.rear - 0.13)
      wing(k, [l, r], [-v.deep, -8.35], base, { l: 5.95, r: 5.95, ridge: 7.55, at: (l + r) / 2 }, tint, [
        opening(2.1, 1, 3.8, 5.4, 0.1),
      ], 0)
      lowRoom(k, [l, r], [-8.35, -12.1], base, [3.35, 2.6], tint, [
        opening(1.2, 1.1, 0.95, 2.2, 0.1),
        { ...opening(3, 0.95, grade(5, -12.8) + 0.1, 2.3, 0.1), door: '#53483d' },
      ])
    },
  })

/** Nos 18 and 20, two houses behind one front, under a mansard with a flat top. Their doors are at the ends. */
export function eighteen(k: Kit, site: Feature, v: Villa) {
  const tint = 'stock:#c9cdc5',
    { w } = v,
    n = -v.deep
  onFront(k, site, v.edge, (_, base, grade) => {
    villaFront(k, v, base, grade, { tint, door: '#24303f' })
    const flat = 10.05,
      section: Section = [
        [E, T.foot],
        [turn, T.turn],
        [2, flat, 'matte:#5d6064'],
        [v.deep - 2, flat],
        [v.deep - 1, T.turn],
        [v.deep, 8.15],
      ]
    villaRoof(k, v, base, tint, section, false)
    ends(k, w, [four, [red, buff, red, buff]], tint, 11.3, 2.9)
    ends(k, w, [[buff, red, buff], four], tint, 11.2, 8.4)
    gutter(k, 0, w, n - 0.2, 8.02)
    back(k, [0, w], n, base, 8.15, tint, [
      ...[1.7, 4.6, w - 4.6, w - 1.7].map((x) => upstairs(x)),
      ...[1.7, w - 1.7].map((x) => downstairs(x, 1.2)),
      exit(4.6, grade(8, n - 0.5), '#2f4a3e'),
      exit(w - 4.6, grade(4, n - 0.5), '#2b3b4f'),
    ])
    downpipe(k, w - 0.16, 0, grade(w - 0.1, 0.2), T.cornice - 0.1, dark)
  })
  return true
}

/** Nos 4 and 6 have three full storeys under a slate roof with tall stacks. The west end of the roof is cut to a half hip. */
export function pair(k: Kit, site: Feature, v: Villa) {
  const { w } = v,
    n = -v.deep,
    c = w / 2,
    eaves = 11.15,
    ridge = 14.05,
    R = n / 2,
    fall = (ridge - eaves) / -R,
    cut = 2.35,
    hip = eaves + cut * fall,
    o = 0.36,
    tip = w - 2.7
  onFront(k, site, v.edge, (_, base, grade) => {
    const foot = grade(c, 0.4) + doorSteps.high,
      outer = [bays[0], bays[2]]
    const cellar = outer.map((b): Opening => {
      const y = grade(c + b, 0.2) + 0.07
      return { ...opening(c + b, 1.3, y, Math.max(y + 0.34, Math.min(0.62, y + 0.5)), 0.14), kind: 'cellar' } as Opening
    })
    const spring = 2.42,
      half = 0.52
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      eaves,
      warm,
      [
        ...bays.map((b) => opening(c + b, 1.1, 8.65, 10.4, 0.13)),
        ...bays.map((b) => opening(c + b, 1.15, 4.75, 6.85, 0.13)),
        ...outer.map((b) => opening(c + b, 1.2, 1.12, 3.54, 0.13)),
        { ...opening(c, 2 * half, foot, spring + half, 0.22), kind: 'door' } as Opening,
        ...cellar,
      ],
      (q) => {
        const { kind } = q as Opening & { kind?: string }
        if (kind === 'door')
          return roundDoor(k, q.x, foot, {
            a: half,
            spring,
            depth: 0.22,
            wall: warm,
            ring: rubbed,
            tint: 'enamel:#1d2b28',
            groove: groove('#1d2b28'),
            ribs: 5,
            impost: band,
          })
        if (kind === 'cellar') {
          lowLight(k, q, 4)
          return k.box(q.x, q.head + 0.1, 0.012, q.w + 0.22, 0.2, 0.06, chalk)
        }
        sash(k, q, Math.round(q.x))
        gauged(k, q, rubbed)
      }
    )
    steps(k, c, foot - 0.02, grade(c, 0.9), 1.55)
    for (const y of [T.band, 7.75]) {
      k.box(c, y, 0.02, w + 0.08, 0.17, 0.09, band)
      k.box(w, y, n / 2, 0.09, 0.17, v.deep, band)
    }
    // Side walls up to the slates.
    const line = (d: number) => eaves + (d < -R ? d : v.deep - d) * fall - 0.05
    gable(k, [0, n], [0, 0], base, [[0, eaves], [-R, ridge - 0.05], [v.deep, eaves]], warm)
    const window = opening(5.9, 0.95, 8.65, 10.2, 0.1)
    brick(k, [w, 0], [w, n], base, eaves, warm, [window], (q) => {
      sash(k, q, 1)
      gauged(k, q, rubbed)
    })
    gable(k, [w, 0], [w, n], eaves, [[0, eaves], [cut, line(cut)], [v.deep - cut, line(cut)], [v.deep, eaves]], warm)
    // Slates: two long slopes, and the small hip over the west wall.
    for (const s of [1, -1]) {
      const V = (d: number) => (s > 0 ? -d : n + d)
      slope(
        k,
        slate,
        [-0.05, eaves - o * fall, V(-o)],
        [w + 0.06, eaves - o * fall, V(-o)],
        [w + 0.06, hip, V(cut)],
        [tip, ridge, R],
        [-0.05, ridge, R]
      )
    }
    const e = 0.3,
      drop = (e * (ridge - hip)) / (w - tip)
    slope(k, slate, [w + e, hip - drop, -cut + e * 0.4], [w + e, hip - drop, n + cut - e * 0.4], [tip, ridge, R])
    for (const s of [1, -1]) {
      const z = s > 0 ? -cut : n + cut
      k.tri([w + 0.06, hip, z], [w + e, hip - drop, z + s * e * 0.4], [tip, ridge, R], slate)
      k.rod(w + 0.1, hip + 0.02, z, tip, ridge + 0.02, R, 0.06, 'slate:#77767a', 6)
    }
    k.box(w + e - 0.02, hip - drop - 0.05, n / 2, 0.11, 0.1, v.deep - 2 * cut + 0.2, dark)
    ridgeTiles(k, 0, tip, -R, ridge)
    // Boarded eaves on small brackets, with a black gutter.
    for (const s of [1, -1]) {
      const z = s > 0 ? 0 : n
      k.box(c, eaves - 0.16, z + s * 0.17, w + 0.1, 0.05, 0.36, '#3a3631')
      k.box(c, eaves - 0.13, z + s * (o + 0.03), w + 0.14, 0.1, 0.11, dark)
      for (let i = 0; i <= 16; i++) k.box(0.1 + (i * (w - 0.2)) / 16, eaves - 0.24, z + s * 0.14, 0.07, 0.12, 0.26, '#3a3631')
    }
    // Two breasts run up the west wall, and two stacks rise from the east gable.
    const pale = [buff, buff, buff, buff]
    for (const d of breasts) {
      k.box(w + 0.16, (base + 7.7) / 2, -d, 0.44, 7.7 - base, 1.56, warm)
      k.box(w + 0.15, (7.7 + 12.2) / 2, -d, 0.42, 4.5, 1.4, warm)
      k.box(w + 0.17, 10.2, -d, 0.5, 0.09, 1.48, warm)
      chimney(k, w + 0.02, d, [0.68, 1.36], 11.6, 15.7, pale, warm, 0.72)
      k.box(w + 0.02, 15.1, -d, 0.74, 0.07, 1.42, warm)
    }
    for (const d of [3.4, 7.6]) chimney(k, 0.34, d, [0.66, 1.4], 11.4, 15.5, pale, warm, 0.7)
    downpipe(k, w - 0.2, 0, grade(w - 0.2, 0.2), eaves - 0.2, dark)
    back(k, [0, w], n, base, eaves, warm, [
      ...[1.9, c, w - 1.9].map((x) => opening(x, 1.05, 8.65, 10.3, 0.1)),
      ...[1.9, c, w - 1.9].map((x) => opening(x, 1.1, 4.75, 6.7, 0.1)),
      ...[1.9, w - 1.9].map((x) => downstairs(x, 1.2)),
      exit(c, grade(c, n - 0.5), '#2f3e39'),
    ])
    link(k, v, base, grade, 'stock:#ccd0c8')
  })
  return true
}
