import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { leafyShrub } from '../plants'
import * as plan from './aucklandPlan'
import {
  coat,
  dim,
  flat,
  ground,
  on,
  roof,
  sheet,
  slope,
  wall,
  white,
  type Light,
  type Look,
} from './defrevilleParts'
import { pitched } from './mitchamsParts'
import type { Plane } from './homePlan'
import { sited } from './napierParts'
import { court as tree, tree as plant } from './sidgwickPlanting'

// Auckland Court: the older ranges round a paved court. Buff brick with cream bands, white windows,
// hipped slates and teal timber in the corner bays, the middle bay and the gables.
//
// Seen: https://www.geograph.org.uk/photo/6447929 (30 April 2020) and
// https://www.geograph.org.uk/photo/6973366 (28 September 2021), the front to the common.
// https://www.geograph.org.uk/photo/6581029 (26 August 2020), the court with two gables, the steel
// ball in its ring of pebbles, the seat and the decks over the way through.
// https://www.geograph.org.uk/photo/5998696 (22 November 2018), the side to Auckland Road.
// https://www.geograph.org.uk/photo/5455384 (9 July 2017), the gables and bays to the east.
// Measured: ridges, eaves, hips and the narrower south end in the Environment Agency 1 m survey of
// 11 December 2019. Estimates: the stairs on the south side, the ground floor of the east side, the
// south end and the planting away from that photograph.
const brick = coat('gault:#bfa574'),
  slates = coat('slate:#6f675f'),
  teal = '#3f8296',
  cream = '#ece5cd',
  band = '#ddd2b4',
  glass = 'glass:#43525f',
  lift = 0.05
const look: Look = { brick, red: brick, stone: '#8f8a80', frame: white }
const heads = [1.85, 4.5, 7.25],
  high = [2.4, 5.05, 7.8]
type Opening = { x: number; w: number; low: number; top: number }

/** White window with a hung light over a fixed one. */
function light(k: Kit, { x, w, low, top }: Opening, z = -0.09) {
  const h = top - low,
    y = (low + top) / 2,
    t = 0.07
  sheet(k, x - w / 2, x + w / 2, low, top, z, glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - t / 2), y, z + 0.035, t, h, 0.07, white)
    k.box(x, y + s * (h / 2 - t / 2), z + 0.033, w - 2 * t, t, 0.066, white)
  }
  if (h > 1.3) k.box(x, low + h * 0.54, z + 0.034, w - 2 * t, 0.09, 0.068, white)
}
const tall = (x: number, list = heads): Opening[] => list.map((h) => ({ x, w: 0.86, low: h - 1.8, top: h })),
  small = (x: number, list = heads): Opening[] => list.map((h) => ({ x, w: 0.86, low: h - 0.95, top: h }))
/** Heights of the cream courses: over each head and under the next row of sills. */
const courses = (list: number[]) => [list[0] + 0.07, list[1] - 1.98, list[1] + 0.07, list[2] - 1.98]

function side(
  k: Kit,
  a: Vec2,
  b: Vec2,
  tops: number | Vec2[],
  openings: Opening[],
  {
    base = -0.9,
    bands = courses(heads),
    more,
  }: { base?: number; bands?: number[]; more?: (w: number) => void } = {}
) {
  // prettier-ignore
  const roofline = typeof tops === 'number' ? tops : Math.min(...tops.map((p) => p[1]))
  wall(k, a, b, tops, look, {
    base,
    lights: openings.map(({ x, w, low, top }): Light => ({ x, w, low, top, panes: 'open', head: 'none', deep: 0.1 })), // prettier-ignore
    more: (w) => {
      for (const o of openings) light(k, o)
      for (const y of bands) if (y < roofline - 0.15) k.box(w / 2, y + 0.05, 0.008, w, 0.1, 0.03, band)
      more?.(w)
    },
  })
}
/** A gable from its eaves to a point in the middle. */
const peak = (w: number, eaves: number, top: number): Vec2[] => [
  [0, eaves],
  [w / 2, top],
  [w, eaves],
]

