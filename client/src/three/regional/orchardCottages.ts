import { rng } from '../../art/pixel'
import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { walkHeight } from '../walkHeight'
import { gault, plainLight } from './earlStreetParts'
import { streetPlate } from './emmanuelRoadParts'
import { boxDormer, houseSash, panelledDoor } from './jesusLaneHouses'
import { cottages, homes, run, stacks } from './orchardPlan'
import { both, brick, downpipe, gable, groove, onFront, pipe, stack, wall } from './parkerParts'
import { wallIvy } from './wallIvy'
import { slope } from './wesleyCourt'

// The cottages which Charles Humfrey built about 1825: 1 to 13A Orchard Street in one
// curved range, and No. 16, which was cut off from them by Clarendon Street.
// https://www.geograph.org.uk/photo/6606547 (17 September 2020), doors, hoods and sashes
// https://www.geograph.org.uk/photo/1824583 (24 April 2010), shutters of No. 2 and the tiles
// https://www.geograph.org.uk/photo/5365166 (21 April 2017), wisteria on No. 13
// https://www.geograph.org.uk/photo/7088361 (5 February 2022), the east end and the rear
// https://www.geograph.org.uk/photo/5513925 (27 August 2017), the west gable of No. 16
// Listed Grade II, entries 1331895 and 1126116. Heights follow the 2022 height survey.
// Doors, curtains and rear windows differ from house to house. Those not seen are estimates.
const tile = 'slate:#c4a084',
  ridge = 'slate:#a87f6b',
  white = '#efece3',
  red = '#a85a43',
  buff = '#cbb084',
  iron = 'metal:#272722'
export const eaves = 2.52

// Section of the mansard: metres behind the front, then heights above the pavement. The
// lower slope curves outwards over the wall, then stands almost upright. In the long range
// the rear slope meets a low lean-to along the yards.
const range: Vec2[] = [
  [-0.22, 2.44],
  [0.3, 2.86],
  [0.64, 3.45],
  [0.92, 4.15],
  [1.3, 4.84],
  [2.5, 5.9],
  [3.7, 4.84],
  [4.08, 4.15],
  [4.36, 3.45],
  [4.66, 2.98],
  [6.3, 2.46],
]
const single: Vec2[] = [
  ...range.slice(0, 5),
  [2.65, 5.95],
  ...range
    .slice(0, 5)
    .reverse()
    .map(([d, y]): Vec2 => [5.3 - d, y]),
]
type Section = { rows: Vec2[]; depth: number; ridge: number }
const shares = (rows: Vec2[], depth: number, ridge: number): Section => ({
  rows: rows.map(([d, y]) => [d / depth, y]),
  depth,
  ridge,
})
const long = shares(range, 6.13, 2.5),
  short = shares(single, 5.3, 2.65)
/** Roof height at a share of the depth. */
const roofAt = ({ rows }: Section, f: number) => {
  const i = Math.max(
    1,
    rows.findIndex(([t]) => t >= f)
  )
  const [a, y] = rows[i - 1],
    [b, v] = rows[i]
  return y + ((v - y) * (f - a)) / (b - a)
}

/** Front corner, rear corner and the height of the ground there. */
type Cross = { front: Vec2; back: Vec2; lift: number }
const point = ({ front, back, lift }: Cross, f: number, y: number): Point => [
  front[0] + (back[0] - front[0]) * f,
  y + lift,
  front[1] + (back[1] - front[1]) * f,
]

