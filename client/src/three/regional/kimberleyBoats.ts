import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { stud, underside } from './boathouseParts'
import { flat, ground, slope, type Coat, type Point } from './defrevilleParts'
import { coat, dim, face } from './homeFinish'
import { stands, type Stand } from './kimberleyBoatsPlan'

// Parts of the boathouses at the end of Kimberley Road: cut metal panels,
// windows of any outline, metal roofs, block walls and club arms. Plans, as in
// boathouseParts, run along the front (u) and into the building (v), so that a
// point lies at (u, y, -v). Rings run anticlockwise seen from outside.

const both = [-1, 1]
export type Grade = (u: number, v: number) => number

/** Draw a building in its true place. `grade` gives the ground at a point of the plan. */
export function stand(k: Kit, site: Feature, id: Stand, paint: (grade: Grade, slip: number) => void) {
  const { at, yaw, slip } = stands[id]
  const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  const street = k.scope === 'district',
    level = foundationLevel(site)
  const grade: Grade = (u, v) =>
    street ? walkHeight(at[0] + u * c - v * s, at[1] - u * s - v * c) - level - slip : 0
  k.at(at[0], street ? slip : 0, at[1], yaw, () => paint(grade, slip))
}

/**
 * Paving in the plan, drawn just over the mapped paths: they cross the hard without
 * an edge of their own. Left out of a single building.
 */
export function apron(k: Kit, slip: number, ring: Vec2[], finish: string, y = 0.006) {
  if (k.scope === 'district') k.at(0, -slip, 0, 0, () => ground(k, ring, finish, y))
}
/** Narrow band of paving from a to b. */
export function seam(k: Kit, slip: number, [a, b]: Vec2, [c, d]: Vec2, wide: number, finish: string) {
  const long = Math.hypot(c - a, d - b)
  const [x, y] = [((d - b) / long) * (wide / 2), (-(c - a) / long) * (wide / 2)]
  apron(
    k,
    slip,
    [
      [a + x, b + y],
      [c + x, d + y],
      [c - x, d - y],
      [a - x, b - y],
    ],
    finish,
    0.012
  )
}
/** The old concrete of the landing, and the dark bricks between its bays. */
export const concrete = 'asphalt:#d9ceb7',
  pavers = 'setts:#8b807a'

/** Pale blocks with their joints: 375 mm long and 250 mm high. */
const stone = [0.377, 0.289, 0.177]
export function blockwork(hex: string): Coat {
  const plain = coat('board:' + hex).tint.split(':')[1]
  const linear = [1, 3, 5].map((i) => {
    const c = Number.parseInt(plain.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const parts = linear.map((c, i) => c / stone[i])
  const gain = Math.max(1, ...parts)
  const hexOf = parts
    .map((p) => {
      const c = p / gain
      const v = c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055
      return Math.round(255 * v)
        .toString(16)
        .padStart(2, '0')
    })
    .join('')
  return { tint: 'stone:#' + hexOf, gain, scale: 2.4 }
}

/** Flat piece of a wall with any convex outline. */
export function plate(k: Kit, ring: Vec2[], paint: Coat | string, z = 0) {
  const finish = typeof paint === 'string' ? flat(paint) : paint
  face(
    k,
    ring.map(([x, y]): Point => [x, y, z]),
    finish,
    ring
  )
}
/** Where a level or upright line crosses a convex ring. */
function crossing(ring: Vec2[], axis: 0 | 1, value: number): Vec2 | undefined {
  const cuts: number[] = []
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    const [p, q] = [a[axis] - value, b[axis] - value]
    if (p * q < 0) cuts.push(a[1 - axis] + ((b[1 - axis] - a[1 - axis]) * p) / (p - q))
  })
  return cuts.length < 2 ? undefined : [Math.min(...cuts), Math.max(...cuts)]
}
/** Smooth metal panels. Dark open joints run level at `rows` and upright at `columns`. */
export function panels(k: Kit, ring: Vec2[], tint: string, rows: number[], columns: number[] = [], z = 0) {
  plate(k, ring, tint, z)
  const line = dim(tint, 0.55)
  for (const y of rows) {
    const cut = crossing(ring, 1, y)
    if (cut) k.box((cut[0] + cut[1]) / 2, y, z + 0.002, cut[1] - cut[0], 0.022, 0.008, line)
  }
  for (const x of columns) {
    const cut = crossing(ring, 0, x)
    if (cut) k.box(x, (cut[0] + cut[1]) / 2, z + 0.002, 0.018, cut[1] - cut[0], 0.008, line)
  }
}

/** Glass of any convex outline in a frame. */
export function glazed(
  k: Kit,
  ring: Vec2[],
  frame: string,
  { z = 0, edge = 0.06, glass = 'glass:#3a454e', deep = 0.07 } = {}
) {
  plate(k, ring, glass, z)
  const [mx, my] = [0, 1].map((i) => ring.reduce((s, p) => s + p[i], 0) / ring.length)
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    const long = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (long < 0.05) return
    // The frame lies inside the outline.
    let [nx, ny] = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long]
    if ((mx - a[0]) * nx + (my - a[1]) * ny < 0) [nx, ny] = [-nx, -ny]
    const by = edge / 2
    stud(k, [a[0] + nx * by, a[1] + ny * by], [b[0] + nx * by, b[1] + ny * by], edge, frame, z + deep / 2, deep)
  })
}
/** Corners of an upright rectangle. */
export const pane = (l: number, r: number, low: number, top: number): Vec2[] => [
  [l, low],
  [r, low],
  [r, top],
  [l, top],
]

