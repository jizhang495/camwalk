import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { Point } from './magdaleneRiver'
import type { Axes } from './quaysidePlan'
import { onWall } from './matthewSchoolParts'
import { crest, glaze, slopes, walling, type Light } from './tramYardParts'
import { along } from './wallFrame'

// Older single-storey ranges of St Matthew's Primary School: pale brown brick
// under grey gabled roofs. Only the range on Broad Street is on a photograph,
// by David Hallam-Jones, 27 August 2018: https://www.geograph.org.uk/photo/5914071
// The heights, ridges and lower parts of all of them follow the Environment
// Agency survey of 2019. Windows and doors behind the fences are estimates.
export const brown = 'gault:#b59b78',
  roof = 'slates:#797c80',
  trim = 'metal:#4a4d50',
  white = '#e9e7df',
  felt = 'matte:#74777a',
  sill = 'stone:#c4bba9'

export type Range = {
  /** Left, near, right and far edge in the frame. */
  box: [number, number, number, number]
  /** The ridge runs along S or along D, this far from the near or left edge. */
  run: 's' | 'd'
  ridge: number
  high: number
  /** Eaves on the near or left side and on the other. */
  eaves: [number, number]
  /** Gables at the start and the end, or a hip of this length. */
  ends?: [number, number]
  over?: number
}
/** Roof of a range with the brick of its gables. */
export function range(
  k: Kit,
  f: Axes,
  { box: [l, n, r, d], run, ridge, high, eaves, ends = [0, 0], over = 0.22 }: Range
) {
  const turned = run === 's',
    [a0, a1, b0, b1] = turned ? [l, r, n, d] : [n, d, l, r],
    mid = b0 + ridge,
    turn = (a: number, b: number, y: number): Point => (turned ? [a, b, y] : [b, a, y])
  const fall = [(high - eaves[0]) / (mid - b0), (high - eaves[1]) / (b1 - mid)],
    foot = [eaves[0] - over * fall[0], eaves[1] - over * fall[1]],
    [h0, h1] = ends,
    [s0, s1] = [a0 + h0, a1 - h1],
    // A hip starts at the outer edge, a gable runs over the wall.
    e0 = a0 - over,
    e1 = a1 + over
  const top = (at: number, hip: number, edge: number) => (hip ? at : edge)
  const [t0, t1] = [top(s0, h0, e0), top(s1, h1, e1)]
  const planes: Point[][] = [
    [turn(e0, b0 - over, foot[0]), turn(e1, b0 - over, foot[0]), turn(t1, mid, high), turn(t0, mid, high)],
    [turn(e1, b1 + over, foot[1]), turn(e0, b1 + over, foot[1]), turn(t0, mid, high), turn(t1, mid, high)],
  ]
  if (h0) planes.push([turn(e0, b1 + over, foot[1]), turn(e0, b0 - over, foot[0]), turn(s0, mid, high)])
  if (h1) planes.push([turn(e1, b0 - over, foot[0]), turn(e1, b1 + over, foot[1]), turn(s1, mid, high)])
  slopes(k, f, planes, roof)
  crest(k, f, turn(t0, mid, high + 0.02), turn(t1, mid, high + 0.02), 'matte:#5f6265', 0.075)
  if (h0)
    for (const [b, y] of [
      [b0 - over, foot[0]],
      [b1 + over, foot[1]],
    ])
      crest(k, f, turn(e0, b, y), turn(s0, mid, high), 'matte:#5f6265', 0.06)
  if (h1)
    for (const [b, y] of [
      [b0 - over, foot[0]],
      [b1 + over, foot[1]],
    ])
      crest(k, f, turn(e1, b, y), turn(s1, mid, high), 'matte:#5f6265', 0.06)
  const spot = (a: number, b: number) => {
    const [s, t] = turn(a, b, 0)
    return f.map([s, t])
  }
  // Gutters on both long sides.
  for (const [b, y] of [
    [b0 - over, foot[0]],
    [b1 + over, foot[1]],
  ])
    along(k, spot(e0, b), spot(e1, b), (w) => k.box(w / 2, y - 0.03, 0, w, 0.12, 0.12, trim))
  for (const [a, hip, edge] of [
    [a0, h0, e0],
    [a1, h1, e1],
  ]) {
    if (hip) continue
    // Brick of the gable, and a dark board on its edge.
    const [p, q] = (a === a0) === turned ? [b1, b0] : [b0, b1]
    const from = spot(a, p),
      to = spot(a, q),
      wide = Math.abs(q - p),
      apex = Math.abs(mid - p),
      [y0, y1] = p === b0 ? eaves : [eaves[1], eaves[0]],
      step = Math.min(y0, y1) - 0.02
    along(k, from, to, () =>
      walling(
        k,
        [
          [0, step],
          [wide, step],
          [wide, y1 - 0.02],
          [apex, high - 0.03],
          [0, y0 - 0.02],
        ],
        brown
      )
    )
    along(k, spot(edge, p), spot(edge, q), () => {
      for (const [x, y] of [
        [-over, foot[p === b0 ? 0 : 1]],
        [wide + over, foot[p === b0 ? 1 : 0]],
      ]) {
        const run2 = Math.hypot(apex - x, high - y)
        k.box(
          (x + apex) / 2,
          (y + high) / 2 - 0.07,
          0,
          run2,
          0.2,
          0.06,
          trim,
          0,
          0,
          Math.atan2(high - y, apex - x) + (x > apex ? Math.PI : 0)
        )
      }
    })
  }
}