/** One stretch of tiles between two cross-walls, with odd tiles of other firings. */
function tiles(k: Kit, a: Cross, b: Cross, section: Section, seed: number) {
  const { rows: profile, depth, ridge } = section
  for (let i = 1; i < profile.length; i++) {
    const [[f, y], [g, v]] = [profile[i - 1], profile[i]]
    if (f * depth < ridge - 0.1) slope(k, tile, point(a, f, y), point(b, f, y), point(b, g, v), point(a, g, v))
    else slope(k, tile, point(b, g, v), point(a, g, v), point(a, f, y), point(b, f, y))
  }
  const run = Math.hypot(b.front[0] - a.front[0], b.front[1] - a.front[1]),
    n = Math.round(run * 26),
    tints = [
      'slate:#c0765a',
      'slate:#94796b',
      'slate:#dcc29a',
      'slate:#b0634b',
      'slate:#85756b',
      'slate:#d2936c',
    ]
  for (let i = 0; i < n; i++) {
    // Even steps in both directions, on courses 0.1 m apart up the street side.
    const t = (i * 0.61803 + seed * 0.317) % 1,
      s = (i * 0.75488 + seed * 0.71) % 1,
      band = [0, 1, 1, 2, 2, 3, 4, 4, 4][i % 9]
    const [[f, y], [g, v]] = [profile[band], profile[band + 1]]
    const mix = (u: number, w: number): Point => {
      const [p, q] = [point(a, f + (g - f) * w, y + (v - y) * w), point(b, f + (g - f) * w, y + (v - y) * w)]
      return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u + 0.007, p[2] + (q[2] - p[2]) * u]
    }
    const deep = Math.hypot((g - f) * depth, v - y),
      low = Math.floor(s * (deep / 0.105)) * (0.105 / deep),
      high = Math.min(1, low + 0.1 / deep),
      wide = 0.17 / run
    const u = Math.min(1 - wide, t)
    slope(k, tints[(i * 5 + seed) % 6], mix(u, low), mix(u + wide, low), mix(u + wide, high), mix(u, high))
  }
}

/** The end wall under the mansard, from the left as seen from outside. */
function endWall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  section: Section,
  base: number,
  lift: number,
  tint: string,
  flip = false
) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const line: Vec2[] = [
    [0, roofAt(section, 0) + lift - 0.03],
    ...section.rows.slice(1, -1).map(([f, y]): Vec2 => [f * w, y + lift - 0.03]),
    [w, roofAt(section, 1) + lift - 0.03],
  ]
  gable(k, a, b, base, flip ? line.reverse().map(([d, y]): Vec2 => [w - d, y]) : line, tint)
}

type Door = { tint: string; hood?: boolean; shut?: string; bay?: boolean; four?: boolean }
const front = (tint: string, more: Partial<Door> = {}): Door => ({ tint, hood: true, ...more })
// From the west end. Only 2 and 4 are described, the colours are a mix seen along the street.
const looks: Door[] = [
  front('enamel:#e9e7df'),
  front('enamel:#dcdad0', { shut: 'enamel:#eceae2' }),
  front('enamel:#39495a'),
  front('enamel:#e4e2d8', { bay: true }),
  front('enamel:#eae8e0'),
  front('enamel:#51685a', { four: true }),
  front('enamel:#e7e5dc'),
  front('enamel:#e2e0d6', { shut: 'enamel:#8c908f' }),
  front('enamel:#ebe9e1'),
  front('enamel:#6d3034'),
  front('enamel:#e9e7de', { four: true }),
  front('enamel:#33414a'),
  front('enamel:#e5e3d9', { four: true }),
]

/** Sash in a broad white frame that stands a little out from the brickwork. */
function cottageSash(k: Kit, o: Opening, i: number, columns = 3) {
  houseSash(k, o, {
    columns,
    rows: 2,
    trim: white,
    sill: white,
    glass: ['glass:#354153', 'glass:#3b444c', 'glass:#4a5359'][i % 3],
  })
  for (const s of both)
    k.box(o.x + s * (o.w / 2 + 0.055), (o.sill + o.head) / 2, 0.012, 0.13, o.head - o.sill, 0.075, white)
  k.box(o.x, o.head + 0.075, 0.016, o.w + 0.26, 0.16, 0.09, white)
}

