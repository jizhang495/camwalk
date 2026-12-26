import type { Vec2 } from '../../geo'
import { later, terrain, type Kit } from '../kit'
import {
  eavesBoard,
  onEdge,
  opening,
  pipe,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, sheet, type Point } from '../regional/homeFinish'
import { cycleStand } from '../regional/placeParts'
import {
  arm,
  apse,
  apseRing,
  churchAt,
  churchId,
  churchYaw,
  joint,
  lobby,
  north,
  porch,
  side,
  south,
  stands,
  vestry,
  west,
} from '../regional/stMatthewsPlan'
import {
  blue,
  crown,
  diamond,
  facing,
  gault,
  lancet,
  lancetWork,
  ledge,
  plankDoor,
  plinth,
  redBrick,
  ribbon,
  rose,
  toothed,
  zigzag,
} from '../regional/stMatthewsParts'
import type { BuildingDetail } from './types'

// St Matthew's Church, 1866 by R. R. Rowe, listed grade II (list entry 1268345): an
// octagon with four arms, a slate pyramid with a glazed lantern, and a clock turret on
// the west arm. https://britishlistedbuildings.co.uk/101268345
// The west and south-west sides follow https://www.geograph.org.uk/photo/5913692 (27 August
// 2018) and https://www.geograph.org.uk/photo/6540839 (18 July 2020), from which their sizes
// were measured, the north side and the round east end follow
// https://www.geograph.org.uk/photo/5913742 (27 August 2018), and the south gable
// https://www.geograph.org.uk/photo/6396606 (23 February 2020). The roofs agree with the
// 2019 height survey. The north-west side, the vestry walls, the east wall of the south arm
// and the windows behind the hall and the trees are estimates by the sides that show.
// The clocks show no particular time.

/** Eaves boards, ridges of the arms and their fall in each metre. */
const eaves = 3.9,
  ridge = 9.32,
  fall = 1.246
/** Pyramid: half width of the lantern and the height of its foot. Fall in each metre. */
const drum = 2.14,
  foot = 12.47,
  steep = 1.207
const under = (x: number) => ridge - fall * Math.abs(x)
const over = (z: number) => foot - steep * (z - drum)
const t8 = Math.SQRT2 - 1
/** Where a hip of the pyramid runs out on the roof of an arm. */
const hip = (foot + steep * drum - ridge) / (steep - fall * t8)
const lead = '#aeb4b8',
  tiles = '#4b4a4e'
const slates = coat('slate:#6c696f'),
  worn = coat('slate:#7a7678'),
  pale = coat('slate:#a9adb5')
const bands: Bands = [
    [0.15, plinth],
    [99, gault],
  ],
  diagonal: Bands = [
    [0.3, plinth],
    [99, gault],
  ]

/** The two slopes of an arm, from its gable or its round end to the pyramid. */
function armRoof(k: Kit, s: Site, end: number, tower?: { half: number; back: number }) {
  const paint = slates
  const top = tower?.back ?? end
  for (const d of [-1, 1]) {
    const at = (x: number, z: number): Point => [d * x, under(x), z]
    const low = arm + 0.25,
      inner = (foot + steep * drum - under(low)) / steep
    slope(
      k,
      s,
      [at(t8 * hip, top), at(0, top), at(0, (foot + steep * drum - ridge) / steep), at(t8 * hip, hip)],
      paint,
      eaves
    )
    // Beside the turret the slates run on to the gable.
    if (tower)
      slope(
        k,
        s,
        [at(t8 * hip, end), at(tower.half, end), at(tower.half, top), at(t8 * hip, top)],
        paint,
        eaves
      )
    slope(
      k,
      s,
      [at(low, end), at(t8 * hip, end), at(t8 * hip, hip), at(low, inner * Math.SQRT2 - low)],
      paint,
      eaves
    )
    // Lead in the valleys.
    const [a, b, c] = [
      at(0, (foot + steep * drum - ridge) / steep),
      at(t8 * hip, hip),
      at(low, inner * Math.SQRT2 - low),
    ]
    k.rod(...a, ...b, 0.045, lead, 5)
    k.rod(...b, ...c, 0.06, lead, 5)
  }
  k.rod(0, ridge + 0.02, top, 0, ridge + 0.02, (foot + steep * drum - ridge) / steep - 0.05, 0.1, tiles, 6)
}
/** Pyramid over one arm, and over the diagonal side to the right of it. */
function pyramid(k: Kit, s: Site, diag: boolean) {
  if (!diag) {
    const valley = (foot + steep * drum - ridge) / steep
    for (const d of [-1, 1])
      slope(
        k,
        s,
        [
          [d * t8 * hip, over(hip), hip],
          [0, ridge, valley],
          [0, foot, drum],
          [d * t8 * drum, foot, drum],
        ],
        slates,
        eaves
      )
    return
  }
  const z = drum + (foot - eaves + 0.02) / steep,
    x = z - (arm + 0.25) * Math.SQRT2
  slope(
    k,
    s,
    [
      [-x, over(z), z],
      [x, over(z), z],
      [t8 * hip, over(hip), hip],
      [t8 * drum, foot, drum],
      [-t8 * drum, foot, drum],
      [-t8 * hip, over(hip), hip],
    ],
    slates,
    eaves
  )
  for (const d of [-1, 1]) {
    // Each hip belongs to one diagonal side. Its tiles overlap in steps.
    const n = 13
    for (let i = 0; i < n; i++) {
      const [a, b] = [i / n, (i + 1.12) / n].map((f): Point => {
        const r = hip + (drum - hip) * Math.min(1, f)
        return [d * t8 * r, over(r) + 0.03, r]
      })
      k.rod(...a, ...b, 0.1 + (i % 2) * 0.012, i % 2 ? tiles : dim(tiles, 0.86), 6)
    }
  }
}