/** One wall between two points of the frame, with its openings from the ground beside it. */
export function side(
  k: Kit,
  site: Feature,
  f: Axes,
  a: Vec2,
  b: Vec2,
  high: number,
  lights: (ground: (x: number) => number, w: number) => Light[] = () => [],
  low?: number
) {
  onWall(k, site, f.map(a), f.map(b), (w, base, ground) =>
    walling(
      k,
      [
        [0, low ?? base],
        [w, low ?? base],
        [w, high],
        [0, high],
      ],
      brown,
      lights((x) => ground(x), w)
    )
  )
}

/** White window of two or more lights. */
export const pane = (x: number, low: number, w = 1.5, h = 1.35, more: Partial<Light> = {}): Light => ({
  x,
  sill: low,
  w,
  h,
  leaves: Math.max(1, Math.round(w / 0.75)),
  rails: [0.68],
  paint: white,
  glass: 'glass:#3b4650',
  ledge: false,
  head: 'gault:#a68c69',
  high: 0.22,
  deep: 0.1,
  fill(k, o) {
    // The sill lies a few millimetres below the brick of the opening.
    k.box(o.x, o.sill - 0.046, 0.03, o.w + 0.16, 0.08, 0.16, sill)
    glaze(k, o)
  },
  ...more,
})
/** Flush door with a small light over it. */
export const door = (x: number, low: number, tint = 'enamel:#2f4a86', w = 1.05): Light => ({
  x,
  sill: low + 0.03,
  w,
  h: 2.35,
  deep: 0.12,
  head: 'gault:#a68c69',
  high: 0.22,
  fill(k, o) {
    const z = -0.12
    k.box(x, o.sill + o.h / 2, z - 0.01, w, o.h, 0.02, 'glass:#3b4650')
    k.box(x, o.sill + 1.02, z + 0.03, w - 0.12, 2, 0.05, tint)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.03), o.sill + o.h / 2, z + 0.03, 0.06, o.h, 0.09, white)
    for (const y of [2.05, o.h - 0.03]) k.box(x, o.sill + y, z + 0.03, w - 0.1, 0.06, 0.08, white)
    k.box(x + 0.22, o.sill + 1.5, z + 0.058, 0.16, 0.5, 0.012, 'glass:#4b5660')
    k.box(x - w / 2 + 0.17, o.sill + 1, z + 0.08, 0.04, 0.18, 0.05, 'metal:#c4c7c8')
  },
})
/** Flat felted roof with a thin white edge. */
export function flatRoof(k: Kit, f: Axes, ring: Vec2[], y: number, edges: number[]) {
  slopes(k, f, [ring.map(([s, d]): Point => [s, d, y])], felt)
  for (const i of edges)
    along(k, f.map(ring[i]), f.map(ring[(i + 1) % ring.length]), (w) => {
      k.box(w / 2, y - 0.06, 0.03, w + 0.14, 0.22, 0.1, white)
      k.box(w / 2, y + 0.05, 0.02, w + 0.14, 0.03, 0.16, trim)
    })
}
/** A window every so many metres along a wall. */
export const spaced = (w: number, n: number, make: (x: number) => Light) =>
  Array.from({ length: n }, (_, i) => make(((i + 0.5) * w) / n))