/** Teal frame with white windows on each floor and cream panels between them. */
function glazing(k: Kit, w: number, low: number, top: number, floors: Vec2[], cols: number) {
  sheet(k, 0, w, low, top, 0, cream)
  for (const [sill, head] of floors) {
    sheet(k, 0.04, w - 0.04, sill, head, 0.012, glass)
    const bar = sill + (head - sill) * 0.6
    for (let i = 0; i < cols; i++) {
      const [a, b] = [(i * w) / cols + 0.05, ((i + 1) * w) / cols - 0.05]
      for (const x of [a + 0.03, b - 0.03]) k.box(x, (sill + head) / 2, 0.025, 0.06, head - sill, 0.05, white)
      for (const y of [sill + 0.04, bar, head - 0.04]) k.box((a + b) / 2, y, 0.024, b - a, 0.07, 0.048, white)
    }
    for (const y of [sill - 0.05, head + 0.05]) k.box(w / 2, y, 0.03, w, 0.1, 0.09, teal)
  }
  for (const y of [low + 0.06, top - 0.06]) k.box(w / 2, y, 0.03, w + 0.06, 0.13, 0.1, teal)
  for (let i = 0; i <= cols; i++) k.box((i * w) / cols, (low + top) / 2, 0.032, 0.1, top - low, 0.1, teal)
}
const upper: Vec2[] = [
  [3.05, 4.55],
  [5.75, 7.15],
]
/** Bay on brackets, `out` before the wall and from x to x + w. */
function bay(k: Kit, x: number, w: number, out: number, up = 0, cols = 2) {
  const [low, top] = [2.35 + up, 7.45 + up]
  const floors = upper.map(([a, b]): Vec2 => [a + up, b + up])
  k.box(x + w / 2, (low + top) / 2, out / 2 - 0.02, w, top - low, out, cream)
  k.at(x, 0, out - 0.015, 0, () => glazing(k, w, low, top, floors, cols))
  for (const s of [0, w]) {
    const z = out / 2
    for (const [a, b] of floors) k.box(x + s, (a + b) / 2, z - 0.02, 0.03, b - a, out - 0.14, glass)
    for (const y of [low + 0.06, 5.15 + up, top - 0.06]) k.box(x + s, y, z, 0.05, 0.12, out, teal)
    k.rod(
      x + (s ? w - 0.12 : 0.12),
      low - 0.45,
      0.02,
      x + (s ? w - 0.12 : 0.12),
      low,
      out - 0.06,
      0.045,
      teal,
      6
    )
  }
}
/** Bay round a corner of the front. `turn` is true for the one on the right. */
function cornerBay(k: Kit, corner: number, right: boolean) {
  const [out, w] = [0.36, 2.2],
    [low, top] = [2.35, 7.45]
  const [a, b] = right ? [corner - w, corner + out] : [corner - out, corner + w]
  k.box((a + b) / 2, (low + top) / 2, -(w - out) / 2, b - a - 0.02, top - low, w + out - 0.02, cream)
  on(k, [a, -out], [b, -out], (l) => glazing(k, l, low, top, upper, 2))
  if (right) on(k, [b, -out], [b, w], (l) => glazing(k, l, low, top, upper, 2))
  else on(k, [a, w], [a, -out], (l) => glazing(k, l, low, top, upper, 2))
  for (const [
    u,
    v,
    s,
    t,
  ] of right
    ? [[a + 0.2, 0, a + 0.2, -out], [corner, w - 0.2, b, w - 0.2], [corner, 0, b, -out]]
    : [[b - 0.2, 0, b - 0.2, -out], [corner, w - 0.2, a, w - 0.2], [corner, 0, a, -out]]) // prettier-ignore
    k.rod(u, low - 0.5, -v, s, low, -t, 0.05, teal, 6)
}
/** Boarded gable over a bay, in the frame of its wall, with its roof back to the slope behind. */
function gablet(
  k: Kit,
  x: number,
  half: number,
  out: number,
  foot: number,
  top: number,
  plane?: number,
  pitch = 1
) {
  // prettier-ignore
  k.tri([x - half, foot, out], [x + half, foot, out], [x, top, out], cream)
  const n = Math.round((2 * half) / 0.6)
  for (let i = 1; i < n; i++) {
    const u = x - half + (i * 2 * half) / n,
      h = (top - foot) * (1 - Math.abs(u - x) / half)
    if (h > 0.25) k.box(u, foot + h / 2, out + 0.02, 0.07, h, 0.05, teal)
  }
  k.box(x, foot + 0.05, out + 0.03, 2 * half, 0.14, 0.09, teal)
  const run = Math.hypot(half, top - foot),
    turn = Math.atan2(top - foot, half),
    // On a gable its roof ends at the wall.
    back = (y: number) => (plane === undefined ? 0 : -Math.max(0.02 - out, (y - plane) / pitch))
  for (const s of [-1, 1]) {
    k.box(
      x + (s * half) / 2,
      (foot + top) / 2 + 0.02,
      out + 0.14,
      run + 0.35,
      0.24,
      0.05,
      teal,
      0,
      0,
      -s * turn
    )
    const reach = half + 0.25,
      y = foot - (0.25 * (top - foot)) / half
    slope(
      k,
      [
        [x + s * reach, y + 0.16, out + 0.2],
        [x + s * reach, y + 0.16, back(y) + 0.02],
        [x, top + 0.16, back(top)],
        [x, top + 0.16, out + 0.2],
      ],
      slates
    )
  }
}