/** Two pointed lights with a round window under one great arch. */
type Pair = { x: number; lights: Opening[]; y: number; r: number; half: number; spring: number; top: number }
const greatPair = (x: number): Pair => ({
  x,
  lights: [-0.59, 0.59].map((d) => lancet(x + d, 0.6, 0.95, 3.46)),
  y: 4.12,
  r: 0.33,
  half: 1.24,
  spring: 2.93,
  top: 5.24,
})
const smallPair = (x: number): Pair => ({
  x,
  lights: [-0.45, 0.45].map((d) => lancet(x + d, 0.46, 1.12, 3.14)),
  y: 3.37,
  r: 0.13,
  half: 0.84,
  spring: 2.72,
  top: 3.72,
})
function pairWork(k: Kit, p: Pair, vents: number[]) {
  p.lights.forEach((o, i) => lancetWork(k, o, { vent: vents.includes(i) }))
  const big = p.r > 0.2
  ribbon(k, crown(p.x, p.half, p.spring, p.top - p.spring), big ? 0.27 : 0.2, 0.01, redBrick)
  rose(k, p.x, p.y, p.r, big ? 8 : 0)
  ledge(k, p.x, p.lights[0].low, 2 * p.half + 0.1)
}

/** Gable end of an arm with its two pairs, the light above them and its painted boards. */
function gableEnd(k: Kit, s: Site, out: number, cut = 0) {
  const level = cut ? under(cut) - 0.06 : ridge - 0.06
  const c = arm
  const line: Vec2[] = [
    [0, under(arm) - 0.03],
    ...((cut
      ? [
          [c - cut, level],
          [c + cut, level],
        ]
      : [[c, level]]) as Vec2[]),
    [2 * arm, under(arm) - 0.03],
  ]
  const pairs = [greatPair(c - 1.68), greatPair(c + 1.68)],
    high = lancet(c, 0.44, 5.2, 6.92)
  wall(
    k,
    s,
    [-arm, out],
    [arm, out],
    { tops: line, bands, ops: [...pairs.flatMap((p) => p.lights), high] },
    (w) => {
      pairWork(k, pairs[0], [0])
      pairWork(k, pairs[1], [1])
      lancetWork(k, high)
      k.box(c, 6, -0.12, 0.42, 0.72, 0.03, 'glass:#5d8fb3')
      for (const y of [5.66, 6.36]) k.box(c, y, -0.1, 0.43, 0.04, 0.04, blue)
      ledge(k, c, high.low, 0.8)
      toothed(k, 0, 1, 0.75, line[0][1], 0.01)
      toothed(k, w, -1, 0.75, line[0][1], 0.01)
      zigzag(k, 0.05, w - 0.05, 0.24, 0.42)
      zigzag(k, 0.05, w - 0.05, 0.42, 0.6)
      ribbon(
        k,
        [
          [0, 0.7],
          [w, 0.7],
        ],
        0.07,
        0.009,
        redBrick
      )
      for (const d of [-1, 1]) {
        diamond(k, c + d * 0.76, 5.66, 0.22)
        diamond(k, c + d * 1.68, 5.72, 0.26)
        diamond(k, c + d * 3.24, 2.86, 0.24)
        ribbon(
          k,
          [
            [c + d * 1.02, 5.66],
            [c + d * 1.4, 5.7],
          ],
          0.1,
          0.007,
          redBrick
        )
      }
      diamond(k, c, 2.86, 0.26)
      ribbon(
        k,
        [
          [c - 0.3, 4.62],
          [c, 4.95],
          [c + 0.3, 4.62],
        ],
        0.1,
        0.007,
        redBrick
      )
      // Painted boards on both slopes, with the ends of the purlins under them.
      const rake: Vec2[] = [
        [-0.35, under(arm + 0.35)],
        [cut ? c - cut : c, cut ? under(cut) : ridge],
      ]
      const far = rake.map(([x, y]): Vec2 => [w - x, y]).reverse()
      for (const run of [rake, far]) {
        verge(k, run, 0.27, blue, 0.24, 0.06)
        verge(k, run, 0.14, dim(blue, 0.7), 0.05, 0.24)
      }
      for (const d of [-1, 1])
        for (const x of [1.86, 3.62]) {
          k.box(c + d * x, under(x) - 0.24, 0.14, 0.2, 0.1, 0.3, blue)
          k.box(c + d * (x - 0.1), under(x) - 0.31, 0.27, 0.3, 0.08, 0.05, blue)
        }
    }
  )
}
/** Long wall of an arm from its gable to the octagon, on the left or on the right of it. */
function armSide(k: Kit, s: Site, d: number, out: number, { pair = true, from = joint } = {}) {
  const ends: [Vec2, Vec2] = [
    [d * arm, out],
    [d * arm, from],
  ]
  if (d < 0) ends.reverse()
  const long = out - from,
    p = pair && long > 2.6 ? smallPair(long / 2) : undefined
  wall(k, s, ...ends, { tops: under(arm) - 0.03, bands: diagonal, ops: p?.lights ?? [] }, (w) => {
    if (p) pairWork(k, p, [0])
    if (long > 1) {
      zigzag(k, 0.02, w - 0.02, 0.4, 0.62)
      ribbon(
        k,
        [
          [0, 3.55],
          [w, 3.55],
        ],
        0.11,
        0.006,
        redBrick
      )
    }
  })
  eavesBoard(k, ...ends, under(arm), {
    trim: blue,
    gutter: blue,
    out: 0.25,
    drop: 0.25 * fall,
    ends: d < 0 ? [0.1, 0.3] : [0.3, 0.1],
  })
}

