import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { dim, flat, on, sheet, type Point } from '../regional/defrevilleParts'
import { beam, grounds, lining, onSite, planks } from '../regional/kimberleyCornerParts'
import { flatRoof, graphite, seamed } from '../regional/modernParts'
import { cut, downpipe, reveal, ring, type Hole } from '../regional/tenisonMasonry'
import { mullioned } from '../regional/defrevilleParts'
import type { BuildingDetail } from './types'

// 17 Aylestone Road, one of the few later houses of the road. The De Freville Conservation
// Area Appraisal of May 2020 describes "a single late 20th century timber clad dwelling":
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// The height survey of 2019 shows a two-storey house with a low ridge along the road, west
// of the outline on the map, and a flat roof 2.5 m high on its east side.
// No photograph was found. Colours, doors and windows are estimates.
const [west, east, front, back] = [-5, 4.1, 0.9, 7.6]
const eaves = 5.55,
  ridge = 6.7,
  middle = (front + back) / 2
const boards = '#9a7c5c',
  frame = '#3c4143'
const metal = flat('#6b7276')

type Light = Hole & { lights?: number; transom?: number }
/** Wall of level boards with metal windows. Corners and openings have plain boards round them. */
function clad(k: Kit, a: Vec2, b: Vec2, tops: Vec2[], lights: Light[], more?: (w: number) => void) {
  on(k, a, b, (w) => {
    const outline: Vec2[] = [[0, -0.1], [w, -0.1], ...tops.slice().reverse()]
    cut(
      k,
      outline,
      lights.map((h) => ring(h)),
      boards
    )
    const peak = Math.max(...tops.map((p) => p[1]))
    const at = (y: number): Vec2 => {
      // Width of the gable at a height above the eaves.
      const low = Math.min(...tops.map((p) => p[1]))
      if (y <= low) return [0, w]
      const t = (y - low) / (peak - low)
      return [(w / 2) * t, w - (w / 2) * t]
    }
    for (let y = 0.35; y < peak - 0.1; y += 0.165) {
      let from = at(y)[0]
      const end = at(y)[1]
      const gaps = lights
        .filter((h) => y > h.sill - 0.02 && y < h.head + 0.02)
        .map((h): Vec2 => [h.x - h.w / 2, h.x + h.w / 2])
        .sort((p, q) => p[0] - q[0])
      for (const [l, r] of [...gaps, [end, end] as Vec2]) {
        if (l - from > 0.02) sheet(k, from, l, y, y + 0.018, 0.006, dim(boards, 0.5))
        from = r
      }
    }
    // Dark brick foot and corner boards.
    k.box(w / 2, 0.08, 0.005, w, 0.42, 0.05, '#5e5148')
    for (const x of [0.05, w - 0.05]) k.box(x, tops[0][1] / 2, 0.012, 0.12, tops[0][1], 0.05, dim(boards, 0.8))
    for (const h of lights) {
      reveal(k, ring(h), 0, -0.1, dim(boards, 0.8))
      k.at(h.x - h.w / 2, 0, -0.04, 0, () =>
        mullioned(k, h.w, h.sill, h.head, h.lights ?? 1, { transom: h.transom ?? 0, frame, post: 0.06 })
      )
      k.box(h.x, h.head + 0.06, 0.02, h.w + 0.2, 0.12, 0.05, dim(boards, 0.8))
      k.box(h.x, h.sill - 0.04, 0.04, h.w + 0.2, 0.07, 0.15, frame)
    }
    more?.(w)
  })
}
const level = (w: number, y = eaves): Vec2[] => [
  [0, y],
  [w, y],
]
const light = (x: number, w: number, sill: number, head: number, lights = 1): Light => ({
  x,
  w,
  sill,
  head,
  lights,
})

