import type { Feature, Vec2 } from '../../geo'
import { opening, panel, stroke, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { areaRail } from './clarendonParts'
import { flagged } from './earlStreetParts'
import { shutter, streetPlate } from './emmanuelRoadParts'
import { flatArch, houseSash, panelledDoor } from './jesusLaneHouses'
import { ivy } from './maltingLaneParts'
import {
  both,
  brick,
  door,
  downpipe,
  gable,
  gault,
  groove,
  lead,
  onFront,
  ones,
  railings,
  sill,
  sixes,
  sooty,
  stack,
  wall,
  yellow,
  type Grade,
} from './parkerParts'
import {
  corner,
  cornerAt,
  gardenBushes,
  gardenWall,
  lean,
  low,
  pedimentAt,
  pedimentPiers,
  pedimentRails,
  pediment,
  porches,
  steps,
} from './parksideRowPlan'
import { slope } from './wesleyCourt'

// 20 and 21 Parkside with their two square porches, and 22 with its open pediment.
// Fronts: https://www.geograph.org.uk/photo/710739 (22 February 2008), /5402883
// (18 February 2017) and /4319852 (30 October 2014). Eaves, ridges and stacks follow the
// 2022 height survey. The backs cannot be seen from a street, so their windows are estimated.
const slates = 'slate:#8b8c90',
  roll = 'slate:#6d6b69',
  timber = '#5d5148',
  stone = '#b9ab90',
  glass = 'glass:#354153'
const parkside = ['w64759007']

/** Capping along a hip or a ridge. */
export const cap = (k: Kit, a: Point, b: Point, r = 0.07) =>
  k.rod(a[0], a[1] + 0.02, a[2], b[0], b[1] + 0.02, b[2], r, roll, 6)

const light = (k: Kit) => (o: Opening) => houseSash(k, o, { ...sixes, glass, sill })

/** Rectangular porch: a closed side on the left, a square pier in front and an open right side. */
function porch(k: Kit, { l, r, out, pier, high }: (typeof porches)[number], tint: string, grade: Grade) {
  const mid = (l + r) / 2,
    w = r - l,
    foot = grade(mid, out) - 0.12,
    beam = high - 0.95
  const post = (x: number, z: number, d: number) => {
    k.box(x, (foot + beam) / 2, z, pier, beam - foot, d, tint)
    k.box(x, foot + 0.24, z, pier + 0.07, 0.34, d + 0.07, tint)
    k.box(x, beam - 0.1, z, pier + 0.07, 0.07, d + 0.07, tint)
    k.box(x, beam - 0.03, z, pier + 0.12, 0.07, d + 0.12, tint)
  }
  for (const s of both) post(mid + s * (w / 2 - pier / 2), out - pier / 2, pier)
  post(r - pier / 2, 0.12, 0.24)
  // The closed side stands level with the end wall of the house, with one sunk panel.
  k.box(l + 0.14, (foot + beam) / 2, (out - pier) / 2, 0.24, beam - foot, out - pier, tint)
  // Beam, cornice and plain blocking above it.
  k.box(mid, beam + 0.24, out / 2, w, 0.48, out, tint)
  k.box(mid, beam + 0.13, out / 2 + 0.02, w + 0.04, 0.05, out + 0.04, tint)
  k.box(mid, beam + 0.5, out / 2 + 0.05, w + 0.16, 0.07, out + 0.1, tint)
  k.box(mid, beam + 0.56, out / 2 + 0.09, w + 0.28, 0.08, out + 0.18, tint)
  k.box(mid, beam + 0.76, out / 2 - 0.02, w - 0.06, 0.36, out - 0.04, tint)
  k.box(mid, beam + 0.955, out / 2 - 0.02, w - 0.02, 0.05, out, tint)
  // Floor, with an arched hole for a boot scraper at the foot of each pier.
  const top = grade(mid, out) + 0.14
  k.box(mid, (top + foot) / 2, out / 2 - 0.02, w - 0.1, top - foot, out - 0.1, 'stone:#b5ac9b')
  k.box(mid, (top + foot) / 2 - 0.06, out + 0.06, w - 2 * pier + 0.1, top - foot - 0.12, 0.3, 'stone:#b5ac9b')
  for (const s of both) {
    const x = mid + s * (w / 2 - pier / 2),
      z = out + 0.038,
      y = grade(x, out) + 0.02
    panel(k, x, y + 0.12, z, 0.22, 0.24, '#1b1b1a')
    for (let i = 0; i < 6; i++) {
      const at = (j: number): Point => [
        x + 0.11 * Math.cos((j * Math.PI) / 6),
        y + 0.24 + 0.11 * Math.sin((j * Math.PI) / 6),
        z,
      ]
      k.tri([x, y + 0.24, z], at(i), at(i + 1), '#1b1b1a')
    }
  }
}

/** 20 and 21 Parkside. Their two roofs meet in a valley and share one slope to the road. */
function twoRoofs(k: Kit, w: number) {
  const e = 6.02,
    o = 0.28,
    v = 7.7
  const a: Point = [-o, e, o],
    b: Point = [w, e, o],
    m: Point = [v, e, o],
    c: Point = [w, 7.05, -1.2],
    d: Point = [13.98, 7.05, -10.9],
    p: Point = [4, 9.55, -4.6],
    q: Point = [4, 9.55, -8.25],
    r: Point = [11.2, 8.5, -3.2],
    s: Point = [11.2, 8.5, -9.3],
    t: Point = [v, 7.5, -1.85],
    u: Point = [v, 7.5, -10.35],
    f: Point = [-0.54 - o, e, -11.57 - o],
    g: Point = [v - 0.2, e, -11.82 - o],
    h: Point = [13.95, e, -12.05 - o]
  slope(k, slates, a, m, t, p)
  slope(k, slates, m, b, c, r, t)
  slope(k, slates, f, a, p, q)
  slope(k, slates, q, p, t, u)
  slope(k, slates, u, t, r, s)
  slope(k, slates, c, d, s, r)
  slope(k, slates, g, f, q, u)
  slope(k, slates, h, g, u, s, d)
  for (const [x, y] of [
    [a, p],
    [p, q],
    [q, f],
    [r, s],
    [s, h],
  ] as [Point, Point][])
    cap(k, x, y)
  // Lead shows in the valley from the road.
  for (const [x, y] of [
    [m, t],
    [t, u],
    [u, g],
  ] as [Point, Point][])
    k.rod(x[0], x[1] - 0.01, x[2], y[0], y[1] - 0.01, y[2], 0.09, lead, 5)
}

export function parksideCorner(k: Kit, site: Feature) {
  onFront(k, site, corner.edge, (w, base, grade) => {
    const top = 6.08
    const rear: Vec2[] = [
      [13.95, -12.05],
      [-0.54, -11.57],
    ]
    const upper = [2.3, 5.2, 9.75, 12.5].map((x) =>
      opening(x, x < 8 ? 1 : 0.94, x < 8 ? 4.35 : 4.45, 5.92, 0.13)
    )
    const lower = [opening(5.15, 1.15, 1, 3.05, 0.14), opening(12.4, 1.1, 1, 2.95, 0.14)]
    const ways = [opening(1.35, 1.06, 0.16, 2.6, 0.16), opening(8.75, 1.02, 0.16, 2.5, 0.16)]
    brick(k, [0, 0], [w, 0], base, top, gault, [...upper, ...lower])
    k.at(0, 0, 0, 0, () => {
      for (const o of [...upper, ...lower]) {
        light(k)(o)
        flatArch(k, o, 0.26, 0.09, yellow)
      }
      for (const [i, o] of ways.entries()) {
        k.at(0, 0, 0.17, 0, () => door(k, o, i ? 'enamel:#263b33' : 'enamel:#2b3431', { light: 0.36, bars: 3 }))
        panel(k, o.x, 1.45, 0.006, o.w + 0.5, 2.9, i ? 'enamel:#2c3d36' : '#d9d6cb')
      }
      // Louvred shutters at the window of No. 20.
      for (const s of both) shutter(k, 5.15 + s * 0.9, 0.98, 3.07, 0.56, 'enamel:#26332d')
      k.box(w / 2, 4.17, 0.025, w, 0.11, 0.05, 'stock:#a5aaa9')
      downpipe(k, 7.3, 0, grade(7.3, 0.1), 5.9)
      downpipe(k, 14.45, 0, grade(14.4, 0.1), 5.9)
      // The boxed eaves cast a dark line under the gutter.
      k.box(w / 2, 6.0, 0.16, w + 0.1, 0.05, 0.36, '#3d3a36')
      k.box(w / 2 - 0.12, 6.03, 0.33, w + 0.5, 0.1, 0.11, 'metal:#2b2b2a')
    })
    porch(k, porches[0], 'enamel:#e6e1d2', grade)
    porch(k, porches[1], 'enamel:#33443d', grade)
    for (const [l, r] of low.runs) areaRail(k, l, r, low.rail, grade, low.high)
    const y = grade(low.pier, low.rail)
    k.box(low.pier, y + 0.8, low.rail, 0.46, 1.72, 0.46, 'stock:#a9a495')
    k.box(low.pier, y + 1.68, low.rail, 0.56, 0.1, 0.56, 'stone:#b3ac9c')
    // Clarendon Street: a tall blank wall, one stair window and a green door.
    const flank = Math.hypot(0.54, 11.57)
    const stair = opening(5.25, 0.98, 4.3, 5.94, 0.14),
      back = opening(0.98, 0.92, 0.14, 2.3, 0.14)
    wall(k, [-0.54, -11.57], [0, 0], () => {
      const mid = flank / 2
      brick(k, [-mid, 0], [mid, 0], base, top, gault, [stair, back])
      const at = (o: Opening) => ({ ...o, x: o.x - mid })
      stairLight(k, at(stair))
      flatArch(k, at(back), 0.24, 0.07, yellow)
      door(k, at(back), 'enamel:#2f6b52', { light: 0.02, bars: 0 })
      k.box(0, 4.17, 0.02, flank, 0.1, 0.04, 'stock:#a5aaa9')
      k.box(0.05, 6.0, 0.16, flank + 0.3, 0.05, 0.36, '#3d3a36')
      k.box(0.05, 6.03, 0.33, flank + 0.6, 0.1, 0.11, 'metal:#2b2b2a')
      downpipe(k, 0.42 - mid, 0, 0, 5.9)
      // Both plates can be read on 22 February 2008 and 18 February 2017.
      streetPlate(k, mid - 1.05, 1.32, 1.35, 'Clarendon Street')
    })
    streetPlate(k, 0.62, 4.42, 0.8, 'Parkside')
    // The sides and the back that only the yards see.
    brick(k, [w - 0.03, 0], [rear[0][0] - 0.03, rear[0][1]], base, 7.05, gault)
    const yard = [2.2, 5.1, 9.6]
    brick(
      k,
      rear[0],
      rear[1],
      base,
      top,
      sooty,
      [
        ...yard.map((x) => opening(x, 0.95, 4.2, 5.7, 0.12)),
        ...[2.4, 9.5].map((x) => opening(x, 1.05, 1, 2.7, 0.12)),
        opening(5.2, 0.9, 0.1, 2.2, 0.12),
      ],
      (o) => (o.sill < 0.5 ? door(k, o, 'enamel:#3a4a44') : light(k)(o))
    )
    leanTo(k, base)
    garden(k, grade)
    twoRoofs(k, w)
    const buff = '#c9a878',
      red = '#a05b45'
    stack(k, [7.45, -4], [1.7, 0.72], 6.9, 10.15, sooty, [buff, red, buff, buff, red], 0.55)
    stack(k, [11.2, -6], [0.95, 0.6], 8, 10, sooty, [buff, buff], 0.5)
  })
  flagged(k, cornerAt(0.02, 0), cornerAt(14.65, 0), parkside)
}

/** Lean-to behind No. 20. Its slope shows above Clarendon Street, the side to the yard is an estimate. */
function leanTo(k: Kit, base: number) {
  const { l, r, far, low, high } = lean,
    near = -11.57
  brick(k, [l, far], [-0.54, near], base, low, gault)
  const slopes = (a: Vec2, b: Vec2, from: number, to: number, tint: string) =>
    gable(
      k,
      a,
      b,
      low,
      [
        [0, from],
        [Math.hypot(b[0] - a[0], b[1] - a[1]), to],
      ],
      tint
    )
  slopes([l, far], [-0.54, near], low, high, gault)
  brick(
    k,
    [r, far],
    [l, far],
    base,
    low,
    sooty,
    [opening(1, 0.86, 0.1, 2.15, 0.12), opening(2.8, 1, 1.05, 2.3, 0.12), opening(2.8, 0.9, 3.1, 4.3, 0.12)],
    (o) => (o.sill < 0.5 ? door(k, o, 'enamel:#2f6b52') : light(k)(o))
  )
  brick(k, [r, near - 0.14], [r, far], base, low, sooty)
  slopes([r, near - 0.14], [r, far], high, low, sooty)
  const e = low - 0.05
  slope(
    k,
    slates,
    [r + 0.12, e, far - 0.16],
    [l - 0.06, e, far - 0.16],
    [l - 0.06, high, near],
    [r + 0.12, high, near - 0.1]
  )
  // Dark edge along the slope, and the gutter over the yard.
  for (const x of [l - 0.05, r + 0.1])
    wall(k, x < 0 ? [x, far - 0.16] : [x, near], x < 0 ? [x, near] : [x, far - 0.16], (d) =>
      k.box(
        0,
        (e + high) / 2 - 0.05,
        0.02,
        Math.hypot(d, high - e),
        0.12,
        0.05,
        '#3d3a36',
        0,
        0,
        Math.atan2(high - e, d) * (x < 0 ? 1 : -1)
      )
    )
  k.box((l + r) / 2, e - 0.02, far - 0.2, r - l + 0.2, 0.1, 0.11, 'metal:#2b2b2a')
}

/** Garden wall along Clarendon Street, with the ivy and the bushes that show above it. */
function garden(k: Kit, grade: Grade) {
  const { line, high } = gardenWall
  for (let i = 1; i < line.length; i++)
    wall(k, line[i], line[i - 1], (d) => {
      const n = 2
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n,
          at = (m: 0 | 1) => line[i][m] + (line[i - 1][m] - line[i][m]) * t,
          y = grade(at(0), at(1)),
          x = (t - 0.5) * d
        k.box(x, y + high / 2 - 0.1, 0, d / n + 0.01, high + 0.1, 0.28, 'stock:#a89c86')
        k.box(x, y + 0.22, 0, d / n - 0.02, 0.66, 0.34, 'stock:#8d8375')
        k.box(x, y + high - 0.02, 0, d / n + 0.01, 0.1, 0.34, 'stock:#8b8478')
      }
      const y = grade(...line[i])
      if (i === 1)
        k.at(0, 0, 0.15, 0, () => ivy(k, [-1.4, 0.9], [y + 0.9, y + high + 0.3], { seed: 9, per: 30 }))
    })
  for (const [i, [u, v, wide, tall]] of gardenBushes.entries())
    leafyShrub(k, [u, grade(u, v), v], wide, tall, foliage(['#6f8748', '#5d7a40', '#6a8045'][i]), {
      seed: i + 4,
    })
}