/** Slated clock turret with an open belfry on the west gable. */
function turret(k: Kit, s: Site) {
  const [w, long, low, neck, top] = [2.54, 1.56, 7.7, 9.72, 11.12]
  k.at(0, 0, west - long / 2, 0, () => {
    const paint = coat('slate:#85818c')
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        const [wide, deep] = i % 2 ? [long, w] : [w, long]
        const [x, z] = [wide / 2, deep / 2]
        const f = low - 0.06
        // The slates sweep out a little at the foot.
        const turned: Site = { ...s, map: (u, v) => [u, v] }
        slope(
          k,
          turned,
          [
            [-x - 0.05, f, z + 0.05],
            [x + 0.05, f, z + 0.05],
            [x, neck, z],
            [-x, neck, z],
          ],
          paint,
          low
        )
        k.box(0, neck + 0.02, z - 0.02, wide + 0.06, 0.3, 0.1, lead)
        if (i !== 2) clock(k, 0, 8.76, z + 0.045)
        // Posts, the rail in the middle of the openings and the arches over it.
        const bays = i % 2 ? 2 : 3,
          step = (wide - 0.17) / bays
        for (let j = 0; j <= bays; j++)
          k.box((j - bays / 2) * step, (neck + top) / 2, z - 0.09, 0.16, top - neck, 0.16, '#5b2f2a')
        k.box(0, 10.34, z - 0.09, wide - 0.2, 0.09, 0.12, '#7d7671')
        k.box(0, top - 0.09, z - 0.09, wide, 0.2, 0.14, '#54302b')
        for (let j = 0; j < bays; j++)
          for (const d of [-1, 1]) {
            const u = (j + 0.5 - bays / 2) * step
            k.tri(
              [u + d * (step / 2 - 0.07), 10.72, z - 0.05],
              [u + d * (step / 2 - 0.07), top - 0.15, z - 0.05],
              [u + d * 0.05, top - 0.15, z - 0.05],
              '#54302b'
            )
          }
        // Roof with a short ridge, and the soffit under its eaves.
        const [e, y, r] = [0.27, 11.06, 12.36]
        const half = i % 2 ? 0 : 0.42
        const corners: Point[] = [
          [-x - e, y, z + e],
          [x + e, y, z + e],
          [half, r, 0],
        ]
        if (half) corners.push([-half, r, 0])
        slope(k, turned, corners, coat('slate:#7f7d7c'), y)
        k.box(0, y - 0.02, z + e - 0.05, wide + 2 * e, 0.07, 0.12, '#4b3a37')
        k.box(0, y + 0.02, z + e / 2 - 0.05, wide + 2 * e - 0.05, 0.03, e + 0.12, '#463633')
      })
    k.box(0, neck + 0.1, 0, w - 0.1, 0.08, long - 0.1, '#5a5552')
    k.cyl(0.1, 10.5, 0, 0.14, 0.3, 0.46, '#3e3a30', 10)
    k.box(0, 10.8, 0, w - 0.3, 0.12, 0.12, '#3b2825')
    k.box(0, 12.38, 0, 0.95, 0.12, 0.16, lead)
    k.rod(0, 12.4, 0, 0, 12.72, 0, 0.06, '#5d5a55', 6)
    k.rod(0, 12.7, 0, 0, 13.82, 0, 0.022, '#3c3936', 5)
    k.box(0, 13.5, 0, 0.5, 0.05, 0.05, '#3c3936')
  })
  // Stone corbels and the painted board which carry the front of the turret.
  k.at(0, 0, west, 0, () => {
    k.box(0, low + 0.02, 0.2, w + 0.12, 0.2, 0.2, blue)
    k.box(0, low + 0.06, 0.06, w + 0.05, 0.1, 0.3, dim(blue, 0.75))
    for (const x of [-1.06, -0.37, 0.33, 1.02]) k.box(x, low - 0.24, 0.12, 0.22, 0.3, 0.28, '#c5ab7a')
  })
}
function clock(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y, z, 0.5, 0.5, 0.05, '#2b2b2e', 24, Math.PI / 2)
  k.cyl(x, y, z + 0.012, 0.455, 0.455, 0.05, '#efece2', 24, Math.PI / 2)
  k.cyl(x, y, z + 0.016, 0.255, 0.255, 0.048, '#dcd8cb', 20, Math.PI / 2)
  k.cyl(x, y, z + 0.018, 0.245, 0.245, 0.048, '#f3f0e7', 20, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * 2 * Math.PI
    // Numerals of one to three strokes read as Roman figures from the street.
    const n = i % 3 ? 2 : 3
    for (let j = 0; j < n; j++) {
      const d = (j - (n - 1) / 2) * 0.034
      k.box(
        x + 0.355 * Math.sin(t) + d * Math.cos(t),
        y + 0.355 * Math.cos(t) - d * Math.sin(t),
        z + 0.041,
        0.017,
        0.14,
        0.008,
        '#1f1f22',
        0,
        0,
        -t
      )
    }
  }
  for (const [t, r, wide] of [
    [5.3, 0.22, 0.036],
    [0.95, 0.34, 0.026],
  ])
    k.box(x + (r / 2) * Math.sin(t), y + (r / 2) * Math.cos(t), z + 0.054, wide, r, 0.01, '#1f1f22', 0, 0, -t)
}