function house(k: Kit) {
  const w = east - west,
    d = back - front
  clad(
    k,
    [west, front],
    [east, front],
    level(w),
    [
      light(2.1, 2.3, 0.75, 2.2, 3),
      light(7.4, 1.6, 0.95, 2.2, 2),
      light(2.1, 1.7, 3.5, 4.75, 2),
      light(4.95, 0.8, 3.7, 4.75),
      light(7.4, 1.6, 3.5, 4.75, 2),
    ],
    () => {
      // Front door with a side light under a flat hood.
      k.box(5.05, 1.1, 0.01, 1.5, 2.2, 0.06, frame)
      planks(k, [4.42, 5.3], [0.06, 2.14], 0.05, '#4d6a63', { pitch: 0.18, dark: 0.68 })
      k.box(5.54, 1.1, 0.04, 0.34, 2, 0.03, 'glass:#39454c')
      k.box(5.2, 1.06, 0.09, 0.035, 0.4, 0.04, '#c5c8c7')
      k.box(5.05, 2.42, 0.42, 2.1, 0.1, 0.9, graphite)
      k.box(5.05, 0.02, 0.4, 1.7, 0.12, 0.8, '#b0a998')
      downpipe(k, w - 0.25, eaves - 0.1, 0.1, frame)
    }
  )
  const gable: Vec2[] = [
    [0, eaves],
    [d / 2, ridge],
    [d, eaves],
  ]
  clad(k, [east, front], [east, back], gable, [light(2, 1.2, 3.6, 4.75, 2), light(5.2, 1.4, 0.9, 2.2, 2)])
  clad(
    k,
    [east, back],
    [west, back],
    level(w),
    [
      light(2.3, 2.4, 0.2, 2.25, 3),
      light(6.4, 1.5, 0.95, 2.2, 2),
      light(2.3, 1.6, 3.5, 4.75, 2),
      light(6.4, 1.6, 3.5, 4.75, 2),
    ],
    () => downpipe(k, 0.3, eaves - 0.1, 0.1, frame)
  )
  clad(k, [west, back], [west, front], gable, [light(3.4, 0.9, 3.7, 4.75)])
  // Low roof of standing-seam metal.
  const [o, v] = [0.45, 0.35]
  const fall = (ridge - eaves) / (d / 2),
    y = eaves - o * fall + 0.08
  const P = (a: number, b: number, c: number): Point => [a, c, -b]
  const [l, r] = [west - v, east + v]
  const slopes: [Point, Point, Point, Point][] = [
    [P(l, front - o, y), P(r, front - o, y), P(r, middle, ridge + 0.08), P(l, middle, ridge + 0.08)],
    [P(r, back + o, y), P(l, back + o, y), P(l, middle, ridge + 0.08), P(r, middle, ridge + 0.08)],
  ]
  for (const s of slopes) {
    seamed(k, s, metal, 0.52)
    lining(
      k,
      s.map(([a, b, c]): Point => [a, b - 0.12, c]),
      dim(boards, 0.8)
    )
    beam(k, [s[0][0], y - 0.06, s[0][2]], [s[1][0], y - 0.06, s[1][2]], 0.16, 0.09, graphite)
    for (const [a, b] of [
      [s[0], s[3]],
      [s[1], s[2]],
    ])
      beam(k, [a[0], a[1] - 0.05, a[2]], [b[0], b[1] - 0.05, b[2]], 0.16, 0.06, graphite)
  }
  k.box((l + r) / 2, ridge + 0.13, -middle, r - l, 0.07, 0.24, dim('#6b7276', 0.85))
  k.cyl(-2.7, ridge + 0.35, -5.2, 0.09, 0.09, 1, '#8d9295', 10)
}

/** Flat-roofed store and garage on the east side. */
function garage(k: Kit) {
  const [a, b, c, d] = [east, 10, 2, 5]
  clad(k, [a, c], [b, c], level(b - a, 2.42), [], () => {
    planks(k, [0.8, 3.3], [0.04, 2.12], 0.05, '#5b666a', { pitch: 0.2, dark: 0.7 })
    for (const x of [0.76, 2.05, 3.34]) k.box(x, 1.07, 0.06, 0.07, 2.14, 0.05, frame)
    k.box(2.05, 2.16, 0.06, 2.65, 0.09, 0.06, frame)
    k.box(4.75, 1.62, 0.02, 1.2, 0.66, 0.05, frame)
    k.box(4.75, 1.62, 0.035, 1.06, 0.52, 0.04, 'glass:#39454c')
  })
  clad(k, [b, c], [b, d], level(d - c, 2.42), [])
  clad(k, [b, d], [a, d], level(b - a, 2.42), [light(2.6, 1.2, 1, 2)])
  flatRoof(k, [a, b], [c, d], 2.45, graphite, '#77797a')
}

const model: BuildingDetail = {
  id: 'w312255974',
  name: '17 Aylestone Road',
  view: [886.2, -979, 892.2, -988.4, 3],
  wall: '#9a7c5c',
  roof: 'metal:#6b7276',
  roofRise: ridge - eaves,
  eaves,
  mass(k) {
    onSite(k, 'clad', () => {
      house(k)
      garage(k)
    })
    grounds(k, 'clad', {
      paving: [
        {
          ring: [
            [-0.9, -7.5],
            [0.8, -7.5],
            [0.8, front],
            [-0.9, front],
          ],
          finish: 'flags:#b8b1a2',
        },
        {
          ring: [
            [4.4, -7.6],
            [8.2, -7.7],
            [8.2, 2],
            [4.4, 2],
          ],
          finish: 'aggregate:#b9ad95',
        },
      ],
      shrubs: [
        { at: [-4.2, 0], wide: 1.3, high: 0.9, tint: '#6f8a48' },
        { at: [-2.6, -0.1], wide: 1.1, high: 0.7, tint: '#8c9a4c' },
        { at: [2.6, -0.1], wide: 1.4, high: 1, tint: '#56733a' },
      ],
    })
    return true
  },
}
export default model