/** Panelled door between flat pilasters under a small pediment of sheet metal. */
function cottageDoor(k: Kit, o: Opening, { tint, hood, four }: Door) {
  const { x, w, sill, head, depth } = o
  panelledDoor(
    k,
    x,
    sill + 0.03,
    w - 0.1,
    head - sill - 0.07,
    -depth,
    tint,
    four
      ? [
          [0.07, 0.42],
          [0.52, 0.94],
        ]
      : [
          [0.05, 0.3],
          [0.38, 0.7],
          [0.77, 0.94],
        ],
    groove(tint)
  )
  k.box(x, head - 0.02, 0.03 - depth, w, 0.05, 0.1, white)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.025), (sill + head) / 2, 0.03 - depth, 0.05, head - sill, 0.1, white)
    const u = x + s * (w / 2 + 0.08)
    k.box(u, (sill + head) / 2, 0.02, 0.17, head - sill, 0.1, white)
    k.box(u, sill + 0.09, 0.026, 0.2, 0.2, 0.12, white)
    k.box(u, head - 0.05, 0.03, 0.21, 0.07, 0.13, white)
  }
  k.box(x, head + 0.07, 0.025, w + 0.36, 0.14, 0.11, white)
  k.box(x, sill - 0.05, 0.04, w + 0.3, 0.15, 0.4, 'stone:#b8b09f')
  if (!hood) return
  const a = w / 2 + 0.27,
    y = head + 0.155,
    rise = 0.17
  k.box(x, y, 0.12, 2 * a, 0.035, 0.27, white)
  k.tri([x - a, y, 0.06], [x + a, y, 0.06], [x, y + rise, 0.06], '#dedacf')
  const tilt = Math.atan2(rise, a)
  for (const s of both)
    k.box(
      x + (s * a) / 2,
      y + rise / 2 + 0.02,
      0.13,
      Math.hypot(a, rise) + 0.04,
      0.035,
      0.3,
      white,
      0,
      0,
      -s * tilt
    )
}

/** Shallow bay of No. 4 under a flat lead top. */
function modernBay(k: Kit, x: number, base: number, low: number, head: number) {
  const out = 0.32,
    line: Vec2[] = [
      [x - 0.95, 0],
      [x - 0.62, out],
      [x + 0.62, out],
      [x + 0.95, 0],
    ]
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    brick(
      k,
      a,
      b,
      base,
      head + 0.12,
      white,
      [opening(w / 2, w - 0.12, low, head, 0.05)],
      (o) => houseSash(k, o, { columns: i === 1 ? 4 : 1, rows: 2, trim: white, sill: white }),
      white
    )
    wall(k, a, b, () => k.box(0, head + 0.12, 0.02, w + 0.06, 0.09, 0.12, white))
  })
  const y = head + 0.17
  k.tri([x - 0.98, y, 0], [x - 0.64, y, out + 0.05], [x + 0.64, y, out + 0.05], 'matte:#77756f')
  k.tri([x - 0.98, y, 0], [x + 0.64, y, out + 0.05], [x + 0.98, y, 0], 'matte:#77756f')
}

const leaf = '#6f8f45'
/**
 * The old wisteria of No. 13 on the street front: twisted stems, leaves under the gutter and
 * loose shoots over the tiles. The end wall and the stack carry the rest.
 */