/** Round-headed sash with radial bars over the stairs. */
function stairLight(k: Kit, o: Opening) {
  const a = o.w / 2,
    spring = o.head - a
  houseSash(k, { ...o, head: spring + 0.05 }, { columns: 3, rows: 2, glass, sill })
  const z = -o.depth + 0.03,
    n = 12
  const at = (i: number, r = 1): Point => [
    o.x + r * a * Math.cos((i * Math.PI) / n),
    spring + r * a * Math.sin((i * Math.PI) / n),
    z,
  ]
  for (let i = 0; i < n; i++) {
    k.tri([o.x, spring, z], at(i), at(i + 1), glass)
    const [p, q] = [at(i, 0.93), at(i + 1, 0.93)]
    stroke(k, p[0], p[1], q[0], q[1], z + 0.02, 0.08, sill)
  }
  for (const i of [3, 6, 9]) {
    const p = at(i, 0.95)
    stroke(k, o.x, spring, p[0], p[1], z + 0.016, 0.026, sill)
  }
  // Brick up to the curve, level with the wall.
  for (const s of both)
    for (let i = 0; i < 6; i++) {
      const p = at(i),
        q = at(i + 1),
        X = (x: number) => (s > 0 ? x : 2 * o.x - x)
      const ring: Point[] = [
        [X(p[0]), p[1], 0.003],
        [X(o.x + a), p[1], 0.003],
        [X(o.x + a), q[1], 0.003],
        [X(q[0]), q[1], 0.003],
      ]
      if (s < 0) ring.reverse()
      k.tri(ring[0], ring[1], ring[2], gault)
      k.tri(ring[0], ring[2], ring[3], gault)
    }
}

