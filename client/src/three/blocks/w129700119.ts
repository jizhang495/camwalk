import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { archBricks, course, downpipe, ground, side, type Item } from '../regional/catharineParts'
import {
  archRing,
  eavesBoard,
  onFront,
  ridge as crest,
  sash,
  stack,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, shaded, sheet, type Coat } from '../regional/homeFinish'
import { millCorner as plan, millYard, millYardParts } from '../regional/rossPlan'
import { at, P, slates, vergeLine } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// The corner of Mill Road and Ross Street: a red brick front of two tall storeys on
// Mill Road and sooty gault behind it, with a low slate-roofed room and a yard on Ross
// Street. The east end follows N Chadwick's pictures of 3 October 2020,
// https://www.geograph.org.uk/photo/6927575, 25 June 2021,
// https://www.geograph.org.uk/photo/7150069, and a night view of 2016,
// https://www.geograph.org.uk/photo/4956305. The survey of 2019 gives eaves and ridge.
// The front west of the arched door is out of the pictures and repeats its windows, and
// the back is an estimate. The use of the house is unknown, so no name is shown.
const eaves = 6.3,
  top = 8.45
const red = coat('brick:#764a3f'),
  gauged = coat('brick:#875244'),
  gault = coat('gault:#8f8265'),
  band = coat('brick:#82503f'),
  slate = coat('slate:#54575d')
const cream = '#cdb18a',
  stone = '#c9ad82',
  dark = '#3a2a28',
  white = '#eceae4',
  black = '#222326'
const { east, side: corner, rear, step, back, west, bay, wall } = plan