/** Roof with a gable at each end, teal boards and brackets under them. */
function range(k: Kit, u: Vec2, v: Vec2, eaves: number, ridge: number, over: Vec2 = [0.32, 0.32]) {
  roof(k, { u, v, along: 'u', eaves: eaves + lift, ridge: ridge + lift, ends: ['gable', 'gable'], over, verge: 0.36, cover: slates, board: teal, gutter: '#3a3f42' }) // prettier-ignore
  k.box((u[0] + u[1]) / 2, ridge + 0.1, -(v[0] + v[1]) / 2, u[1] - u[0] + 0.7, 0.09, 0.26, '#55514c')
  for (const [x, s] of [[u[0], -1], [u[1], 1]]) // prettier-ignore
    for (const y of [v[0] + 0.12, v[1] - 0.12]) k.box(x + s * 0.17, eaves - 0.12, -y, 0.34, 0.13, 0.1, teal)
}

export function aucklandCourt(k: Kit) {
  sited(k, plan.court, () => {
    const pitch = 0.55,
      w = 27.46,
      e = 7.7
    const planes: Plane[] = [
      [0, pitch, e],
      [0, -pitch, e + pitch * 10.4],
      [pitch, 0, e],
      [-pitch, 0, e + pitch * w],
    ]
    const on4 = (v: number) => e + pitch * (10.4 - v)
    // Front to the common: corner bays, and two bays under one gable in the middle.
    side(k, [0, 0], [w, 0], e, [
      ...[6.3, 9.85, 17.55, 21.1].flatMap((x) => tall(x)),
      ...[1.3, 12.35, 15.1, 26.1].flatMap((x) => tall(x, [heads[0]])),
      { x: 13.7, w: 0.95, low: -0.3, top: 1.85 },
    ], { base: -1.1, more: () => {
      bay(k, 11.3, 2.05, 0.4)
      bay(k, 14.05, 2.05, 0.4)
      gablet(k, 13.7, 2.9, 0.42, 7.5, 9.55, e, pitch)
    } }) // prettier-ignore
    cornerBay(k, 0, false)
    cornerBay(k, w, true)
    // Auckland Road: the middle bay under a small gable, then the brick gable of the west wing.
    side(k, [w, 0], [w, 9.98], e, [...tall(4.1), ...tall(1.2, [heads[0]]), ...tall(6.1), ...tall(8.3, [heads[0]])], { more: () => { // prettier-ignore
      bay(k, 7.3, 2.2, 0.4)
      gablet(k, 8.4, 1.5, 0.42, 7.5, 8.95, e, pitch)
    } }) // prettier-ignore
    const gable = (l: number, eaves: number, top: number) => peak(l, eaves, top)
    side(k, [w, 9.98], [w, 17.54], gable(7.56, e, 9.6), [...tall(2.1), ...tall(5.6)], { bands: [...courses(heads), 7.32] }) // prettier-ignore
    side(k, [w, 17.54], [18.42, 17.54], e, [...tall(2), ...small(4.6), ...tall(7.2)])
    side(k, [18.42, 17.54], [18.42, 9.98], gable(7.56, e, 9.6), [...tall(1.7), ...small(5.3)], { bands: [...courses(heads), 7.32] }) // prettier-ignore
    // The stairs on the court stand forward under the long slope.
    side(k, [18.42, 9.98], [16.89, 9.98], e, [])
    side(k, [16.89, 9.98], [16.89, 11.65], [[0, on4(9.98)], [1.67, on4(11.65)]], []) // prettier-ignore
    side(k, [16.89, 11.65], [15.02, 11.65], on4(11.65), [...small(0.95, [1.85, 4.5, 6.8])])
    side(k, [15.02, 11.65], [15.02, 13.05], [[0, on4(11.65)], [1.4, on4(13.05)]], []) // prettier-ignore
    side(k, [15.02, 13.05], [11.5, 13.05], on4(13.05), [{ x: 1.76, w: 1.5, low: 3, top: 5.7 }, { x: 1.76, w: 1.5, low: -0.02, top: 2.15 }]) // prettier-ignore
    side(k, [11.5, 13.05], [11.5, 11.85], [[0, on4(13.05)], [1.2, on4(11.85)]], []) // prettier-ignore
    side(k, [11.5, 11.85], [9.42, 11.85], on4(11.85), [...small(1.05, [1.85, 4.5, 6.7])])
    side(k, [9.42, 11.85], [9.42, 10.16], [[0, on4(11.85)], [1.69, on4(10.16)]], []) // prettier-ignore
    side(k, [9.42, 10.16], [7.02, 10.16], e, small(1.2))
    side(k, [7.02, 10.16], [7.02, 17.6], gable(7.44, e, 9.5), [...tall(1.7), ...small(5.4)], { bands: [...courses(heads), 7.32] }) // prettier-ignore
    side(k, [7.02, 17.6], [4.38, 17.6], e, small(1.3))
    // East wing: two gables, the way through under its decks, and the lower south end.
    const up = { bands: [...courses(high), 7.87], base: -0.5 },
      // The gables to the east carry one bay each, off their middle.
      bayed = (x: number, top: number) => ({ ...up, more: () => { bay(k, x - 1, 2, 0.4, 0.55); gablet(k, x, 1.25, 0.42, 8, top) } }), // prettier-ignore
      row = { bands: courses(high), base: -0.5 }
    side(k, [4.38, 17.6], [4.38, 24.6], gable(7, 8.25, 10.05), [...tall(1.6, high), ...small(5.1, high)], up) // prettier-ignore
    side(k, [4.38, 24.6], [3.2, 24.6], 8.25, [], row)
    side(k, [3.2, 24.6], [3.2, 25.9], 8.6, small(0.65, high), row)
    side(k, [3.2, 25.9], [4.38, 25.9], 8.25, [], row)
    side(k, [4.38, 25.9], [4.38, 32.6], gable(6.7, 8.25, 10), [...tall(1.5, high), ...small(4.95, high)], up) // prettier-ignore
    side(k, [4.38, 32.6], [-4.77, 32.6], 8.25, [{ x: 4.6, w: 0.95, low: 0.95, top: 2.9 }, ...small(6.6, high.slice(1)), ...small(2.4, high.slice(1))], row) // prettier-ignore
    side(k, [-4.77, 32.6], [-4.77, 25.9], gable(6.7, 8.25, 10), [...small(1.5, high), ...tall(4.9, [high[0]])], bayed(4.9, 9.15)) // prettier-ignore
    side(k, [-4.77, 25.9], [-3.3, 25.9], 8.25, [], row)
    side(k, [-3.3, 25.9], [-3.3, 24.6], 8.6, small(0.65, high), row)
    side(k, [-3.3, 24.6], [-4.77, 24.6], 8.25, [], row)
    side(k, [-4.77, 24.6], [-4.77, 17.78], gable(6.82, 8.25, 10.05), [...tall(5.2, high), ...tall(1.6, [high[0]])], bayed(1.6, 9.15)) // prettier-ignore
    side(k, [-4.77, 17.78], [-2, 17.78], e, [])
    side(k, [-2, 17.78], [-2, 10.15], gable(7.63, e, 9.5), [...small(1.9), ...tall(5.6, [heads[0]])], { more: () => { bay(k, 4.6, 2, 0.4); gablet(k, 5.6, 1.25, 0.42, 7.45, 8.65) } }) // prettier-ignore
    // Landings with teal boards in the corner beside the main range.
    side(k, [-2, 10.15], [0, 10.15], e, [], {
      more: () => {
        // prettier-ignore
        for (const y of [2.6, 5.3]) {
        sheet(k, 0.1, 1.95, y, y + 2.1, 0.015, '#2f3436')
        k.box(1, y + 0.08, 0.16, 1.98, 0.2, 0.32, '#b8b2a4')
        k.box(1, y + 0.68, 0.33, 1.98, 1, 0.05, teal)
        k.box(1, y + 1.2, 0.33, 1.98, 0.07, 0.1, dim(teal, 0.85))
      }
      },
    })
    side(k, [0, 10.15], [0, 0], e, [...tall(5.1), ...tall(8.9, [heads[0]])])
    // Roofs.
    pitched(k, [[-0.45, -0.45], [w + 0.45, -0.45], [w + 0.45, 10.4], [-0.45, 10.4]], planes.map(([a, b, c]): Plane => [a, b, c + lift]), slates) // prettier-ignore
    const long = (a: number, b: number, v: number) => {
      const [p, q] = [on4(10.4) + lift, on4(v) + lift]
      slope(k, [[a, p, -10.4], [b, p, -10.4], [b, q, -v], [a, q, -v]], slates) // prettier-ignore
      k.box((a + b) / 2, q - 0.05, -v - 0.03, b - a, 0.12, 0.1, '#3a3f42')
    }
    long(9.3, 11.5, 12.15)
    long(11.38, 15.14, 13.35)
    long(15.02, 17, 11.95)
    for (const [a, b] of [[7.3, 9.3], [17, 18.1]]) k.box((a + b) / 2, e, -10.45, b - a, 0.12, 0.12, '#3a3f42') // prettier-ignore
    const eaves = '#8b8578'
    k.box(w / 2, e - 0.24, 0.24, w + 0.9, 0.05, 0.5, eaves)
    k.box(w / 2, e - 0.17, 0.5, w + 1, 0.11, 0.1, teal)
    for (const [u, s] of [
      [0, -1],
      [w, 1],
    ]) {
      // prettier-ignore
      k.box(u + s * 0.24, e - 0.24, -5, 0.44, 0.05, 9.9, eaves)
      k.box(u + s * 0.5, e - 0.17, -5, 0.1, 0.11, 10.4, teal)
    }
    k.box(w / 2, 10.68, -5.2, w - 10.4, 0.09, 0.26, '#55514c')
    for (let i = 0; i < 9; i++) k.box(6.4 + i * 1.85, 10.76, -5.2, 0.3, 0.14, 0.2, '#4b4844')
    range(k, [18.42, w], [10.05, 17.54], e, 9.6, [0, 0.32])
    range(k, [-2, 7.02], [10.2, 17.6], e, 9.5, [0, 0.32])
    range(k, [-4.77, 4.38], [17.7, 24.6], 8.25, 10.05)
    range(k, [-4.77, 4.38], [25.9, 32.6], 8.25, 10)
    slope(k, [[-3.5, 8.35, -24.4], [-3.5, 8.35, -26.1], [-0.05, 9.4, -26.1], [-0.05, 9.4, -24.4]], slates) // prettier-ignore
    slope(k, [[3.4, 8.35, -24.4], [3.4, 8.35, -26.1], [-0.05, 9.4, -26.1], [-0.05, 9.4, -24.4]], slates) // prettier-ignore
    decks(k)
    southEnd(k)
    garden(k)
  })
}