/** Stone frame around a window, with a sill on two blocks and an optional cornice. */
function architrave(k: Kit, o: Opening, hood: boolean) {
  const { x, w, sill: a, head: b } = o,
    t = 0.17
  for (const s of both) {
    k.box(x + s * (w / 2 + t / 2 - 0.01), (a + b) / 2, 0.03, t, b - a, 0.06, stone)
    k.box(x + s * (w / 2 + t - 0.02), (a + b) / 2, 0.045, 0.05, b - a, 0.09, stone)
    k.box(x + s * (w / 2 + 0.02), a - 0.2, 0.05, 0.16, 0.16, 0.1, stone)
  }
  k.box(x, b + t / 2 - 0.01, 0.03, w + 2 * t, t, 0.06, stone)
  k.box(x, b + t - 0.02, 0.045, w + 2 * t, 0.05, 0.09, stone)
  k.box(x, a - 0.07, 0.06, w + 2 * t + 0.14, 0.11, 0.2, stone)
  if (!hood) return
  k.box(x, b + t + 0.07, 0.03, w + 2 * t, 0.12, 0.06, stone)
  k.box(x, b + t + 0.17, 0.1, w + 2 * t + 0.2, 0.09, 0.22, stone)
  for (const s of both) k.box(x + s * (w / 2 + t / 2), b + t + 0.05, 0.09, 0.12, 0.18, 0.12, stone)
}

