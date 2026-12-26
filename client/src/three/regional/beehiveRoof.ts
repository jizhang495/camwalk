import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

// Roofs of the Beehive Centre in the frame of a row: s along the front, d into the building.
type Point = [number, number, number]
type Plane = { ring: Vec2[]; high: (s: number, d: number) => number; along: 's' | 'd' }
/** How far the roof reaches over the front and the open ends, and over the rear wall. */
export const over = 1.3,
  lip = 0.3
/** Height of the slopes over the line of the walls. */
export const plate = 7.2
const sheet = 'metal:#a8a59c',
  seam = 'metal:#a09d94'

/** Keep the part of a convex outline with s between two lines. */
function clip(ring: Vec2[], [from, to]: Vec2): Vec2[] {
  for (const [line, side] of [
    [from, 1],
    [to, -1],
  ]) {
    const next: Vec2[] = []
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % ring.length]
      const a = side * (p[0] - line),
        b = side * (q[0] - line)
      if (a >= 0) next.push(p)
      if (a * b < 0) next.push([line, p[1] + ((q[1] - p[1]) * a) / (a - b)])
    })
    ring = next
  }
  return ring
}

/** Where a line across a convex outline enters and leaves it. */
function chord(ring: Vec2[], axis: 0 | 1, at: number): Vec2 | undefined {
  const hits: number[] = []
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    if (p[axis] < at !== q[axis] < at)
      hits.push(p[1 - axis] + ((q[1 - axis] - p[1 - axis]) * (at - p[axis])) / (q[axis] - p[axis]))
  })
  return hits.length < 2 ? undefined : [Math.min(...hits), Math.max(...hits)]
}

function paint(k: Kit, planes: Plane[], range: Vec2) {
  const pitch = 1
  for (const { ring: whole, high, along } of planes) {
    const ring = clip(whole, range)
    if (ring.length < 3) continue
    const at = ([s, d]: Vec2, up = 0): Point => [s, high(s, d) + up, -d]
    for (let i = 2; i < ring.length; i++) k.tri(at(ring[0]), at(ring[i - 1]), at(ring[i]), sheet)
    // Raised seams follow the fall of the roof. Those of the long slopes keep one rhythm through all units.
    const axis = along === 'd' ? 0 : 1
    const values = ring.map((p) => p[axis])
    const last = Math.max(...values) - 0.03
    for (let i = Math.ceil((Math.min(...values) + 0.03) / pitch); i * pitch < last; i++) {
      const line = chord(ring, axis, i * pitch)
      if (!line || line[1] - line[0] < 0.4) continue
      const [a, b] = line.map((t) => at(axis ? [t, i * pitch] : [i * pitch, t], 0.022))
      const mid = a.map((v, n) => (v + b[n]) / 2)
      const run = line[1] - line[0],
        fall = b[1] - a[1],
        long = Math.hypot(run, fall)
      if (axis) k.box(mid[0], mid[1], mid[2], long, 0.05, 0.045, seam, 0, 0, Math.atan2(fall, run))
      else k.box(mid[0], mid[1], mid[2], 0.045, 0.05, long, seam, Math.atan2(fall, run))
    }
  }
}

/**
 * The long sheds: two shallow slopes with a hip at each end that stops at two thirds of its height,
 * where a short steep slope closes the ridge. All of it is measured in the height survey.
 */