const redBands: [number, Coat][] = [
  [3.72, red],
  [3.98, gauged],
  [99, red],
]
/** One-over-one sash under a gauged red arch, on a cream sill. */
const tall = (x: number, w: number, low: number, high: number): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low,
  top: high,
  deep: 0.13,
  arch: 0.13,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1, glass: low < 2 ? 'glass:#59666c' : undefined })
    archBricks(k, o, 0.13, gauged, 0.24, '#7c3527')
    k.box(x, low - 0.07, -0.02, w + 0.26, 0.14, 0.24, stone)
  },
})
/** Round-arched doorway: cream surround on moulded imposts, a dark hood and an iron gate. */
const portal = (x: number): Item => ({
  from: x - 0.66,
  to: x + 0.66,
  top: 3.12,
  deep: 0.55,
  lining: cream,
  paint: (k, o: Opening) => {
    const round = { ...o, round: true, deep: 0.55 },
      spring = o.top - o.w / 2,
      z = -o.deep
    // Dark door with two long panels under a round light.
    k.box(x, o.low + 1.08, z + 0.03, 1.32, 2.16, 0.05, dark)
    for (const t of [-1, 1]) {
      k.box(x + t * 0.3, o.low + 0.55, z + 0.06, 0.42, 0.75, 0.02, dim(dark, 1.25))
      k.box(x + t * 0.3, o.low + 1.55, z + 0.06, 0.42, 0.95, 0.02, dim(dark, 1.25))
    }
    k.box(x, o.low + 2.2, z + 0.05, 1.32, 0.09, 0.09, dim(dark, 0.9))
    sheet(k, x - 0.66, x + 0.66, o.low + 2.24, o.top, z + 0.015, 'glass:#454d52')
    for (const t of [-0.35, 0, 0.35])
      k.rod(x, spring, z + 0.03, x + t * 1.5, spring + 0.6, z + 0.03, 0.018, dark, 4)
    archRing(k, round, cream, 0.2, 0.05, 0.035)
    // Hood over the ring.
    const n = 14
    for (let i = 0; i < n; i++) {
      const p = (j: number, r: number): [number, number] => {
        const a = Math.PI * (1 - j / n)
        return [x + r * Math.cos(a), spring + r * Math.sin(a)]
      }
      const [a, b] = [p(i, 0.95), p(i + 1, 0.95)]
      k.rod(a[0], a[1], 0.05, b[0], b[1], 0.05, 0.075, '#4a3a35', 6)
    }
    for (const t of [-1, 1]) {
      const c = x + t * 0.79
      k.box(c, (o.low + spring) / 2, 0.03, 0.24, spring - o.low, 0.09, cream)
      k.box(c, spring - 0.03, 0.06, 0.42, 0.13, 0.19, cream)
      k.box(c, spring - 0.13, 0.05, 0.34, 0.08, 0.14, dim(cream, 0.94))
      k.box(c, o.low + 0.3, 0.05, 0.34, 0.6, 0.14, dim(cream, 1.02))
      k.box(x + t * 1.12, spring - 0.42, 0.05, 0.2, 0.16, 0.09, '#2b2c2f')
    }
    k.box(x, o.low - 0.05, -0.2, 1.32, 0.12, 0.85, '#a79e90')
    // Gate.
    for (const y of [0.12, 0.98]) k.box(x, o.low + y, -0.1, 1.28, 0.035, 0.03, black)
    for (let i = 0; i <= 10; i++) k.cyl(x - 0.62 + i * 0.124, o.low + 0.55, -0.1, 0.009, 0.009, 1.02, black, 5)
  },
})
function plinth(k: Kit, w: number, foot: (x: number) => number, gaps: Vec2[] = []) {
  let from = 0
  for (const [a, b] of [...gaps, [w, w] as Vec2]) {
    if (a - from > 0.05) {
      const low = Math.min(foot(from), foot(a)) - 0.12
      k.box((from + a) / 2, (low + 0.75) / 2, 0.02, a - from, 0.75 - low, 0.08, '#c7a680')
      k.box((from + a) / 2, 0.775, 0.025, a - from, 0.05, 0.11, '#d3b48d')
    }
    from = b
  }
}
/** Dark moulding over the ground floor. */
function string(k: Kit, w: number, gaps: Vec2[] = []) {
  let from = 0
  for (const [a, b] of [...gaps, [w, w] as Vec2]) {
    if (a - from > 0.05) k.box((from + a) / 2, 3.34, 0.03, a - from, 0.09, 0.07, '#5a332b')
    from = b
  }
}
function redFront(k: Kit, s: Site) {
  const door = 14.35
  const up = [2.2, 5.2, 8.2, 11.2, door, 16.9],
    down = [2.2, 5.2, 8.2, 11.2, 16.9]
  side(
    k,
    s,
    P([0, 0]),
    P([east, 0]),
    {
      tops: eaves,
      bands: redBands,
      items: [
        ...up.map((x) => tall(x, 0.95, 4.16, 5.86)),
        ...down.map((x) => tall(x, x > 12 ? 0.92 : 1.05, 1.02, 3.0)),
        portal(door),
      ],
    },
    (w) => {
      plinth(k, w, (x) => s.grade(x, 0.1), [[door - 0.92, door + 0.92]])
      string(k, w, [[door - 1.03, door + 1.03]])
      course(k, 0, w, eaves - 0.3, eaves - 0.2, gauged, 0.03)
      for (let x = 0.12; x < w; x += 0.24) k.box(x, eaves - 0.15, 0.045, 0.12, 0.09, 0.09, '#8a4233')
      for (const x of [0.25, 9.7]) downpipe(k, x, s.grade(x, 0.12), eaves - 0.1, 0.12, black)
    }
  )
  side(
    k,
    s,
    P(west[1]),
    P([0, 0]),
    {
      tops: eaves,
      bands: redBands,
      items: [1.7, 5, 8.3].flatMap((x) => [tall(x, 0.95, 4.16, 5.86), tall(x, 1.05, 1.02, 3.0)]),
    },
    (w) => {
      plinth(k, w, (x) => s.grade(west[1][0] + x, -west[1][1] + 0.1 + x * 0.2))
      string(k, w)
      course(k, 0, w, eaves - 0.3, eaves - 0.2, gauged, 0.03)
      for (let x = 0.12; x < w; x += 0.24) k.box(x, eaves - 0.15, 0.045, 0.12, 0.09, 0.09, '#8a4233')
    }
  )
}
const thin = (k: Kit, w: number, from = 0) => {
  for (const y of [4.02, 5.86]) course(k, from, w, y, y + 0.08, band, 0.004)
}
const gaultBands: [number, Coat][] = [[99, gault]]
/** Place on the wall of the upper floor to Ross Street, by its depth. */
const eastAt = (v: number): Vec2 => [east + ((corner[0] - east) * v) / corner[1], v]
const wing = 7,
  wingTop = 6.05