/** Carved scrolls that meet at a shield over the door of 22. */
function scrolls(k: Kit, x: number, y: number) {
  for (const s of both) {
    let [u, v] = [1.08, 0.05]
    for (let i = 1; i <= 9; i++) {
      const t = i / 9,
        [U, V] = [1.08 - 0.82 * t, 0.05 + 0.34 * Math.sin((t * Math.PI) / 2) + 0.03 * Math.sin(t * 9)]
      const [m, n] = [(u + U) / 2, (v + V) / 2],
        turn = Math.atan2(V - v, s * (U - u))
      k.box(x + s * m, y + n, 0.13, Math.hypot(U - u, V - v) + 0.03, 0.09, 0.24, stone, 0, 0, turn)
      k.box(x + s * m, y + n / 2, 0.07, Math.abs(U - u) + 0.01, Math.max(0.02, n), 0.1, stone)
      ;[u, v] = [U, V]
    }
    k.ball(x + s * 1.05, y + 0.08, 0.17, 0.1, 0.09, 0.1, stone)
    k.ball(x + s * 0.27, y + 0.42, 0.2, 0.1, 0.1, 0.09, stone)
    for (const [d, h] of [
      [0.75, 0.14],
      [0.55, 0.2],
      [0.4, 0.22],
    ])
      k.ball(x + s * d, y + h, 0.12, 0.08, 0.07, 0.07, stone)
  }
  k.ball(x, y + 0.3, 0.16, 0.17, 0.24, 0.1, stone)
  k.ball(x, y + 0.6, 0.16, 0.08, 0.1, 0.09, stone)
}