/** Glazed octagon, its slate roof with four gablets, and the cross. */
function lantern(k: Kit, s: Site) {
  const sill = foot - 0.1,
    head = 14.72,
    grey = '#8d99a3'
  for (let i = 0; i < 8; i++)
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      const half = t8 * drum
      sheet(k, -half, half, sill, head, drum - 0.05, 'glass:#93a9b0')
      k.box(0, sill + 0.12, drum - 0.02, 2 * half, 0.24, 0.1, grey)
      k.box(0, head - 0.2, drum - 0.02, 2 * half + 0.02, 0.42, 0.08, dim(grey, 0.94))
      for (const x of [-half, -0.0, half])
        k.box(x, (sill + head) / 2, drum - 0.01, x ? 0.15 : 0.11, head - sill, 0.1, grey)
      for (const x of [-half / 2, half / 2])
        for (const d of [-1, 1])
          k.box(
            x + d * (half / 2 - 0.09),
            (sill + head) / 2,
            drum - 0.02,
            0.05,
            head - sill - 0.5,
            0.07,
            dim(grey, 0.8)
          )
      const turned: Site = { ...s, map: (u, v) => [u, v] }
      const [out, y] = [drum + 0.38, head]
      const top = 17.35
      slope(
        k,
        turned,
        [
          [-t8 * out, y, out],
          [t8 * out, y, out],
          [0, top, 0],
        ],
        worn,
        y
      )
      k.box(0, y - 0.03, out - 0.04, 2 * t8 * out, 0.08, 0.1, '#6d6455')
      k.box(0, y - 0.07, (out + drum) / 2 - 0.05, 2 * t8 * drum + 0.2, 0.03, out - drum + 0.1, '#5c5850')
      if (i % 2) return
      // Gablet over each side that faces an arm.
      const [z, w] = [1.16, 0.56]
      const f = top - ((top - y) * z) / out - 0.12
      k.tri([-w, f, z], [w, f, z], [0, top + 0.02, z], worn.tint, [
        [0, 0],
        [1.12 * worn.scale, 0],
        [0.56 * worn.scale, 1.1 * worn.scale],
      ])
      for (const d of [-1, 1]) {
        slope(
          k,
          turned,
          [
            [d * w, f, z + 0.04],
            [0, top + 0.04, z + 0.04],
            [0, top + 0.04, 0],
            [d * w * 0.9, f + 0.1, 0.5],
          ],
          worn,
          y
        )
        k.rod(d * (w + 0.02), f, z + 0.03, 0, top + 0.05, z + 0.03, 0.035, lead, 5)
      }
      k.rod(0, top, z, 0, top + 0.62, z, 0.022, '#77716a', 5)
      k.rod(0, top + 0.05, z, 0, top + 0.05, 0, 0.05, lead, 5)
    })
  k.rod(0, 17.3, 0, 0, 18.1, 0, 0.09, '#6b645c', 6)
  k.rod(0, 18, 0, 0, 20.7, 0, 0.035, '#55504a', 5)
  k.at(0, 0, 0, Math.PI / 2, () => {
    k.box(0, 19.95, 0, 0.92, 0.07, 0.07, '#55504a')
    for (const d of [-1, 1]) k.box(d * 0.44, 19.95, 0, 0.06, 0.2, 0.06, '#55504a')
  })
  k.box(0, 20.68, 0, 0.06, 0.06, 0.2, '#55504a')
}

/** Diagonal side of the octagon with two pairs. */
function diagonalSide(k: Kit, s: Site, plain: boolean) {
  const half = joint - arm
  const w = half * Math.SQRT1_2,
    pairs = [smallPair(w - 1.72), smallPair(w + 1.72)]
  wall(
    k,
    s,
    [-w, side],
    [w, side],
    { tops: over(side) - 0.05, bands: diagonal, ops: plain ? [] : pairs.flatMap((p) => p.lights) },
    (wide) => {
      if (plain) return
      for (const p of pairs) pairWork(k, p, [0])
      zigzag(k, 0.02, wide - 0.02, 0.38, 0.6)
      zigzag(k, 0.02, wide - 0.02, 0.56, 0.78)
      const mid = wide / 2
      ribbon(
        k,
        [
          [mid - 0.75, 3.52],
          [mid - 0.12, 3.52],
          [mid, 3.36],
          [mid + 0.12, 3.52],
          [mid + 0.75, 3.52],
        ],
        0.12,
        0.007,
        redBrick
      )
      pipe(k, 0.12, 0.05, 3.7, 0.08, blue)
      pipe(k, wide - 0.12, 0.05, 3.7, 0.08, blue)
    }
  )
  eavesBoard(k, [-w, side], [w, side], over(side), {
    trim: blue,
    gutter: blue,
    out: 0.34,
    drop: 0.34 * steep,
    ends: [0.1, 0.1],
  })
}