const plain = (x: number, w: number, low: number, high: number): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low,
  top: high,
  deep: 0.1,
  arch: 0.07,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1 })
    archBricks(k, o, 0.07, shaded(gault, 0.85))
    k.box(x, low - 0.05, 0, w + 0.14, 0.1, 0.2, '#b9a888')
  },
})
function gaultWalls(k: Kit, s: Site) {
  const long = Math.hypot(corner[0] - east, corner[1]),
    x = (v: number) => (v * long) / corner[1]
  side(
    k,
    s,
    P([east, 0]),
    P(corner),
    {
      tops: [
        [0, eaves],
        [x(3.55), top],
        [x(wing), 6.35],
        [long, wingTop],
      ],
      bands: gaultBands,
      items: [plain(x(5.05), 0.6, 4.45, 5.5), plain(x(5.7), 0.8, 1, 2.3)],
    },
    (w) => {
      // Red bricks of the front show at the corner.
      for (let y = 0; y < 38; y++)
        k.box(
          y % 2 ? 0.06 : 0.11,
          0.82 + y * 0.146,
          0.004,
          y % 2 ? 0.12 : 0.22,
          0.068,
          0.012,
          y % 3 ? '#8c4738' : '#9a5140'
        )
      thin(k, w, 0.24)
      for (const v of [3.4, 6.4]) downpipe(k, x(v), v < 4 ? 3.3 : s.grade(...P(eastAt(v))), 5.85, 0.07, black)
      vergeLine(k, [
        [-0.2, eaves - 0.08],
        [x(3.55), top + 0.05],
        [x(wing), 6.4],
        [w + 0.12, wingTop + 0.03],
      ])
    }
  )
  side(
    k,
    s,
    P(corner),
    P(rear),
    { tops: wingTop, bands: gaultBands, items: [plain(1.5, 0.85, 4, 5.4), plain(3.4, 0.85, 1, 2.4)] },
    (w) => thin(k, w)
  )
  side(k, s, P(rear), P(step), {
    tops: [
      [0, wingTop],
      [3.04, 6.35],
    ],
    bands: gaultBands,
  })
  side(
    k,
    s,
    P(step),
    P(back),
    {
      tops: 6.35,
      bands: gaultBands,
      items: [1.6, 4.8, 8, 11.2].flatMap((x) => [plain(x, 0.9, 4, 5.5), plain(x, 0.9, 1, 2.5)]),
    },
    (w) => {
      thin(k, w)
      for (const x of [3.2, 9.6]) downpipe(k, x, s.grade(step[0] - x, -7.7), 6.2, 0.07, black)
    }
  )
  side(
    k,
    s,
    P(back),
    P(west[0]),
    {
      tops: 6.35,
      bands: gaultBands,
      items: [2.2, 6.6].flatMap((x) => [plain(x, 0.9, 4, 5.5), plain(x, 0.9, 1, 2.5)]),
    },
    (w) => thin(k, w)
  )
  const end = Math.hypot(west[0][0] - west[1][0], west[0][1] - west[1][1])
  side(
    k,
    s,
    P(west[0]),
    P(west[1]),
    {
      tops: [
        [0, 6.35],
        [end / 2, top],
        [end, eaves],
      ],
      bands: gaultBands,
    },
    () =>
      vergeLine(k, [
        [-0.2, 6.25],
        [end / 2, top + 0.05],
        [end + 0.2, eaves - 0.08],
      ])
  )
}
function roofs(k: Kit, s: Site) {
  const o = 0.24
  // Ridge from the west end over the bend to the east gable.
  const R0 = at([-8.79, 5.96], top),
    R1 = at([0.73, 4.03], top),
    R2 = at(eastAt(3.55), top)
  const drop = (p: Vec2, r: [number, number, number], y: number) => {
    const [u, v] = [r[0], -r[2]],
      d = Math.hypot(p[0] - u, p[1] - v)
    return at([p[0] + ((p[0] - u) * o) / d, p[1] + ((p[1] - v) * o) / d], y - ((top - y) * o) / d)
  }
  const f0 = drop(west[1], R0, eaves),
    f1 = drop([0, 0], R1, eaves),
    f2 = at([east - 0.02, -o], eaves - ((top - eaves) * o) / 3.55)
  slates(k, s, slate, eaves, f0, f1, R1, R0)
  slates(k, s, slate, eaves, f1, f2, R2, R1)
  const b0 = drop(west[0], R0, 6.35),
    b1 = drop(back, R1, 6.35),
    mid = at([step[0], 3.65], top),
    b2 = drop(step, mid, 6.35),
    b3 = at(eastAt(wing), 6.35)
  slates(k, s, slate, 6.35, b0, b1, R1, R0)
  slates(k, s, slate, 6.35, b1, b2, mid, R1)
  slates(k, s, slate, 6.35, at(step, 6.35), b3, R2, mid)
  // Low slope over the end of the gault wing.
  slates(
    k,
    s,
    slate,
    wingTop,
    at([rear[0] - 0.05, rear[1] + 0.15], wingTop - 0.02),
    at([corner[0] + 0.1, corner[1] + 0.15], wingTop - 0.02),
    b3,
    at([step[0] - 0.1, step[1]], 6.35)
  )
  crest(k, R0, R1)
  crest(k, R1, R2)
  const board = (p: Vec2, q: Vec2, y: number) =>
    eavesBoard(k, P(p), P(q), y, { trim: '#2a2a2c', gutter: black, out: o, drop: 0.12 })
  board(west[1], [0, 0], eaves)
  board([0, 0], [east, 0], eaves)
  board(step, back, 6.35)
  board(back, west[0], 6.35)
  board(corner, rear, wingTop)
  for (const [u, v] of [
    [-4.6, 5.1],
    [6.1, 3.9],
    [12.6, 3.75],
  ])
    stack(k, { x: u, z: -v, long: 1.2, wide: 0.6, low: 7.6, top: 9.6, pots: 4, brick: red, clay: '#b5583c' })
}
/** Low room on Ross Street under a slate lean-to. */
function lowRoom(k: Kit, s: Site) {
  const [a, b, c, d] = bay,
    low = 2.5,
    high = 3.2
  const cap = (p: Vec2, q: Vec2, up: boolean) =>
    side(k, s, P(p), P(q), {
      tops: up
        ? [
            [0, high - 0.05],
            [Math.hypot(q[0] - p[0], q[1] - p[1]), low],
          ]
        : [
            [0, low],
            [Math.hypot(q[0] - p[0], q[1] - p[1]), high - 0.05],
          ],
      bands: [[99, shaded(gault, 0.94)]],
    })
  cap(a, b, true)
  cap(c, d, false)
  side(
    k,
    s,
    P(b),
    P(c),
    {
      tops: low,
      bands: [[99, shaded(gault, 0.94)]],
      items: [
        {
          from: 0.5,
          to: 2.05,
          low: 0.95,
          top: 2.2,
          deep: 0.09,
          paint: (k, o) => {
            // One wide light, and a narrow one with a top light.
            const z = -o.deep,
              split = 1.55
            sheet(k, 0.55, 2, 1, 2.15, z + 0.012, 'glass:#8f979a')
            for (const x of [0.53, split, 2.02]) k.box(x, 1.575, z + 0.04, 0.06, 1.25, 0.09, white)
            for (const y of [0.98, 2.17]) k.box(1.275, y, z + 0.04, 1.49, 0.06, 0.09, white)
            k.box((split + 2.02) / 2, 1.82, z + 0.04, 0.44, 0.05, 0.08, white)
            k.box(1.275, 0.92, 0.0, 1.68, 0.06, 0.24, white)
          },
        },
      ],
    },
    (w) => {
      k.box(w / 2, low - 0.09, 0.05, w + 0.2, 0.16, 0.08, '#d9d6cc')
    }
  )
  const over = 0.2,
    n = 1 + over / 0.85
  const hangAt = (inner: Vec2, outer: Vec2) =>
    at(
      [inner[0] + (outer[0] - inner[0]) * n, inner[1] + (outer[1] - inner[1]) * n],
      low - (high - low) * (n - 1)
    )
  const [e0, e1] = [
    hangAt([a[0], a[1] - 0.14], [b[0], b[1] - 0.14]),
    hangAt([d[0], d[1] + 0.14], [c[0], c[1] + 0.14]),
  ]
  slates(k, s, slate, low, e0, e1, at([d[0] - 0.06, d[1] + 0.14], high), at([a[0] - 0.06, a[1] - 0.14], high))
  k.rod(e0[0], e0[1] - 0.02, e0[2], e1[0], e1[1] - 0.02, e1[2], 0.055, black, 7)
  k.rod(a[0], high + 0.03, -a[1] + 0.1, d[0], high + 0.03, -d[1] - 0.1, 0.07, '#7e8388', 6)
}