export function parksidePediment(k: Kit, site: Feature) {
  onFront(k, site, pediment.edge, (w, base, grade) => {
    const top = 7.42,
      c = steps.at,
      half = 1.45,
      tint = sooty
    const xs = [1.65, 3.87, 8.97, 11.19]
    const upper = (x: number) => opening(x, 1.15, 5.07, 6.8, 0.15),
      lower = (x: number) => opening(x, 1.25, 1.15, 3.4, 0.15)
    const window = (o: Opening) => {
      houseSash(k, o, { ...ones, glass, sill: stone })
      architrave(k, o, o.sill < 3)
    }
    const side = (l: number, r: number, list: number[]) => {
      const holes = list.flatMap((x) => [upper(x - l), lower(x - l)])
      brick(k, [l, 0], [r, 0], base, top, tint, holes, window)
      k.box((l + r) / 2, 4.32, 0.035, r - l, 0.1, 0.07, stone)
      k.box((l + r) / 2, 4.48, 0.02, r - l, 0.2, 0.04, 'stock:#8f9496')
      k.box((l + r) / 2, 0.5, 0.025, r - l, 0.12, 0.05, stone)
    }
    side(0, c - half, xs.slice(0, 2))
    side(c + half, w, xs.slice(2))
    // The middle bay stands forward and runs up into the open pediment.
    const mid = opening(half, 1.44, steps.top, 3.3, 0.28)
    k.at(0, 0, 0.12, 0, () => {
      brick(
        k,
        [c - half, 0],
        [c + half, 0],
        base,
        top + 0.2,
        tint,
        [upper(half), mid],
        (o) => {
          if (o.sill > 3) return window(o)
          frontDoor(k, o)
        },
        stone
      )
      for (const s of both)
        wall(k, s < 0 ? [c - half, -0.12] : [c + half, 0], s < 0 ? [c - half, 0] : [c + half, -0.12], (d) =>
          panel(k, 0, (base + top) / 2, 0, d, top - base, tint, 0.86)
        )
      k.box(c, 4.32, 0.035, 2 * half, 0.1, 0.07, stone)
      k.at(c, 0, 0, 0, () => scrolls(k, 0, 3.72))
    })
    cornice(k, w, c, 2)
    // Broad steps, with the rails curving in to the door.
    const foot = grade(c, steps.out)
    const n = 3,
      rise = (steps.top - foot) / n
    for (let i = 0; i < n; i++) {
      const y = steps.top - i * rise,
        z = 0.5 + i * 0.34
      k.box(
        c,
        (y + foot - 0.2) / 2,
        z / 2 + 0.06,
        2 * (steps.half + 0.12 * i),
        y - foot + 0.2,
        z,
        'stone:#b5ac9b'
      )
    }
    for (const line of pedimentRails)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]].sort((p, q) => p[0] - q[0])
        const y = grade((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        railings(k, a, b, y + 0.12, 0.98)
        wall(k, a, b, (d) => k.box(0, y + 0.04, 0, d, 0.24, 0.2, 'stone:#aca596'))
      }
    for (const [u, v, high] of pedimentPiers) {
      const y = grade(u, v)
      k.box(u, y + high / 2 - 0.05, v, 0.48, high, 0.48, 'stock:#a9a495')
      k.box(u, y + high - 0.06, v, 0.58, 0.1, 0.58, 'stone:#b3ac9c')
    }
    flanks(k, w, base)
    roofs(k, w, c)
  })
  flagged(k, pedimentAt(0, 0), pedimentAt(12.79, 0), parkside)
}