function wisteria(k: Kit, w: number, lift: number) {
  const bark = 'matte:#8b7a68'
  for (const [x, z, u, v, y] of [
    [w - 0.95, 0.4, w - 0.4, 0.12, 2.4],
    [w - 0.62, 0.44, w - 0.1, 0.2, 2.6],
    [w - 0.75, 0.36, w - 2.4, 0.12, 2.2],
    [w - 0.5, 0.34, w - 3.6, 0.14, 2.3],
  ] as const) {
    const mid = [(x + u) / 2 + 0.14, lift + y / 2 - 0.15, (z + v) / 2 + 0.08] as const
    k.rod(x, lift - 0.1, z, ...mid, 0.08, bark, 6)
    k.rod(...mid, u, lift + y, v, 0.055, bark, 6)
  }
  wallIvy(
    k,
    5,
    [
      [w - 5.4, lift + 2],
      [w - 3.4, lift + 1.45],
      [w - 1.6, lift + 0.95],
      [w + 0.05, lift + 0.8],
      [w + 0.05, lift + 2.62],
      [w - 5.6, lift + 2.62],
    ],
    leaf,
    { each: 4 }
  )
  let seed = 0
  for (const [x, y, z, wide, high] of [
    [w - 0.55, 2.35, 0.1, 1.6, 0.9],
    [w - 1.7, 2.3, 0.12, 1.5, 0.75],
    [w - 2.9, 2.3, 0.12, 1.4, 0.65],
    [w - 4.2, 2.35, 0.12, 1.2, 0.5],
    [w - 0.5, 3, -0.45, 1.5, 1.2],
    [w - 1.6, 2.9, -0.4, 1.3, 0.8],
    [w - 0.45, 3.9, -1, 1.4, 1.3],
    [w - 0.35, 4.9, -1.5, 1.3, 1.2],
  ] as const)
    leafyShrub(k, [x, lift + y, z], wide, high, foliage(leaf), {
      seed: (seed += 1.7),
      size: 0.42,
      cards: Math.round(34 * wide * high),
    })
  racemes(k, [w - 4.6, w, lift + 1.7, lift + 2.75], 11, (x, y) =>
    y - lift < 1.9 && x < w - 2.4 ? undefined : 0.42 + 0.1 * Math.sin(x * 9)
  )
  racemes(k, [w - 1.5, w + 0.1, lift + 2.8, lift + 5], 11, (x, y) =>
    y - lift > 3.2 && x < w - 1.05 ? undefined : 0.2 - 0.55 * (y - lift - 2.55)
  )
}
/** Hanging lilac flowers of April in loose bunches, kept to where `out` gives a wall. */
function racemes(
  k: Kit,
  [l, r, low, high]: [l: number, r: number, low: number, high: number],
  bunches: number,
  out: (x: number, y: number) => number | undefined
) {
  const lilac = ['matte:#c9c2ea', 'matte:#b5acdf', 'matte:#d8d3f0', 'matte:#a79dd4'],
    random = rng(Math.round(bunches * 7 + high * 10))
  for (let i = 0; i < bunches; i++) {
    const u = l + random(r - l),
      v = low + random(high - low),
      n = 4 + Math.floor(random(6))
    for (let j = 0; j < n; j++) {
      const x = u + (random() - 0.5) * 0.62,
        y = v + (random() - 0.5) * 0.4,
        z = out(x, y)
      if (z === undefined) continue
      const h = 0.17 + random(0.17),
        wide = 0.042 + random(0.028),
        tint = lilac[Math.floor(random(4))]
      const reach = z + random(0.1)
      k.cyl(x, y - h / 2, reach, wide, 0.012, h, tint, 5)
      k.cyl(x, y + 0.025, reach, 0.015, wide, 0.05, tint, 5)
    }
  }
}

/** Its growth on the end wall, up to the pots of the stack, which stands half a metre behind. */
function wisteriaEnd(k: Kit, lift: number) {
  const bark = 'matte:#8b7a68'
  for (const [x, u, y] of [
    [-0.1, 1.5, 3.2],
    [0.2, 2.7, 5],
    [0.05, 3.4, 2.4],
  ]) {
    k.rod(x, lift - 0.05, 0.2, (x + u) / 2 - 0.2, lift + y * 0.45, 0.16, 0.08, bark, 6)
    k.rod((x + u) / 2 - 0.2, lift + y * 0.45, 0.16, u, lift + y, 0.1, 0.055, bark, 6)
  }
  wallIvy(
    k,
    9,
    (
      [
        [-0.15, 0.85],
        [1.2, 0.55],
        [3.1, 0.6],
        [4.9, 1.2],
        [4.75, 2.7],
        [4.2, 3.9],
        [3.5, 5],
        [3.2, 7],
        [2.6, 7.35],
        [1.95, 7],
        [1.7, 5.25],
        [0.9, 4.2],
        [0.35, 2.95],
        [-0.2, 2.5],
      ] as Vec2[]
    ).map(([x, y]): Vec2 => [x, lift + y]),
    leaf,
    { each: 4, size: 0.46, out: (_, y) => (y - lift > 5.75 ? -0.44 : 0.02) }
  )
  racemes(k, [-0.1, 4.7, lift + 0.95, lift + 7.2], 84, (x, y) => {
    const v = y - lift
    const [l, r] =
      v > 5 ? [1.75, 3.3] : [-0.1 + Math.max(0, v - 2.5) * 0.72, 4.75 - Math.max(0, v - 2.4) * 0.52]
    return x < l || x > r ? undefined : v > 5.75 ? -0.2 : 0.28 + 0.05 * Math.sin(x * 11 + y * 7)
  })
}