/** Round east end with a light in each of five sides, under a slate half cone. */
function eastEnd(k: Kit, s: Site) {
  const top = under(arm) - 0.03
  // Seen from outside the ring runs from the south round to the north.
  const at = ([u, v]: Vec2): Vec2 => [-v, u]
  apseRing.slice(1).forEach((q, i) => {
    const p = apseRing[i],
      long = Math.hypot(q[0] - p[0], q[1] - p[1])
    const lit = i > 0 && i < 6
    const o = lancet(long / 2, 0.52, 1.0, 3.2)
    wall(k, s, at(p), at(q), { tops: top, bands: diagonal, ops: lit ? [o] : [] }, () => {
      if (lit) {
        lancetWork(k, o)
        ledge(k, o.x, o.low, 0.95)
      }
    })
    eavesBoard(k, at(p), at(q), under(arm), {
      trim: blue,
      gutter: blue,
      out: 0.25,
      drop: 0.25 * fall,
      ends: [0.04, 0.04],
    })
    const edge = ([u, v]: Vec2): Point => {
      const f = (arm + 0.3) / arm
      return [-v * f, under(arm + 0.27), apse.from + (u - apse.from) * f]
    }
    slope(k, s, [edge(q), edge(p), [0, ridge, apse.from]], slates, eaves)
  })
  for (const d of [-1, 1]) {
    const ends: [Vec2, Vec2] = [
      [d * arm, apse.from],
      [d * arm, joint],
    ]
    if (d < 0) ends.reverse()
    const o = lancet(d > 0 ? 0.95 : apse.from - joint - 0.95, 0.52, 1.0, 3.2)
    wall(k, s, ...ends, { tops: top, bands: diagonal, ops: [o] }, () => {
      lancetWork(k, o)
      ledge(k, o.x, o.low, 0.95)
    })
    eavesBoard(k, ...ends, under(arm), { trim: blue, gutter: blue, out: 0.25, drop: 0.25 * fall })
    slatePattern(k, d)
  }
  armRoof(k, s, apse.from)
  k.rod(0, ridge, apse.from + 0.05, 0, ridge + 0.5, apse.from + 0.05, 0.03, '#55504a', 5)
}
/** Diamonds and points of pale slates on the slopes of the east arm. */
function slatePattern(k: Kit, d: number) {
  const size = Math.hypot(1, fall)
  // Half a square of slates centred on a point of the slope: along the ridge and down from it.
  const patch = (z: number, down: number, w: number, h: number) => {
    const p = (dz: number, v: number): Point => {
      const x = (down + v) / size
      return [d * (x + 0.012), under(x) + 0.014, z + dz]
    }
    const [a, b, c, e] = [p(-w / 2, h / 2), p(w / 2, h / 2), p(w / 2, -h / 2), p(-w / 2, -h / 2)]
    const uv: Vec2[] = [
      [0, 0],
      [w * pale.scale, 0],
      [w * pale.scale, h * pale.scale],
      [0, h * pale.scale],
    ]
    const ring = d > 0 ? [b, a, e, c] : [a, b, c, e],
      light: Point = [pale.gain, pale.gain, pale.gain]
    k.tri(ring[0], ring[1], ring[2], pale.tint, [uv[0], uv[1], uv[2]], light)
    k.tri(ring[0], ring[2], ring[3], pale.tint, [uv[0], uv[2], uv[3]], light)
  }
  for (const z of [11.2, 9.05, 6.9]) {
    const r = 3
    for (let i = -r; i <= r; i++)
      for (const j of i === -r || i === r ? [0] : [-(r - Math.abs(i)), r - Math.abs(i)])
        patch(z + i * 0.15, 1.35 + j * 0.15, 0.16, 0.15)
  }
  for (let i = 0; i < 20; i++) {
    const z = 12 - i * 0.32,
      down = 0.35 + (i % 4 === 2 ? 0.3 : i % 2 ? 0.16 : 0)
    if (over(z) < under(0) - 0.6) patch(z, down, 0.3, 0.15)
  }
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) patch(11.6 - i * 0.98, 6.36 - j * 0.16, 0.6 - j * 0.2, 0.15)
}