/** Double door of varnished wood under a wide light, in a moulded stone frame. */
function frontDoor(k: Kit, o: Opening) {
  const wood = 'enamel:#51301f',
    z = -o.depth,
    leaf = o.w / 2 - 0.05
  for (const s of both) {
    k.box(o.x + s * (o.w / 2 - 0.03), (o.sill + o.head) / 2, z + 0.05, 0.06, o.head - o.sill, 0.14, wood)
    panelledDoor(
      k,
      o.x + s * (leaf / 2 + 0.008),
      o.sill + 0.02,
      leaf,
      2.18,
      z,
      wood,
      [
        [0.05, 0.3],
        [0.36, 0.62],
        [0.68, 0.95],
      ],
      groove(wood)
    )
    k.box(o.x + s * (o.w / 2 + 0.12), (o.sill + o.head) / 2, 0.04, 0.26, o.head - o.sill, 0.08, stone)
    k.box(o.x + s * (o.w / 2 + 0.22), (o.sill + o.head) / 2, 0.06, 0.06, o.head - o.sill, 0.12, stone)
    k.box(o.x + s * (o.w / 2 + 0.16), 3.5, 0.12, 0.2, 0.36, 0.2, stone)
  }
  // Dark rebate behind the meeting edge of the two leaves.
  k.box(o.x, (o.sill + 2.75) / 2, z - 0.03, o.w, 2.75 - o.sill, 0.03, '#24170f')
  k.box(o.x, 2.75, z + 0.05, o.w, 0.1, 0.12, wood)
  panel(k, o.x, 3.03, z + 0.02, o.w - 0.1, 0.48, 'glass:#2c3337', 0.9, 0.6)
  k.box(o.x, o.head + 0.13, 0.04, o.w + 0.5, 0.26, 0.08, stone)
  k.box(o.x, o.head + 0.38, 0.12, o.w + 0.84, 0.1, 0.28, stone)
}