/** Open landings with teal boards between the east wing and its south end, over the way through. */
function decks(k: Kit) {
  const { from, to, high: low } = plan.link,
    mid = -(from + to) / 2,
    deep = to - from - 0.02
  for (const y of [low, low + 2.7]) {
    k.box(-0.1, y + 0.12, mid, 6.9, 0.24, deep, '#b8b2a4')
    for (const u of [3.36, -3.56]) {
      k.box(u, y + 0.75, mid, 0.06, 1, deep, teal)
      k.box(u, y + 1.27, mid, 0.12, 0.07, deep, dim(teal, 0.85))
      for (let i = 1; i < 5; i++) k.box(u, y + 0.75, mid - deep / 2 + (i * deep) / 5, 0.075, 1, 0.02, dim(teal, 0.75)) // prettier-ignore
    }
  }
  slope(k, [[-3.75, 8.2, -from + 0.02], [3.55, 8.2, -from + 0.02], [3.55, 8.75, -to - 0.02], [-3.75, 8.75, -to - 0.02]], flat('#5a5650')) // prettier-ignore
  k.box(-0.1, 8.12, mid, 7.2, 0.08, deep, '#c9c3b3')
}
function southEnd(k: Kit) {
  const [u0, u1] = plan.south.u,
    [v0, v1] = [plan.link.to, plan.south.to]
  const ridge = -1.6,
    [el, er, top] = [8.75, 8.35, 9.4]
  const heads3 = [3, 5.65, 8.15]
  const about = { bands: courses(heads3), base: -0.2 }
  const line = (l: number, left: number, right: number, at: number): Vec2[] => [[0, left], [at, top], [l, right]] // prettier-ignore
  const w = u1 - u0
  side(k, [u1, v0], [u1, v1], er, [...tall(1.6, heads3), ...small(4.2, heads3), ...tall(6.9, heads3)], about)
  side(k, [u1, v1], [u0, v1], line(w, er, el, u1 - ridge), [...tall(2, heads3), ...tall(4.6, heads3)], about)
  side(k, [u0, v1], [u0, v0], el, [...tall(1.8, heads3), ...tall(4.4, heads3), ...small(7, heads3)], about)
  side(k, [u0, v0], [u1, v0], line(w, el, er, ridge - u0), [{ x: 2.4, w: 0.95, low: 1, top: 3 }, ...heads3.slice(1).map((h) => ({ x: 2.4, w: 0.95, low: h - 2, top: h }))], about) // prettier-ignore
  roof(k, { u: [u0, u1], v: [v0, v1], along: 'v', eaves: [el + lift, er + lift], ridge: top + lift, at: ridge, ends: ['gable', 'gable'], over: 0.32, verge: 0.3, cover: slates, board: teal, gutter: '#3a3f42' }) // prettier-ignore
}