/** Porch at the street with one gable over its door and one to the south. */
function porchWork(k: Kit, s: Site) {
  // Seen from the west: X is the south coordinate, Z the west one.
  const f = -porch.west,
    b = -porch.east,
    [l, r] = [arm, porch.south]
  const e = 2.2,
    top = 4.34,
    mid = 5.53,
    half = 1.28,
    rise = (top - e) / half
  const step = s.grade(5.62, f + 0.4) + 0.06
  const o = { ...opening(5.62 - l, 1.08, step, 2.24, 0.34), round: false }
  const line: Vec2[] = [
    [0, e],
    [mid - half + 0.2 - l, e + 0.2 * rise],
    [mid - l, top - 0.1],
    [mid + half - l, e],
    [r - l, e],
  ]
  wall(k, s, [l, f], [r, f], { tops: line, bands: diagonal, ops: [o] }, (w) => {
    plankDoor(k, o, 1.36)
    for (const [d, z, wide] of [
      [0.12, 0.012, 0.22],
      [0.34, 0.02, 0.2],
    ])
      ribbon(
        k,
        [[o.x - 0.54 - d, step], ...crown(o.x, 0.54 + d, 1.36, 0.88 + d), [o.x + 0.54 + d, step]],
        wide,
        z,
        redBrick
      )
    k.box(o.x, step - 0.065, 0.05, 1.5, 0.16, 0.5, '#8f8878')
    // Notice with a blue arrow. Its text is not legible in the photographs.
    k.box(o.x - 0.04, 1.6, -0.27, 0.42, 0.34, 0.03, '#f1f1ee')
    k.box(o.x - 0.04, 1.52, -0.25, 0.32, 0.09, 0.012, '#2f5f91')
    pipe(k, 0.08, 0.02, 2.05, 0.09, blue)
    pipe(k, mid + half - l + 0.05, 0.02, 2.05, 0.09, blue)
    toothed(k, w, -1, 0.3, e, 0.012, 0.2)
    // Pierced and arched timber in the gable, painted blue.
    k.at(mid - l, 0, 0.34, 0, () => {
      const w2 = half + 0.12
      for (const d of [-1, 1]) {
        verge(
          k,
          d < 0
            ? [
                [-w2, e - 0.12 * rise],
                [0, top + 0.06],
              ]
            : [
                [0, top + 0.06],
                [w2, e - 0.12 * rise],
              ],
          0,
          blue,
          0.22,
          0.08
        )
        verge(
          k,
          d < 0
            ? [
                [-w2, e - 0.12 * rise],
                [0, top + 0.06],
              ]
            : [
                [0, top + 0.06],
                [w2, e - 0.12 * rise],
              ],
          -0.18,
          dim(blue, 0.7),
          0.05,
          0.36
        )
      }
      const z = -0.02
      k.tri([-0.62, 3.05, z], [0.62, 3.05, z], [0, 4.1, z], dim(blue, 0.93))
      k.box(0, 3.02, 0.02, 1.34, 0.13, 0.08, blue)
      const arch = crown(0, 1.06, 2.32, 0.5, 6)
      arch.slice(1).forEach(([x, y], i) => {
        const [u, v] = arch[i]
        k.box(
          (x + u) / 2,
          (y + v) / 2,
          0.01,
          Math.hypot(x - u, y - v) + 0.03,
          0.17,
          0.08,
          blue,
          0,
          0,
          Math.atan2(y - v, x - u)
        )
      })
      for (const d of [-1, 1]) k.box(d * 0.42, 2.9, 0, 0.1, 0.2, 0.07, blue)
      for (const [x, y] of [
        [-0.075, 3.5],
        [0.075, 3.5],
        [0, 3.63],
      ])
        k.cyl(x, y, z + 0.004, 0.07, 0.07, 0.012, '#23292d', 8, Math.PI / 2)
    })
  })
  wall(k, s, [l, west], [l, f], { tops: e, bands: diagonal })
  // South gable. Here X runs from the west to the east.
  const span = f - b
  wall(
    k,
    s,
    [r, f],
    [r, b],
    {
      tops: [
        [0, e],
        [span / 2, top - 0.1],
        [span, e],
      ],
      bands: diagonal,
    },
    (w) => {
      toothed(k, 0, 1, 0.3, e, 0.012, 0.2)
      toothed(k, w, -1, 0.3, e, 0.012, 0.2)
      zigzag(k, 0.05, w - 0.05, 0.42, 0.68)
      zigzag(k, 0.05, w - 0.05, 0.6, 0.86)
      diamond(k, w / 2, 2.5, 0.42)
      diamond(k, w / 2, 2.5, 0.2)
      ribbon(
        k,
        [
          [0, 2.02],
          [w, 2.02],
        ],
        0.1,
        0.007,
        redBrick
      )
      k.box(0.52, 1.6, 0.03, 0.62, 0.9, 0.04, '#e9eaec')
      sheet(k, 0.24, 0.8, 1.9, 2.02, 0.052, '#3f79b5')
      const fall2 = (top - e) / (w / 2)
      for (const run of [
        [
          [-0.2, e - 0.2 * fall2],
          [w / 2, top + 0.04],
        ],
        [
          [w / 2, top + 0.04],
          [w + 0.2, e - 0.2 * fall2],
        ],
      ] as Vec2[][]) {
        verge(k, run, 0.3, blue, 0.22, 0.06)
        verge(k, run, 0.14, dim(blue, 0.7), 0.05, 0.28)
      }
      for (const d of [-1, 1]) k.box(w / 2 + d * (w / 2 - 0.1), e - 0.14, 0.15, 0.5, 0.1, 0.34, blue)
    }
  )
  // The east wall.
  wall(k, s, [r, b], [l, b], { tops: e, bands: diagonal }, (w) => zigzag(k, 0.05, w - 0.05, 0.42, 0.68))
  // Two roofs that cross. The one over the door dies into the longer one.
  const c = (f + b) / 2,
    fall2 = (top - e) / (span / 2),
    q = 0.24
  const [edge, y0, y1] = [c + span / 2 + q, e - q * fall2, top + 0.02]
  const far = half + 0.12
  slope(
    k,
    s,
    [
      [r + 0.33, y0, 2 * c - edge],
      [r + 0.33, y1, c],
      [l - 0.35, y1, c],
      [l - 0.05, y0, 2 * c - edge],
    ],
    worn,
    e
  )
  slope(
    k,
    s,
    [
      [r + 0.33, y0, edge],
      [r + 0.33, y1, c],
      [mid, y1, c],
      [mid + far, y0, edge],
    ],
    worn,
    e
  )
  slope(
    k,
    s,
    [
      [mid - far, y0, edge],
      [mid, y1, c],
      [l - 0.35, y1, c],
      [l - 0.05, y0, edge],
    ],
    worn,
    e
  )
  for (const d of [-1, 1]) {
    slope(
      k,
      s,
      [
        [mid + d * far, e - 0.12 * rise + 0.03, f + 0.37],
        [mid, top + 0.05, f + 0.37],
        [mid, top + 0.05, c],
        [mid + d * far, e - 0.12 * rise + 0.03, f + 0.1],
      ],
      coat('slate:#96918f'),
      e
    )
    k.rod(mid + d * far, e - 0.05, f + 0.16, mid, top + 0.03, c + 0.04, 0.045, lead, 5)
  }
  k.rod(r + 0.34, top + 0.05, c, l - 0.3, top + 0.05, c, 0.07, tiles, 6)
  k.rod(mid, top + 0.08, f + 0.37, mid, top + 0.08, c, 0.07, tiles, 6)
  k.box((mid + far + r + 0.3) / 2, y0 - 0.04, edge + 0.03, r + 0.3 - mid - far, 0.09, 0.1, blue)
  k.box((l + r) / 2 + 0.1, y0 - 0.04, 2 * c - edge - 0.03, r - l + 0.2, 0.09, 0.1, blue)
}