/** Deep dark eaves on paired blocks, broken by the pale boards of the pediment. */
function cornice(k: Kit, w: number, c: number, g: number) {
  const line = 7.62,
    apex = 8.92,
    o = 0.52
  const run = (l: number, r: number) => {
    const x = (l + r) / 2,
      d = r - l
    k.box(x, 7.5, 0.05, d, 0.2, 0.1, timber)
    k.box(x, line + 0.03, o / 2, d, 0.07, o, timber)
    k.box(x, line + 0.1, o - 0.02, d + 0.02, 0.12, 0.1, 'metal:#2b2b2a')
    const n = Math.round(d / 0.55)
    for (let i = 0; i < n; i++) k.box(l + ((i + 0.5) * d) / n, 7.5, 0.24, 0.13, 0.18, 0.38, timber)
  }
  run(-o + 0.05, c - g + 0.55)
  run(c + g - 0.55, w + 0.12)
  // Brick rises behind the opening, below the sloping blocks.
  k.tri([c - g, line, 0.12], [c + g, line, 0.12], [c, apex - 0.06, 0.12], sooty)
  for (const s of both) {
    const from: Vec2 = [c + s * (g + 0.12), line + 0.02],
      to: Vec2 = [c, apex],
      turn = Math.atan2(to[1] - from[1], to[0] - from[0]),
      tilt = s < 0 ? turn : turn - Math.PI,
      long = Math.hypot(to[0] - from[0], to[1] - from[1])
    const board = (drop: number, z: number, high: number, deep: number, tint: string, short = 0) =>
      k.box((from[0] + to[0]) / 2, (from[1] + to[1]) / 2 - drop, z, long - short, high, deep, tint, 0, 0, tilt)
    board(0.02, o + 0.08, 0.2, 0.08, '#d9d5c9')
    board(0.03, o + 0.02, 0.1, 0.16, '#d9d5c9')
    board(0.09, 0.34, 0.06, 0.46, timber, 0.1)
    board(0.24, 0.16, 0.2, 0.1, timber, 0.3)
    for (let i = 0; i < 4; i++) {
      const t = (i + 0.6) / 4.4
      k.box(
        from[0] + (to[0] - from[0]) * t,
        from[1] + (to[1] - from[1]) * t - 0.19,
        0.32,
        0.13,
        0.17,
        0.34,
        timber,
        0,
        0,
        tilt
      )
    }
  }
}

function flanks(k: Kit, w: number, base: number) {
  // Behind the front block the house drops to a leaded range, with a taller wing beside the drive.
  brick(k, [0, -15.6], [0, 0], base, 7.5, sooty, [opening(5.2, 1, 4.6, 6.2, 0.12)], light(k))
  brick(
    k,
    [w, 0],
    [w, -18.05],
    base,
    7.62,
    sooty,
    [opening(3.4, 0.9, 4.9, 6.5, 0.12), opening(9.5, 1, 4.9, 6.5, 0.12), opening(12.6, 1, 4.9, 6.5, 0.12)],
    light(k)
  )
  const lights = [1.7, 4.4, 6.6].flatMap((x) => [opening(x, 1, 4.7, 6.3, 0.12), opening(x, 1.05, 1, 2.8, 0.12)])
  brick(k, [8, -15.6], [0, -15.6], base, 7.3, sooty, lights, light(k))
  brick(k, [8, -14.2], [8, -15.6], base, 7.3, sooty)
  brick(k, [10.7, -14.2], [8, -14.2], base, 8.2, sooty, [opening(1.3, 1, 4.7, 6.3, 0.12)], light(k))
  brick(k, [10.7, -18.05], [10.7, -14.2], base, 3.7, sooty)
  brick(k, [w, -18.05], [10.7, -18.05], base, 3.7, sooty)
  brick(k, [w, -14.2], [10.7, -14.2], 3.6, 8.2, sooty)
}