function garden(k: Kit) {
  const slab = 'flags:#d8c8a6'
  ground(k, [[4.6, 24.95], [18.2, 24.95], [18.2, 34], [4.6, 34]], slab, 0.012) // prettier-ignore
  const [bu, bv] = plan.ball
  terrainAt(k, bu, bv, () => {
    k.cyl(0, 0.03, 0, 0.84, 0.84, 0.05, '#8d8b86', 20)
    for (let i = 0; i < 26; i++) {
      const a = i * 2.39996,
        r = 0.55 + ((i * 0.618) % 1) * 0.26
      k.ball(r * Math.cos(a), 0.06, r * Math.sin(a), 0.06, 0.035, 0.05, i % 3 ? '#c8c5bd' : '#9b988f')
    }
    k.ball(0, 0.62, 0, 0.58, 0.58, 0.58, 'metal:#c9cdd0')
  })
  // Seat of pale metal slats on two bent legs, turned towards the ball.
  const [su, sv] = plan.seat
  terrainAt(k, su, sv, () =>
    k.at(0, 0, 0, Math.PI / 2, () => {
      const metal = 'metal:#d3d6d6'
      for (let i = 0; i < 5; i++) k.box(0, 0.45, -0.16 + i * 0.09, 1.75, 0.03, 0.07, metal)
      for (let i = 0; i < 4; i++) k.box(0, 0.55 + i * 0.09, -0.22 - i * 0.03, 1.75, 0.07, 0.025, metal, -0.3)
      for (const s of [-0.72, 0.72]) {
        k.rod(s, 0, 0.26, s, 0.44, 0.02, 0.028, metal, 6)
        k.rod(s, 0.44, 0.02, s, 0.86, -0.32, 0.028, metal, 6)
        k.rod(s, 0, -0.24, s, 0.42, 0, 0.028, metal, 6)
      }
    })
  )
  const greens = [
    { core: 'foliage:#4b6a31', tints: ['#6f9141', '#86a24c', '#5d8037'] },
    { core: 'foliage:#3c5930', tints: ['#4c7038', '#5b7d40', '#3f6233'] },
  ]
  plan.shrubs.forEach(([u, v, w, h], i) =>
    terrainAt(k, u, v, () => leafyShrub(k, [0, 0, 0], w, h, greens[i % 2], { seed: i }))
  )
  plant(k, plan.maple[0], -plan.maple[1], tree, 0.62)
}
/** Stand something upright on the ground at a point of the plan. */
const terrainAt = (k: Kit, u: number, v: number, paint: () => void) =>
  k.at(u, 0, -v, 0, () => rigid(k, k.ground(0, 0), paint))