const lifts = (k: Kit, site: Feature, at: Vec2[]) => {
  const level = foundationLevel(site)
  return at.map(([x, z]) => (k.scope === 'district' ? walkHeight(x, z) - level : 0))
}

export function orchardCottages(k: Kit, site: Feature) {
  const p = cottages,
    // Just outside the front at the west end, the bend and the east end.
    [west, bend, east] = lifts(k, site, [
      [651.7, -222.8],
      [711, -193.4],
      [741.9, -169.2],
    ])
  const cross: Cross[] = [
    { front: p[5], back: p[4], lift: west },
    { front: p[0], back: p[3], lift: bend },
    { front: p[1], back: p[2], lift: east },
  ]
  const between = (a: Cross, b: Cross, t: number): Cross => ({
    front: [a.front[0] + (b.front[0] - a.front[0]) * t, a.front[1] + (b.front[1] - a.front[1]) * t],
    back: [a.back[0] + (b.back[0] - a.back[0]) * t, a.back[1] + (b.back[1] - a.back[1]) * t],
    lift: a.lift + (b.lift - a.lift) * t,
  })
  for (const i of [0, 1]) {
    const n = i ? 3 : 5
    for (let j = 0; j < n; j++)
      tiles(
        k,
        between(cross[i], cross[i + 1], j / n),
        between(cross[i], cross[i + 1], (j + 1) / n),
        long,
        j + i * 5
      )
  }
  for (const [edge, a, b] of [
    [5, cross[0], cross[1]],
    [0, cross[1], cross[2]],
  ] as const)
    onFront(k, site, edge, (w, base) => {
      const lift = (u: number) => a.lift + ((b.lift - a.lift) * u) / w
      const own = homes.map((h, i) => ({ ...h, i })).filter((h) => h.edge === edge)
      const segments = [
        ...own.map((h) => ({ l: h.l, r: h.r, h })),
        ...(edge === 5 ? [{ l: own.at(-1)!.r, r: w, h: undefined }] : []),
      ]
      for (const { l, r, h } of segments) {
        const y = lift((l + r) / 2),
          holes: (Opening & { part: number })[] = []
        const look = h && looks[h.i]
        if (h) {
          h.lights.forEach((x, j) => {
            if (look!.bay && !j) return
            holes.push({ ...opening(x, 1, y + 0.76, y + 2.14, 0.13), part: j })
          })
          holes.push({ ...opening(h.door, 0.94, y + 0.1, y + 2.06, 0.16), part: 2 })
        }
        brick(
          k,
          [l, 0],
          [r, 0],
          base,
          y + eaves + 0.12,
          gault,
          holes,
          (cut) => {
            const { part, ...o } = cut as Opening & { part: number }
            if (part === 2) return cottageDoor(k, o, look!)
            cottageSash(k, o, h!.i + part, h!.i % 4 === 2 ? 4 : 3)
            if (look!.shut)
              for (const s of both) {
                const x = o.x + s * (o.w / 2 + 0.37)
                k.box(x, (o.sill + o.head) / 2, 0.035, 0.48, o.head - o.sill + 0.06, 0.04, look!.shut)
                for (const v of [0.27, 0.73])
                  k.box(
                    x,
                    o.sill + v * (o.head - o.sill),
                    0.058,
                    0.34,
                    0.4 * (o.head - o.sill),
                    0.012,
                    groove(look!.shut)
                  )
                for (const v of [0.27, 0.73])
                  k.box(
                    x,
                    o.sill + v * (o.head - o.sill),
                    0.062,
                    0.29,
                    0.4 * (o.head - o.sill) - 0.05,
                    0.016,
                    look!.shut
                  )
              }
          },
          white
        )
        if (look?.bay) modernBay(k, l + h!.lights[0], base, y + 0.72, y + 2.14)
        if (h && h.i % 2 === 0) downpipe(k, r - 0.16, 0, y + 0.02, y + eaves - 0.05)
      }
      // The board and gutter follow the fall of the street in one line.
      const [y, v] = [lift(0), lift(w)]
      k.rod(0, y + eaves - 0.06, 0.24, w, v + eaves - 0.06, 0.24, 0.062, pipe, 6)
      k.box(w / 2, (y + v) / 2 + eaves - 0.03, 0.1, w, 0.06, 0.24, '#3b3733', 0, 0, Math.atan2(v - y, w))
      k.rod(0, y + 5.925, -2.5, w, v + 5.925, -2.5, 0.1, ridge, 6)
      const list = edge === 5 ? stacks.west : stacks.east
      list.forEach((x, i) => {
        const h = 7.2 + ((i * 3) % 4) * 0.09
        const row = [red, red, i % 3 === 1 ? buff : red, red]
        const last = edge === 0 && i === list.length - 1
        stack(
          k,
          [x, -2.55],
          [0.74, 1.24],
          lift(x) + 5,
          lift(x) + h + (last ? 0.12 : 0),
          i % 3 === 2 ? 'stock:#c6cac4' : gault,
          last ? [buff, buff, buff, red] : row,
          0.55
        )
      })
      if (edge === 0) wisteria(k, w, lift(w))
      if (edge === 0) k.at(w - 5.6, 0, 0, 0, () => k.box(0, lift(w) + 1.5, 0.05, 0.1, 0.2, 0.06, iron))
    })
  // Yard side: a casement dormer, a window and a door for each house.
  for (const [edge, a, b] of [
    [2, cross[2], cross[1]],
    [3, cross[1], cross[0]],
  ] as const)
    onFront(k, site, edge, (w, base) => {
      const lift = (u: number) => a.lift + ((b.lift - a.lift) * u) / w,
        n = edge === 2 ? 5 : 8
      for (let i = 0; i < n; i++) {
        const [l, r] = [(i * w) / n, ((i + 1) * w) / n],
          y = lift((l + r) / 2)
        brick(
          k,
          [l, 0],
          [r, 0],
          base,
          y + 2.52,
          i % 3 ? 'stock:#d3cdb8' : gault,
          [
            opening(0.3 * (r - l), 0.95, y + 0.9, y + 2.1, 0.1),
            opening(0.68 * (r - l), 0.88, y + 0.08, y + 2.1, 0.1),
          ],
          (o) => {
            if (o.sill > y + 0.5) return plainLight(k, o)
            k.box(o.x, (o.sill + o.head) / 2, -0.1, o.w, o.head - o.sill, 0.05, '#5d6a62')
            panel(k, o.x, o.head - 0.5, -0.07, o.w - 0.28, 0.7, 'glass:#39434b')
          }
        )
        boxDormer(k, (l + r) / 2 + (i % 2 ? 0.5 : -0.4), -1.62, 1.35, y + 3.12, y + 4.6, 1.2, 2)
      }
      k.rod(0, lift(0) + eaves - 0.06, 0.24, w, lift(w) + eaves - 0.06, 0.24, 0.06, pipe, 6)
    })
  onFront(k, site, 1, (w, base) => {
    endWall(k, [0, 0], [w, 0], long, base, east, 'stock:#c6c0ab')
    wisteriaEnd(k, east)
  })
  onFront(k, site, 4, (w, base) => {
    endWall(k, [0, 0], [w, 0], long, base, west, 'stock:#c6c0ab', true)
  })
  return true
}