export function shedRoof(
  k: Kit,
  long: number,
  deep: number,
  range: Vec2,
  ends: Vec2,
  fronts: [Vec2, number, inner?: 'left' | 'right'][],
  /** The far end is open only behind this depth. */
  nook?: number,
  /** The roof goes on by this much there. */
  wing = 0
) {
  const mid = deep / 2,
    m = (10.65 - plate) / mid
  const low = 12,
    top = 13.5
  const front = (_s: number, d: number) => plate + m * d
  const rear = (_s: number, d: number) => plate + m * (deep - d)
  const [a, b] = ends
  const planes: Plane[] = [
    { ring: [[low, low], [long - low, low], [long - top, mid], [top, mid]], high: front, along: 'd' }, // prettier-ignore
    { ring: [[0, 0], [long, 0], [long - low, low], [low, low]], high: front, along: 'd' }, // prettier-ignore
    { ring: [[low, deep - low], [top, mid], [long - top, mid], [long - low, deep - low]], high: rear, along: 'd' }, // prettier-ignore
    { ring: [[-lip, deep + lip], [low, deep - low], [long - low, deep - low], [long + lip, deep + lip]], high: rear, along: 'd' }, // prettier-ignore
    { ring: [[0, 0], [low, low], [low, deep - low], [0, deep]], high: (s) => plate + m * s, along: 's' }, // prettier-ignore
    { ring: [[long, 0], [long, deep], [long - low, deep - low], [long - low, low]], high: (s) => plate + m * (long - s), along: 's' }, // prettier-ignore
    { ring: [[low, low], [top, mid], [low, deep - low]], high: (s) => plate + m * low + ((s - low) * (m * (mid - low))) / (top - low), along: 's' }, // prettier-ignore
    { ring: [[long - low, low], [long - low, deep - low], [long - top, mid]], high: (s) => plate + m * low + ((long - low - s) * (m * (mid - low))) / (top - low), along: 's' }, // prettier-ignore
  ]
  paint(k, planes, range)
  // The parts outside the walls: over the fronts, and round an open end with its two corners.
  for (const [[from, to], out, inner] of fronts) {
    if (!out) continue
    // In an inner corner the two eaves meet on the diagonal.
    const l = inner === 'left' ? from + out : from === 0 ? -a : from,
      r = inner === 'right' ? to - out : to === long ? long + b : to
    const ring: Vec2[] = [[from, 0], [l, -out], [r, -out], [to, 0]] // prettier-ignore
    paint(k, [{ ring, high: front, along: 'd' }], [Math.min(from, l), Math.max(to, r)])
  }
  if (a && range[0] === 0)
    paint(
      k,
      [{ ring: [[0, 0], [0, deep + lip], [-a, deep + lip], [-a, -over]], high: (s) => plate + m * s, along: 's' }], // prettier-ignore
      [-a, 0]
    )
  if (nook && range[1] === long)
    paint(
      k,
      [{ ring: [[long, nook], [long + wing + lip, nook], [long + wing + lip, deep + lip], [long, deep + lip]], high: (s) => plate + m * (long - s), along: 's' }], // prettier-ignore
      [long, long + wing + lip]
    )
  if (b && range[1] === long)
    paint(
      k,
      [{ ring: [[long, 0], [long + b, -over], [long + b, deep + lip], [long, deep + lip]], high: (s) => plate + m * (long - s), along: 's' }], // prettier-ignore
      [long, long + b]
    )
  return m
}

/** Tapi: a low hipped roof whose ridge runs back from the front, with a valley against Dreams. */
export function lowRoof(k: Kit, long: number, deep: number) {
  const h = long / 2,
    m = 0.18
  paint(
    k,
    [
      { ring: [[0, 0], [0, -over], [long + over, -over], [h, h]], high: (_s, d) => plate + m * d, along: 'd' }, // prettier-ignore
      { ring: [[0, 0], [h, h], [h, deep - h], [0, deep]], high: (s) => plate + m * s, along: 's' }, // prettier-ignore
      { ring: [[0, deep], [h, deep - h], [long + lip, deep + lip], [0, deep + lip]], high: (_s, d) => plate + m * (deep - d), along: 'd' }, // prettier-ignore
      { ring: [[long + over, -over], [long + over, deep + lip], [long + lip, deep + lip], [h, deep - h], [h, h]], high: (s) => plate + m * (long - s), along: 's' }, // prettier-ignore
    ],
    [-1, long + 2]
  )
  return m
}
