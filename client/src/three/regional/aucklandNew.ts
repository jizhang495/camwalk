import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import * as plan from './aucklandPlan'
import { coat, dim, ground, on, sheet, slope, wall, type Coat, type Light, type Look } from './defrevilleParts'
import { soldiers } from './modernParts'
import { sited } from './napierParts'

// The two newer blocks of Auckland Court on Auckland Road: orange-buff brick, pale grey boards, dark
// metal bays with wide windows, and dark zinc round the top.
//
// Seen: https://www.geograph.org.uk/photo/4823970 (4 February 2016) and
// https://www.geograph.org.uk/photo/5998696 (22 November 2018), both along Auckland Road from the
// south, with the name plate. https://www.geograph.org.uk/photo/5643591 (5 January 2018), the
// street front and the south side of the southern block. https://www.geograph.org.uk/photo/4469273
// (3 May 2015), its boarded north side over the cars.
// Measured: the slopes of the roofs in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the sides away from the road and the window spacing on them.
const brick = coat('gault:#c98e52'),
  cladding = coat('board:#c5cacd'),
  zinc = coat('zinc:#4a5054')
const metal = '#33373b',
  glass = 'glass:#5d717c',
  sill = '#4c4f50'
const looks = (paint: Coat): Look => ({ brick: paint, red: paint, stone: sill, frame: metal })
type Kind = 'brick' | 'boards' | 'zinc'
const coats: Record<Kind, Coat> = { brick, boards: cladding, zinc }
type Opening = {
  x: number
  w: number
  low: number
  top: number
  /** Narrow louvres beside the glass, on the left or the right. */
  vent?: 'left' | 'right'
  /** Dark panel instead of glass. */
  panel?: boolean
}