/** Glazed lobby of recent years on the south arm, under a steep roof with steel edges. */
function lobbyWork(k: Kit, s: Site) {
  // Seen from the west again.
  const f = -lobby.front,
    [l, m, r] = [lobby.glass, lobby.brick, lobby.end]
  const steel = '#59636b',
    top = 5.22,
    mid = 11.85,
    pitch = 1.4
  const y = (x: number) => top - pitch * Math.abs(x - mid)
  const base = s.grade((l + m) / 2, f + 0.3) + 0.02
  const clear = 'plateGlass:#a9c2bd'
  // Glass front: a sheet with a pair of doors, and a sheet on the north side.
  k.at(0, 0, f - 0.04, 0, () => {
    const ring: Vec2[] = [
      [l, base],
      [m, base],
      [m, y(m) - 0.12],
      [mid, 3.72],
      [10.8, 3.72],
      [l, y(l)],
    ]
    for (let i = 2; i < ring.length; i++) k.tri([...ring[0], 0], [...ring[i - 1], 0], [...ring[i], 0], clear)
    // Closed panel in the top of the gable.
    k.tri([10.82, 3.74, 0], [2 * mid - 10.82, 3.74, 0], [mid, top - 0.12, 0], '#c4ccc8')
    k.box((l + m) / 2, base + 0.05, 0, m - l, 0.09, 0.06, steel)
    k.box(l + 1.92, 2.18, 0.01, 1.94, 0.05, 0.05, '#b9c0c0')
    for (const x of [l + 0.96, l + 1.92, m - 0.03])
      k.box(x, (base + 2.2) / 2, 0, 0.02, 2.2 - base, 0.03, '#b9c6c2')
    for (const d of [-1, 1]) {
      k.rod(l + 1.92 + d * 0.09, base + 0.45, 0.07, l + 1.92 + d * 0.09, 1.85, 0.07, 0.018, '#c9cccc', 6)
      for (const h of [0.6, 1.7]) k.box(l + 1.92 + d * 0.09, base + h, 0.035, 0.02, 0.02, 0.07, '#c9cccc')
    }
    for (let i = 0; i < 9; i++) k.box(l + 0.3 + i * 0.3, 1.12, 0.004, 0.05, 0.05, 0.006, '#e3e8e6')
  })
  onEdge(k, [l, arm], [l, f], (w) => {
    const h = y(l)
    k.tri([0, base, 0], [w, base, 0], [w, h, 0], clear)
    k.tri([0, base, 0], [w, h, 0], [0, h, 0], clear)
    k.box(w / 2, base + 0.05, 0, w, 0.09, 0.06, steel)
    k.box(w / 2, h, 0, w, 0.06, 0.07, steel)
    k.box(w / 2, (base + h) / 2, 0, 0.018, h - base, 0.03, '#b9c6c2')
  })
  // Brick on the south side of the doors, and round the corner.
  const clean: Bands = [
    [0.3, plinth],
    [99, coat('gault:#b39d72')],
  ]
  wall(
    k,
    s,
    [m, f],
    [r, f],
    {
      tops: [
        [0, y(m) - 0.1],
        [r - m, y(r) - 0.1],
      ],
      bands: clean,
    },
    () => toothed(k, 0, 1, 0.3, y(m) - 0.5, 0.012, 0.2)
  )
  wall(k, s, [r, f], [r, arm], { tops: y(r) - 0.1, bands: clean })
  wall(k, s, [m, arm], [m, f], { tops: y(m) - 0.12, bands: clean })
  // Metal roof, glass at the foot of the north slope.
  const back = (h: number) => Math.min(arm, (ridge - h) / fall - 0.05)
  const metal = coat('zinc:#666f76')
  const roof = (from: number, to: number, paint: string | undefined) => {
    const out = f + 0.34
    const ring: Point[] = [
      [from, y(from), out],
      [to, y(to), out],
      [to, y(to), Math.min(out, back(y(to)))],
      [from, y(from), Math.min(out, back(y(from)))],
    ]
    if (!paint) return slope(k, s, ring, metal, 2)
    k.tri(ring[0], ring[1], ring[2], paint)
    k.tri(ring[0], ring[2], ring[3], paint)
  }
  roof(10.8, mid, undefined)
  roof(r + 0.12, mid, undefined)
  const glassRing: Point[] = [
    [l, y(l), f],
    [10.8, y(10.8), f],
    [10.8, y(10.8), arm],
    [l, y(l), arm],
  ]
  k.tri(glassRing[0], glassRing[1], glassRing[2], clear)
  k.tri(glassRing[0], glassRing[2], glassRing[3], clear)
  k.at(0, 0, f + 0.34, 0, () => {
    verge(
      k,
      [
        [10.74, y(10.74)],
        [mid, top + 0.05],
      ],
      0,
      steel,
      0.24,
      0.1
    )
    verge(
      k,
      [
        [mid, top + 0.05],
        [r + 0.16, y(r + 0.16)],
      ],
      0,
      steel,
      0.24,
      0.1
    )
    verge(
      k,
      [
        [mid, top - 0.05],
        [r + 0.16, y(r + 0.16) - 0.1],
      ],
      -0.2,
      '#cfd4d1',
      0.04,
      0.32
    )
    verge(
      k,
      [
        [10.74, y(10.74) - 0.1],
        [mid, top - 0.05],
      ],
      -0.2,
      '#cfd4d1',
      0.04,
      0.32
    )
  })
  k.rod(mid, top + 0.04, f + 0.38, mid, top + 0.04, back(top), 0.05, steel, 5)
  // Pale ceiling level with the foot of the closed gable.
  k.box((10.8 + m) / 2, 3.76, (f + arm) / 2 - 0.05, m - 10.84, 0.04, f - arm - 0.1, '#cdd4d0')
  // Floor, and the inner doors in the wall of the arm.
  k.box((l + m) / 2, base - 0.06, (f + arm) / 2, m - l, 0.12, f - arm, '#6d7272')
  k.at(11.4, 0, arm, 0, () => {
    k.box(0, 1.1 + base, 0.03, 1.9, 2.2, 0.05, 'glass:#36424a')
    for (const x of [-0.95, 0, 0.95]) k.box(x, 1.1 + base, 0.05, 0.07, 2.2, 0.06, '#9aa3a4')
    k.box(0, 2.2 + base, 0.05, 1.97, 0.1, 0.06, '#9aa3a4')
  })
}