function roofs(k: Kit, w: number, c: number) {
  const e = 7.7,
    o = 0.5,
    r = 10.1,
    apex = 8.98,
    g = 2.12
  const a: Point = [-o, e, o],
    b: Point = [w + 0.1, e, o],
    p: Point = [3.7, r, -5],
    q: Point = [9.5, r, -5],
    s: Point = [w + 0.1, e, -10],
    t: Point = [-o, e, -10]
  slope(k, slates, a, b, q, p)
  slope(k, slates, t, a, p)
  slope(k, slates, b, s, q)
  slope(k, slates, s, t, p, q)
  for (const [x, y] of [
    [a, p],
    [b, q],
    [p, q],
    [t, p],
    [s, q],
  ] as [Point, Point][])
    cap(k, x, y, 0.08)
  // Small cross roof behind the pediment.
  const back = o - ((apex - e) / (r - e)) * (5 + o)
  for (const m of both) {
    const f: Point = [c + m * g, e + 0.02, o + 0.12],
      h: Point = [c, apex + 0.05, o + 0.12],
      i: Point = [c, apex + 0.05, back - 0.1]
    slope(k, slates, f, h, i)
  }
  cap(k, [c, apex + 0.03, o + 0.05], [c, apex + 0.03, back], 0.05)
  // Leaded range at the back, with the cupola over the stairs.
  const flat: Point[] = [
    [-0.1, 7.45, -8.4],
    [8, 7.45, -8.4],
    [8, 7.35, -15.75],
    [-0.1, 7.35, -15.75],
  ]
  const ridge: Point[] = [
    [2.2, 8.3, -8.4],
    [7, 8.3, -8.4],
    [6.6, 8.3, -14],
    [2.2, 8.3, -14],
  ]
  slope(k, lead, flat[3], flat[0], ridge[0], ridge[3])
  slope(k, lead, flat[2], flat[3], ridge[3], ridge[2])
  slope(k, lead, flat[1], flat[2], ridge[2], ridge[1])
  slope(k, lead, ...ridge)
  // Wing towards 23 Parkside, higher than the front.
  const [near, far] = [-6.6, -14.35],
    [l, m, n] = [8, 10.35, w + 0.12]
  slope(k, slates, [n, 7.6, far], [n, 7.6, near], [m, 10.65, near], [m, 10.65, far + 1.6])
  slope(k, slates, [l, 8.1, near], [l, 8.1, far], [m, 10.65, far + 1.6], [m, 10.65, near])
  slope(k, slates, [l, 8.1, far], [n, 7.6, far], [m, 10.65, far + 1.6])
  k.tri([l, 8.1, near], [n, 7.6, near], [m, 10.65, near], sooty)
  brick(k, [l, far + 0.15], [l, near], 7.3, 8.1, sooty)
  cap(k, [m, 10.65, near], [m, 10.65, far + 1.6], 0.08)
  slope(k, lead, [10.6, 3.7, -18.15], [w + 0.05, 3.7, -18.15], [w + 0.05, 4.1, -14.2], [10.6, 4.1, -14.2])
  k.box(3.6, 8.75, -8.3, 1.9, 1.5, 1.9, '#a9a79d')
  for (const s of both) {
    panel(k, 3.6 + s * 0.44, 8.95, -7.34, 0.72, 0.7, glass)
    k.at(3.6 + s * 0.96, 0, -8.3, (s * Math.PI) / 2, () => panel(k, 0, 8.95, 0, 1.5, 0.7, glass))
  }
  slope(k, lead, [2.5, 9.48, -7.2], [4.7, 9.48, -7.2], [3.6, 10.05, -8.3])
  slope(k, lead, [4.7, 9.48, -7.2], [4.7, 9.48, -9.4], [3.6, 10.05, -8.3])
  slope(k, lead, [4.7, 9.48, -9.4], [2.5, 9.48, -9.4], [3.6, 10.05, -8.3])
  slope(k, lead, [2.5, 9.48, -9.4], [2.5, 9.48, -7.2], [3.6, 10.05, -8.3])
  const red = '#a05b45',
    buff = '#c9a878'
  stack(k, [9.2, -7.2], [0.7, 0.7], 9, 10.75, sooty, [red], 1)
  stack(k, [0.5, -6.6], [0.6, 1.3], 7.4, 10.3, sooty, [buff, red, buff], 0.55)
}