/** Dark metal window, z from the wall. */
function light(k: Kit, { x, w, low, top, vent, panel }: Opening, z = -0.09) {
  const h = top - low,
    y = (low + top) / 2,
    t = 0.055
  sheet(k, x - w / 2, x + w / 2, low, top, z, panel ? '#5b6166' : glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - t / 2), y, z + 0.035, t, h, 0.07, metal)
    k.box(x, y + s * (h / 2 - t / 2), z + 0.033, w - 2 * t, t, 0.066, metal)
  }
  if (!vent) return
  const mid = x + (vent === 'left' ? -1 : 1) * (w / 2 - 0.22)
  k.box(mid, y, z + 0.02, 0.36, h - 0.1, 0.05, '#2b2f32')
  k.box(mid + (vent === 'left' ? 0.2 : -0.2), y, z + 0.036, 0.05, h - 0.1, 0.07, metal)
  const n = Math.floor(h / 0.11)
  for (let i = 1; i < n; i++) k.box(mid, low + i * 0.11, z + 0.05, 0.34, 0.025, 0.03, '#4a5055', 0.5)
}
/** One storey or more in a single finish, from `base` up to `tops`. */
function part(k: Kit, a: Vec2, b: Vec2, base: number, tops: number | Vec2[], kind: Kind, openings: Opening[] = []) {
  wall(k, a, b, tops, looks(coats[kind]), {
    base,
    lights: openings.map(({ x, w, low, top }): Light => ({ x, w, low, top, panes: 'open', head: 'none', deep: 0.1 })), // prettier-ignore
    more: (w) => {
      for (const o of openings) {
        light(k, o)
        if (kind === 'brick' && !o.panel) soldiers(k, o.x, o.top, o.w + 0.1, brick)
      }
      const line: Vec2[] = typeof tops === 'number' ? [[0, tops], [w, tops]] : tops // prettier-ignore
      const height = (x: number) => {
        const i = Math.max(1, line.findIndex((p) => p[0] >= x - 1e-6))
        const [p, q] = [line[i - 1], line[i]]
        return p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0])
      }
      if (kind === 'zinc') {
        // Standing seams, left out over the windows.
        const n = Math.round(w / 0.45)
        for (let i = 0; i <= n; i++) {
          const x = (i * w) / n
          if (openings.some((o) => Math.abs(o.x - x) < o.w / 2 + 0.03)) continue
          k.box(x, (base + height(x)) / 2, 0.012, 0.03, height(x) - base, 0.04, '#3a3f43')
        }
      }
      if (kind === 'boards') {
        const low = Math.min(...line.map((p) => p[1]))
        for (let y = base + 0.2; y < low; y += 0.2) {
          const cuts = openings.filter((o) => y > o.low - 0.05 && y < o.top + 0.02).sort((p, q) => p.x - q.x)
          let from = 0
          for (const [p, q] of [...cuts.map((o): Vec2 => [o.x - o.w / 2, o.x + o.w / 2]), [w, w] as Vec2]) {
            if (p - from > 0.05) k.box((from + p) / 2, y, 0.004, p - from, 0.022, 0.016, '#8d9396')
            from = q
          }
        }
      }
    },
  })
}
/** Tall dark metal frame on the wall with one wide window on each of two floors. */
function framed(k: Kit, x: number, w: number, [low, top]: Vec2, floors: Vec2[], out = 0.42) {
  const mid = x + w / 2
  k.box(mid, (low + top) / 2, out / 2 - 0.035, w, top - low, out - 0.01, '#3b4044')
  // The front is a frame round the glass.
  const z = out - 0.04
  const stops = [low, ...floors.flat(), top]
  for (let i = 0; i < stops.length; i += 2) k.box(mid, (stops[i] + stops[i + 1]) / 2, z, w, stops[i + 1] - stops[i], 0.12, metal) // prettier-ignore
  for (const s of [-1, 1]) k.box(mid + s * (w / 2 - 0.07), (low + top) / 2, z + 0.002, 0.14, top - low, 0.12, metal)
  for (const [a, b] of floors) light(k, { x: mid, w: w - 0.28, low: a, top: b, vent: 'right' }, z + 0.012)
  k.box(mid, top + 0.03, out / 2, w + 0.08, 0.05, out + 0.1, dim(metal, 1.2))
}
/** Metal roof with one slope over a rectangle, a deep edge and seams. */
function monopitch(k: Kit, [u0, u1]: Vec2, [v0, v1]: Vec2, [left, right]: Vec2, over = 0.35) {
  const rise = (right - left) / (u1 - u0)
  const y = (u: number) => left + (u - u0) * rise
  const [a, b, c, d] = [u0 - over, u1 + over, v0 - over, v1 + over]
  slope(k, [[a, y(a) + 0.2, -c], [b, y(b) + 0.2, -c], [b, y(b) + 0.2, -d], [a, y(a) + 0.2, -d]], zinc) // prettier-ignore
  const turn = Math.atan(rise),
    long = Math.hypot(b - a, y(b) - y(a))
  const [um, vm] = [(a + b) / 2, (c + d) / 2]
  k.box(um, y(um) + 0.05, -vm, long - 0.04, 0.03, d - c - 0.04, '#8e9394', 0, 0, turn)
  for (const v of [c, d]) k.box(um, y(um) + 0.11, -v, long, 0.2, 0.05, metal, 0, 0, turn)
  for (const u of [a, b]) k.box(u, y(u) + 0.11, -vm, 0.05, 0.2, d - c, metal)
  const n = Math.round((d - c) / 0.6)
  for (let i = 1; i < n; i++) k.box(um, y(um) + 0.215, -(c + (i * (d - c)) / n), long, 0.03, 0.025, '#5b6166', 0, 0, turn) // prettier-ignore
}
/** Steel gate of upright bars in the open ground floor. */
function gate(k: Kit, x0: number, x1: number, low: number, top: number) {
  const n = Math.round((x1 - x0) / 0.12)
  for (let i = 0; i <= n; i++) k.box(x0 + (i * (x1 - x0)) / n, (low + top) / 2, -0.12, 0.025, top - low, 0.025, '#1f2122')
  for (const y of [low + 0.08, (low + top) / 2, top - 0.05]) k.box((x0 + x1) / 2, y, -0.12, x1 - x0, 0.05, 0.035, '#1f2122') // prettier-ignore
  sheet(k, x0, x1, low - 0.3, top + 0.1, -1.4, '#26282a')
  k.box((x0 + x1) / 2, top + 0.06, -0.7, x1 - x0, 0.04, 1.4, '#6f706e')
  k.box((x0 + x1) / 2, top + 0.13, -0.05, x1 - x0, 0.18, 0.08, '#6f706e')
  for (const x of [x0 + 0.03, x1 - 0.03]) k.box(x, (low + top) / 2 - 0.1, -0.76, 0.05, top - low + 0.3, 1.3, '#4a4b4b') // prettier-ignore
}
const pipe = (k: Kit, x: number, top: number, z = 0.08) => k.cyl(x, top / 2 - 0.2, z, 0.05, 0.05, top + 0.4, '#8b9194', 8) // prettier-ignore

/** Strip window and vertical panels, floor by floor. */
const stacked = (x: number, heads: number[], w = 0.75): Opening[] =>
  heads.flatMap((h) => [
    { x, w, low: h - 0.8, top: h },
    { x, w, low: h - 2.05, top: h - 0.84, panel: true },
  ])