/** Low vestry on the south-east side, with its gable to the garden. */
function vestryWork(k: Kit, s: Site) {
  // In the frame of that side: X runs from the south to the north-east.
  const [a, b] = vestry.ends.map((e) => e),
    out = vestry.out,
    mid = (a + b) / 2,
    top = 6.4,
    e = 3.35,
    rise = (top - e) / ((b - a) / 2)
  const pair = smallPair((b - a) / 2)
  wall(
    k,
    s,
    [a, out],
    [b, out],
    {
      tops: [
        [0, e],
        [mid - a, top - 0.06],
        [b - a, e],
      ],
      bands: diagonal,
      ops: pair.lights,
    },
    (w) => {
      pairWork(k, pair, [0])
      zigzag(k, 0.05, w - 0.05, 0.42, 0.68)
      diamond(k, w / 2, 4.6, 0.3)
      for (const run of [
        [
          [-0.25, e - 0.25 * rise],
          [w / 2, top + 0.02],
        ],
        [
          [w / 2, top + 0.02],
          [w + 0.25, e - 0.25 * rise],
        ],
      ] as Vec2[][])
        verge(k, run, 0.22, blue, 0.22, 0.06)
    }
  )
  const step = s.grade(a - 0.4, 11.2) + 0.06
  const door = { ...opening(1.9, 0.95, step, 2.15, 0.2), round: false }
  const light = lancet(3.3, 0.5, 1.15, 2.7)
  wall(k, s, [a, side - 0.1], [a, out], { tops: e, bands: diagonal, ops: [door, light] }, () => {
    plankDoor(k, door, 1.45)
    ribbon(
      k,
      [[door.x - 0.6, step], ...crown(door.x, 0.6, 1.45, 0.82), [door.x + 0.6, step]],
      0.2,
      0.012,
      redBrick
    )
    k.box(door.x, step - 0.065, 0.05, 1.3, 0.16, 0.5, '#8f8878')
    lancetWork(k, light)
    ledge(k, light.x, light.low, 0.85)
  })
  const north2 = lancet(2.2, 0.5, 1.15, 2.7)
  wall(k, s, [b, out], [b, side - 0.1], { tops: e, bands: diagonal, ops: [north2] }, () => {
    lancetWork(k, north2)
    ledge(k, north2.x, north2.low, 0.85)
  })
  for (const [x, d] of [
    [a, -1],
    [b, 1],
  ]) {
    slope(
      k,
      s,
      [
        [x + d * 0.25, e - 0.25 * rise, out + 0.25],
        [mid, top, out + 0.25],
        [mid, top, drum + (foot - top) / steep - 0.1],
        [x + d * 0.25, e - 0.25 * rise, side - 0.6],
      ],
      slates,
      e
    )
    k.box(x + d * 0.24, e - 0.34, (side + out) / 2 + 0.2, 0.1, 0.12, out - side + 0.3, blue)
  }
  k.rod(mid, top + 0.03, out + 0.26, mid, top + 0.03, drum + (foot - top) / steep, 0.08, tiles, 6)
}

/** Brick paving between the two porches, and the footway up to the true west wall. */
function ground(k: Kit) {
  k.at(churchAt[0], 0, churchAt[1], churchYaw, () =>
    terrain(k, () => {
      const brick = 'pavers:#b98f7c',
        flags = 'pavement:#cbc5b9'
      const lay = (ring: Vec2[], paint: string, y = 0.03) => k.convexGround(ring, y, paint)
      lay(
        [
          [porch.east, arm],
          [porch.east, lobby.glass],
          [-arm, lobby.glass],
          [-arm, joint],
          [-joint, arm],
        ],
        brick
      )
      lay(
        [
          [-13.6, porch.south],
          [-13.6, 14.1],
          [porch.east, 14.1],
          [porch.east, porch.south],
        ],
        brick
      )
      lay(
        [
          [porch.east, lobby.glass],
          [porch.east, 14.1],
          [lobby.front, 14.1],
          [lobby.front, lobby.glass],
        ],
        brick
      )
      lay(
        [
          [-14, -4.2],
          [-14, porch.south],
          [porch.west, porch.south],
          [-west, -4.2],
        ],
        flags
      )
      for (const [[u, v], [x, z]] of stands)
        k.at((u + x) / 2, 0, (v + z) / 2, Math.atan2(v - z, x - u), () => cycleStand(k, 0, 0))
    })
  )
}

export default {
  id: churchId,
  name: 'St Matthew’s Church',
  aliases: ['St Matthew’s', 'St Matthew’s Church, St Matthew’s Street'],
  view: [1377.6, -167.5, 1387.2, -178.3, 4.5],
  wall: 'stock:#9a8763',
  mass(k, b) {
    if (k.scope === 'district') ground(k)
    const quarter = Math.PI / 2
    // Heights count from the paving at the south-west side.
    let lift = 0
    facing(k, b, 0, 0, (s) => (lift = k.scope === 'district' ? s.grade(-9, 8.5) : 0.1))
    const turn = (n: number, paint: (s: Site) => void) => later(k, () => facing(k, b, n * quarter, lift, paint))
    turn(-1, (s) => {
      gableEnd(k, s, west, 1.27)
      armSide(k, s, -1, west)
      armSide(k, s, 1, west, { pair: false })
      armRoof(k, s, west + 0.3, { half: 1.25, back: west - 1.5 })
      pyramid(k, s, false)
      turret(k, s)
      porchWork(k, s)
    })
    turn(0, (s) => {
      gableEnd(k, s, south)
      armSide(k, s, 1, south)
      armSide(k, s, -1, south)
      armRoof(k, s, south + 0.3)
      pyramid(k, s, false)
      lantern(k, s)
    })
    turn(-1, (s) => lobbyWork(k, s))
    turn(2, (s) => {
      gableEnd(k, s, north)
      armSide(k, s, 1, north)
      armSide(k, s, -1, north)
      armRoof(k, s, north + 0.3)
      pyramid(k, s, false)
    })
    turn(1, (s) => {
      eastEnd(k, s)
      pyramid(k, s, false)
    })
    for (const n of [-0.5, 0.5, 1.5, 2.5])
      turn(n, (s) => {
        // The vestry covers the south-east side.
        diagonalSide(k, s, n === 0.5)
        pyramid(k, s, true)
      })
    turn(0.5, (s) => vestryWork(k, s))
    return true
  },
} satisfies BuildingDetail