/** No. 16, with the blind niche of a lost flue in its west gable. */
export function orchardRemnant(k: Kit, site: Feature) {
  const p = site.points,
    [lift] = lifts(k, site, [[753.6, -156.4]])
  // The front looks south to the footpath.
  const cross: Cross[] = [
    { front: p[3], back: p[2], lift },
    { front: p[0], back: p[1], lift },
  ]
  tiles(k, cross[0], cross[1], short, 3)
  onFront(k, site, 3, (w, base) => {
    const y = lift
    const door = 4.15
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      y + eaves + 0.12,
      gault,
      [opening(door, 0.94, y + 0.1, y + 2.06, 0.16), opening(6.6, 1, y + 0.76, y + 2.14, 0.13)],
      (o) => {
        if (o.sill > y + 0.5) return cottageSash(k, o, 1)
        cottageDoor(k, o, { tint: 'enamel:#e6e4da' })
        for (const s of both) panel(k, o.x + s * 0.2, y + 1.3, 0.055 - o.depth, 0.28, 1.2, 'glass:#39434b')
      },
      white
    )
    modernBay(k, 1.75, base, y + 0.7, y + 2.12)
    k.box(w / 2, y + eaves - 0.03, 0.1, w, 0.06, 0.24, '#3b3733')
    k.rod(0, y + eaves - 0.06, 0.24, w, y + eaves - 0.06, 0.24, 0.062, pipe, 6)
    downpipe(k, 0.12, 0, y + 0.02, y + eaves - 0.05, 'metal:#7d858a')
    k.rod(0, y + 5.975, -2.65, w, y + 5.975, -2.65, 0.1, ridge, 6)
    stack(k, [3.7, -2.75], [0.8, 0.86], y + 5, y + 7.35, gault, [buff], 0.6)
    stack(k, [7.35, -2.75], [0.74, 0.8], y + 5, y + 7.05, gault, [smoke], 0.4)
    // A dormer of glass near the east end of the street side.
    k.box(6.9, y + 3.95, -0.8, 0.9, 1.15, 0.5, '#77807f')
    panel(k, 6.9, y + 3.95, -0.545, 0.74, 0.98, 'glass:#8ea2b0', 1, 0.8)
  })
  onFront(k, site, 1, (w, base) => {
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      lift + eaves + 0.12,
      gault,
      [opening(2.4, 0.95, lift + 0.9, lift + 2.1, 0.1), opening(5.7, 0.95, lift + 0.9, lift + 2.1, 0.1)],
      (o) => plainLight(k, o)
    )
    k.rod(0, lift + eaves - 0.06, 0.24, w, lift + eaves - 0.06, 0.24, 0.06, pipe, 6)
    for (const x of [2.6, 5.6]) {
      k.box(x, lift + 4.02, -0.72, 0.86, 1.16, 0.08, '#3a3b3c', -0.36)
      k.box(x, lift + 4.03, -0.69, 0.7, 0.98, 0.06, 'glass:#8ea2b0', -0.36)
    }
  })
  onFront(k, site, 0, (w, base) => endWall(k, [0, 0], [w, 0], short, base, lift, gault))
  onFront(k, site, 2, (w, base) => {
    endWall(k, [0, 0], [w, 0], short, base, lift, 'stock:#a9b0b0')
    // The niche is drawn as a dark recess with its own cheeks and round-headed foot.
    const x = w * 0.46,
      dark = 'stock:#5e5d58'
    panel(k, x, lift + 3.62, 0.012, 0.42, 2.5, dark, 0.8, 0.5)
    k.box(x - 0.235, lift + 3.62, 0.012, 0.05, 2.56, 0.03, 'stock:#8f9693')
    k.box(x + 0.235, lift + 3.62, 0.012, 0.05, 2.56, 0.03, 'stock:#c2c7c0')
    k.box(x, lift + 4.9, 0.012, 0.52, 0.09, 0.05, 'stock:#c2c7c0')
    panel(k, x, lift + 2.72, 0.018, 0.36, 0.62, '#23211f')
    for (let i = 0; i < 8; i++) {
      const [t, u] = [i, i + 1].map((j) => (j * Math.PI) / 8)
      k.tri(
        [x, lift + 3.03, 0.018],
        [x + 0.18 * Math.cos(t), lift + 3.03 + 0.18 * Math.sin(t), 0.018],
        [x + 0.18 * Math.cos(u), lift + 3.03 + 0.18 * Math.sin(u), 0.018],
        '#23211f'
      )
    }
    k.box(x, lift + 2.34, 0.03, 0.6, 0.07, 0.12, 'stock:#c2c7c0')
  })
  return true
}
const smoke = '#8f8b82'
export { run, streetPlate }