export function courtNorth(k: Kit) {
  sited(k, plan.courtNorth, () => {
    const [d, base] = [8.85, -0.6],
      [brickTop, zincFoot] = [2.7, 8.2]
    const [n0, n1, s0, s1] = [0, 6.55, 7.05, 14.26]
    const roofN: Vec2 = [10.85, 11.75],
      roofS: Vec2 = [11.75, 10.95]
    const bayFloors: Vec2[] = [[3.25, 5.15], [5.85, 7.75]] // prettier-ignore
    // North half in brick.
    part(k, [n0, 0], [n1, 0], base, zincFoot, 'brick', [{ x: 1.7, w: 1.5, low: 0.9, top: 2.2 }])
    on(k, [n0, 0], [n1, 0], () => framed(k, 0.5, 2.7, [2.9, 8.05], bayFloors))
    part(k, [n0, 0], [n1, 0], zincFoot, [[0, roofN[0]], [n1, roofN[1]]], 'zinc', [{ x: 1.8, w: 2, low: 8.75, top: 10.4, vent: 'right' }]) // prettier-ignore
    on(k, [n0, 0], [n1, 0], () => pipe(k, 5.9, 10.9))
    part(k, [n0, d], [n0, 0], base, zincFoot, 'brick', [...stacked(2.2, [4.9, 7.6]), ...stacked(6.2, [4.9, 7.6]), { x: 4.2, w: 1.4, low: 0.9, top: 2.2 }]) // prettier-ignore
    part(k, [n0, d], [n0, 0], zincFoot, roofN[0], 'zinc', [{ x: 3, w: 1.6, low: 8.75, top: 10.3 }, { x: 6.9, w: 1.6, low: 8.75, top: 10.3 }]) // prettier-ignore
    // The recess between the halves.
    part(k, [n1, 0], [n1, 0.9], base, roofN[1], 'zinc')
    part(k, [s0, 0.9], [s0, 0], base, roofS[0], 'zinc')
    part(k, [n1, 0.9], [s0, 0.9], base, roofN[1] - 0.2, 'zinc', [{ x: 0.25, w: 0.4, low: 3, top: 10.6 }])
    // South half in boards over brick.
    part(k, [s0, 0], [s1, 0], base, brickTop, 'brick')
    part(k, [s0, 0], [s1, 0], brickTop, zincFoot, 'boards')
    on(k, [s0, 0], [s1, 0], () => framed(k, 0.35, 2.7, [2.95, 8.05], bayFloors))
    part(k, [s0, 0], [s1, 0], zincFoot, [[0, roofS[0]], [s1 - s0, roofS[1]]], 'zinc', [{ x: 1.5, w: 0.9, low: 8.8, top: 10.7 }, { x: 5.55, w: 3, low: 8.75, top: 10.4, vent: 'left' }]) // prettier-ignore
    part(k, [s1, 0], [s1, 1.1], base, brickTop, 'brick')
    on(k, [s1, 1.1], [s1, d], (w) => gate(k, 0, w - 0.5, base, 2.5))
    part(k, [s1, d - 0.5], [s1, d], base, brickTop, 'brick')
    k.box(s1 - 0.2, 1.05, -4.4, 0.36, 3.2, 0.36, '#d8d8d2')
    part(k, [s1, 0], [s1, d], brickTop, zincFoot, 'boards', [...stacked(3.4, [7.4]), ...stacked(3.4, [4.9]), ...stacked(6.9, [7.4, 4.9], 0.6)]) // prettier-ignore
    part(k, [s1, 0], [s1, d], zincFoot, roofS[1], 'zinc', [{ x: 1.55, w: 2.5, low: 8.75, top: 10.4 }, { x: 5.6, w: 2.2, low: 8.75, top: 10.4, vent: 'left' }]) // prettier-ignore
    on(k, [s1, 0], [s1, d], () => pipe(k, 0.12, 10.9))
    // Court side.
    const plainRow = (xs: number[], heads: number[]): Opening[] =>
      xs.flatMap((x) => heads.map((h) => ({ x, w: 1.25, low: h - 1.4, top: h })))
    part(k, [s1, d], [n0, d], base, zincFoot, 'brick', plainRow([2, 5.2, 9.6, 12.4], [2.3, 5, 7.7]))
    part(k, [s1, d], [s0, d], zincFoot, [[0, roofS[1]], [s1 - s0, roofS[0]]], 'zinc', plainRow([2, 5.2], [10.3]))
    part(k, [s0, d], [n0, d], zincFoot, [[0, roofN[1]], [s0, roofN[0]]], 'zinc', plainRow([2.6, 5.2], [10.3]))
    monopitch(k, [n0, s0 - 0.25], [0, d], [roofN[0], roofN[1]])
    monopitch(k, [s0 - 0.05, s1], [0, d], roofS)
  })
}