/** Free wall between two local points, with a coping. */
function freeWall(
  k: Kit,
  s: Site,
  a: Vec2,
  b: Vec2,
  high: number,
  half = 0.11,
  paint = gault,
  cope = '#8b7a5d'
) {
  const n = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [((b[0] - a[0]) / n) * half, ((b[1] - a[1]) / n) * half],
    peak = (s.grade(...a) + s.grade(...b)) / 2 + high
  const c: Vec2[] = [
    [a[0] - z, a[1] + x],
    [b[0] - z, b[1] + x],
    [b[0] + z, b[1] - x],
    [a[0] + z, a[1] - x],
  ]
  c.forEach((p, i) => side(k, s, p, c[(i + 1) % 4], { tops: peak, bands: [[99, paint]] }))
  k.box(
    (a[0] + b[0]) / 2,
    peak + 0.035,
    (a[1] + b[1]) / 2,
    n + 0.06,
    0.07,
    2 * half + 0.07,
    cope,
    0,
    Math.atan2(a[1] - b[1], b[0] - a[0])
  )
  return peak
}
function yard(k: Kit, s: Site) {
  if (k.scope === 'building' || !millYard) return
  const pale = coat('gault:#b7a375')
  const { low, gate, deep } = millYardParts
  const on = (u: number, v: number) => s.local(millYard!.at(u, v))
  const pier = (p: Vec2, high: number) => {
    const y = s.grade(...p)
    k.at(p[0], y, p[1], 0.3, () => {
      k.box(0, high / 2 - 0.05, 0, 0.3, high + 0.1, 0.3, '#ab976b')
      k.box(0, high + 0.03, 0, 0.36, 0.06, 0.36, '#8b7a5d')
    })
  }
  // Paving from both fronts to the mapped footways.
  const flags = 'flags:#a39e96'
  ground(k, 0.012, flags, [-0.4, 3.3], [19.5, 3.3], [19.4, 0], [0, 0])
  ground(k, 0.012, flags, [-10.6, 1.4], [-0.4, 3.3], [0, 0], P(west[1]))
  ground(k, 0.012, flags, [19.5, 3.3], [22.4, 2.6], [23.2, 0], [23.3, -8.2], [21.9, -8.2], [19.4, 0])
  ground(k, 0.012, flags, on(0, 0), on(0, -1.4), on(millYard.long, -1.4), on(millYard.long, 0))
  // Bed beside the low room, with an orange trellis on its wall.
  const [w0, w1] = wall.map(P)
  freeWall(k, s, w0, w1, 0.72, 0.11, pale)
  pier([w1[0] - 0.03, w1[1] + 0.1], 1)
  freeWall(k, s, on(0.05, 0.12), on(low - 0.15, 0.12), 0.72, 0.11, pale)
  pier(on(low - 0.12, 0.12), 1.1)
  const [ux, uz] = [w1[0] - w0[0], w1[1] - w0[1]],
    size = Math.hypot(ux, uz)
  k.at(w0[0] - 0.35, s.grade(...w0), w0[1], Math.atan2(-uz, ux), () => {
    const oak = '#a8683c'
    for (let i = 0; i <= 11; i++) k.box(0.3 + (i * (size - 1.4)) / 11, 1.75, 0, 0.03, 1.9, 0.02, oak)
    for (let i = 0; i <= 10; i++)
      k.box(0.3 + (size - 1.4) / 2, 0.85 + i * 0.18, 0.02, size - 1.4, 0.03, 0.02, oak)
    for (const x of [0.26, size - 1.06]) k.box(x, 1.35, 0.01, 0.07, 2.75, 0.07, dim(oak, 0.8))
  })
  const leaf = ['#4d6b38', '#5f7d44', '#6d8650'].map(foliage)
  for (let i = 0; i < 5; i++) {
    const t = (i + 0.7) / 5.4,
      p: Vec2 = [w0[0] + ux * t - 0.5, w0[1] + uz * t]
    leafyShrub(k, [p[0], s.grade(...p), p[1]], 0.6, 0.95 + (i % 3) * 0.25, leaf[i % 3], {
      seed: i + 3,
      cards: 30,
      sides: 5,
    })
  }
  // Dark boarded gate.
  const [g0, g1] = [on(low, 0.2), on(gate, 0.2)],
    g = s.grade(...g0)
  k.at((g0[0] + g1[0]) / 2, g, (g0[1] + g1[1]) / 2, Math.atan2(g0[1] - g1[1], g1[0] - g0[0]), () => {
    const w = gate - low
    k.box(0, 0.98, 0, w - 0.1, 1.9, 0.05, '#24282c')
    for (let i = 1; i < 6; i++) k.box(-w / 2 + (i * w) / 6, 0.98, 0.026, 0.012, 1.86, 0.004, '#121416')
    for (const t of [-1, 1]) k.box((t * (w - 0.08)) / 2, 1.02, 0, 0.08, 2.04, 0.09, '#1c1f22')
    k.box(0, 2.07, 0, w, 0.08, 0.12, '#1c1f22')
  })
  // Flat-roofed brick store with a white board, up to the ivy wall of 1A.
  const end = millYard.long,
    ring: Vec2[] = [on(gate, 0), on(end, 0), on(end, deep), on(gate, deep)],
    base = Math.max(...ring.map((p) => s.grade(...p)))
  const high = base + 2.2
  ring.forEach((p, i) =>
    side(k, s, p, ring[(i + 1) % 4], { tops: high, bands: [[99, pale]] }, (w) =>
      k.box(w / 2, high + 0.09, 0.05, w + 0.2, 0.24, 0.12, '#dcdad2')
    )
  )
  k.at(
    (ring[0][0] + ring[2][0]) / 2,
    high + 0.19,
    (ring[0][1] + ring[2][1]) / 2,
    Math.atan2(ring[0][1] - ring[1][1], ring[1][0] - ring[0][0]),
    () => k.box(0, 0, 0, end - gate + 0.24, 0.06, deep + 0.24, '#6a6b6a')
  )
}

export default {
  id: 'w129700119',
  name: 'Corner of Mill Road and Ross Street',
  view: [2019.4, 757.9, 2008.4, 750.2, 3.4],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      redFront(k, s)
      gaultWalls(k, s)
      roofs(k, s)
      lowRoom(k, s)
      yard(k, s)
    })
    return true
  },
} satisfies BuildingDetail