/**
 * A convex plane of metal roofing. Its standing seams keep to one place along the
 * eaves: across the plan (0) for eaves which run along u, or into it (2).
 */
export function seamed(k: Kit, ring: Point[], along: 0 | 2, tint: string, pitch = 0.6, thick = 0.015) {
  slope(k, ring, flat(tint))
  const places = ring.map((p) => p[along])
  const [from, to] = [Math.min(...places), Math.max(...places)]
  const n = Math.max(1, Math.round((to - from) / pitch)),
    line = dim(tint, 0.9)
  for (let i = 0; i <= n; i++) {
    const at = from + 0.02 + ((to - from - 0.04) * i) / n
    const cuts: Point[] = []
    ring.forEach((a, j) => {
      const b = ring[(j + 1) % ring.length]
      const [p, q] = [a[along] - at, b[along] - at]
      if (p * q < 0) cuts.push([0, 1, 2].map((m) => a[m] + ((b[m] - a[m]) * p) / (p - q)) as Point)
    })
    if (cuts.length < 2) continue
    const [[x, y, z], [u, v, w]] = cuts
    if (Math.hypot(u - x, w - z) > 0.05) k.rod(x, y + 0.012, z, u, v + 0.012, w, thick, line, 4)
  }
}
/** Board along the edge of a roof between two points of the local space. */
export function edgeBoard(k: Kit, a: Point, b: Point, high: number, deep: number, tint: string) {
  const run = Math.hypot(b[0] - a[0], b[2] - a[2])
  k.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.atan2(a[2] - b[2], b[0] - a[0]), () =>
    k.box(0, -high / 2, 0, Math.hypot(run, b[1] - a[1]), high, deep, tint, 0, 0, Math.atan2(b[1] - a[1], run))
  )
}
export { underside }

/** Shield with a flat top and a rounded point. */
export function shield(k: Kit, x: number, y: number, w: number, h: number, tint: string, z = 0.02) {
  const l = x - w / 2,
    r = x + w / 2,
    top = y + h / 2
  plate(
    k,
    [
      [x, top - h],
      [x + w * 0.32, top - h * 0.82],
      [r, top - h * 0.5],
      [r, top],
      [l, top],
      [l, top - h * 0.5],
      [x - w * 0.32, top - h * 0.82],
    ],
    tint,
    z
  )
}
/** Two crossed oars with their blades up. */
export function oars(
  k: Kit,
  x: number,
  y: number,
  long: number,
  tint: string,
  { z = 0.02, turn = 0.72, blade = tint } = {}
) {
  for (const s of both) {
    const [c, d] = [Math.cos(turn), Math.sin(turn)]
    const at = (t: number): Vec2 => [x + s * c * t * long, y + d * t * long]
    stud(k, at(-0.5), at(0.5), Math.max(0.012, long * 0.022), tint, z + (s > 0 ? 0.004 : 0), 0.01)
    stud(k, at(0.3), at(0.5), long * 0.075, blade, z + 0.006, 0.01)
  }
}
/** Arrows and letters of a weathervane on its rod. `letters` face the front. */
export function vane(k: Kit, u: number, v: number, foot: number, high: number, arm: number, tint = '#2b2d2f') {
  k.cyl(u, foot + high / 2, -v, 0.014, 0.02, high, tint, 6)
  const y = foot + high * 0.5
  k.box(u, y, -v, arm * 2, 0.022, 0.022, tint)
  k.box(u, y, -v, 0.022, 0.022, arm * 2, tint)
  k.ball(u, y, -v, 0.045, 0.045, 0.045, tint)
  // W and E, as the river sees them.
  const z = -v + 0.012,
    h = 0.17
  const w: Vec2[] = [
    [-0.09, 0.5],
    [-0.045, -0.5],
    [0, 0.25],
    [0.045, -0.5],
    [0.09, 0.5],
  ]
  const at = (x: number, [a, b]: Vec2): Vec2 => [x + a, y + b * h]
  for (let i = 1; i < w.length; i++)
    stud(k, at(u - arm - 0.1, w[i - 1]), at(u - arm - 0.1, w[i]), 0.024, tint, z, 0.02)
  k.box(u + arm + 0.04, y, z, 0.026, h, 0.02, tint)
  for (const t of [-1, 0, 1]) k.box(u + arm + 0.085, y + (t * (h - 0.026)) / 2, z, 0.1, 0.026, 0.02, tint)
}