export function courtSouth(k: Kit) {
  sited(k, plan.courtSouth, () => {
    const [w, d, base] = [8.07, 21.57, -0.6],
      [left, right] = [8.8, 8.05],
      top = 7.45
    // Street front with the name plate, which both photographs show.
    part(k, [0, 0], [w, 0], base, top, 'brick')
    part(k, [0, 0], [w, 0], top, [[0, left], [w, right]], 'zinc') // prettier-ignore
    on(k, [0, 0], [w, 0], () => {
      framed(k, 0.35, 2.75, [1.75, 7.4], [[2.15, 4.2], [4.95, 7.05]], 0.6) // prettier-ignore
      pipe(k, 6.7, 8, 0.07)
      k.box(4.05, 3.05, 0.02, 1.04, 0.6, 0.03, '#eeece6')
      for (const [y, text, wide] of [[3.17, 'AUCKLAND', 0.92], [2.93, 'COURT', 0.6]] as const) // prettier-ignore
        k.sign(4.05, y, 0.04, wide, 0.22, text, '#eeece6', '#1f2124', 0, { height: 0.8, border: false, pixelsPerMetre: 500 }) // prettier-ignore
    })
    // South side: brick with upright windows and dark metal between the bays.
    const part4 = [0, 6.2, 9.4, 15.6, 18.6, d]
    part4.slice(1).forEach((b, i) => {
      const a = part4[i],
        l = b - a
      if (i % 2) {
        part(k, [w, a], [w, b], base, right, 'zinc', [{ x: 0.7, w: 0.7, low: 1, top: 3.3 }, { x: 0.7, w: 0.7, low: 4.1, top: 6.7 }]) // prettier-ignore
      } else {
        part(k, [w, a], [w, b], base, top, 'brick', [...stacked(l * 0.35, [6.6]), ...stacked(l * 0.35, [3.7]), ...(l > 5 ? stacked(l * 0.75, [6.6, 3.7]) : [])]) // prettier-ignore
        part(k, [w, a], [w, b], top, right, 'zinc')
      }
    })
    // North side: pale boards over an open place for cars, which the photograph of 2015 shows.
    const { u: inner, v: from, high, posts } = plan.under
    const wide = (x: number): Opening[] => [6.75, 4.3].map((h) => ({ x, w: 1.45, low: h - 0.62, top: h }))
    part(k, [0, d], [0, 0], high, top, 'boards', [...wide(d - 2.4), ...stacked(d - 5, [6.4], 0.5), ...stacked(d - 5, [4.1], 0.5), ...wide(12.6), ...stacked(9.4, [6.4, 4.1], 0.5), ...wide(6), ...stacked(2.6, [6.4, 4.1], 0.5)]) // prettier-ignore
    part(k, [0, d], [0, 0], top, left, 'zinc')
    part(k, [0, from], [0, 0], base, high, 'brick')
    part(k, [inner, from], [0, from], base, high, 'brick')
    part(k, [inner, d], [inner, from], base, high, 'brick', [{ x: 9, w: 1, low: 0, top: 2.1, panel: true }])
    k.box(inner / 2, high + 0.02, -(from + d) / 2, inner - 0.04, 0.05, d - from - 0.04, '#b7b6b0')
    for (const v of posts) k.box(0.2, high / 2 - 0.3, -v, 0.34, high + 0.6, 0.34, '#d9d9d3')
    for (const v of [6, 11.7, 17.5]) k.box(2.6, high - 0.03, -v, 0.3, 0.05, 1.2, 'light:#f1efe2')
    ground(k, [[0.05, from], [inner, from], [inner, d], [0.05, d]], '#8d8a84', 0.012) // prettier-ignore
    part(k, [w, d], [inner, d], base, high, 'brick')
    part(k, [w, d], [0, d], high, top, 'brick', [2, 5.6].flatMap((x) => [4.2, 6.75].map((h) => ({ x, w: 1.3, low: h - 1.4, top: h })))) // prettier-ignore
    part(k, [w, d], [0, d], top, [[0, right], [w, left]], 'zinc') // prettier-ignore
    monopitch(k, [0, w], [0, d], [left, right], 0.4)
  })
}
