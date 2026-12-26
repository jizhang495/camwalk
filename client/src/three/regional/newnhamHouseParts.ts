import type { Feature, Vec2 } from '../../geo'
import { elevation, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { coat, face, type Coat } from './homeFinish'
import { flat, joinery } from './maltingHouse'

// Brickwork, roofs and garden walls of Newnham House and Mogford Lodge. The colours are
// read from the photographs that are named with each house.
export const white = '#f2f0e8',
  iron = 'enamel:#1f2424',
  lead = 'metal:#8d9497',
  net = 'glass:#b4bab6',
  up: Point = [0, 1, 0]
const forward: Point = [0, 0, 1]

type P = [number, number, number]
const minus = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: P, b: P) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: P, b: P): P => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]

/** Flat convex face in a scanned finish. Courses run along its first edge, which is its foot. */
export function slab(k: Kit, corners: Point[], paint: Coat, out: Point, foot = 0) {
  const ring = corners.filter((p, i) => Math.hypot(...minus(p, corners[(i + 1) % corners.length])) > 1e-4)
  if (ring.length < 3) return
  const d = minus(ring[1], ring[0]),
    l = Math.hypot(...d),
    e = d.map((v) => v / l) as P,
    n = cross(d, minus(ring[2], ring[0])),
    m = Math.hypot(...n),
    turned = dot(n, out) < 0,
    rise = cross(n.map((v) => v / m) as P, e)
  const uv = (p: P): [number, number] => {
    const q = minus(p, ring[0])
    return [dot(q, e), foot + dot(q, rise)]
  }
  if (turned) ring.reverse()
  const origin = turned ? ring[ring.length - 1] : ring[0]
  const at = (p: P): [number, number] => {
    const q = minus(p, origin)
    return [dot(q, e), foot + dot(q, rise)]
  }
  face(k, ring, paint, ring.map(turned ? at : uv))
}

type Band = [top: number, paint: Coat]
/**
 * A wall with openings, built of one or more bricks from the foot upwards. The reveals are
 * brick. Damp darkens the lowest courses.
 */
export function brickwork(k: Kit, w: number, base: number, bands: Band[], holes: Opening[] = [], x = 0) {
  const top = bands[bands.length - 1][0],
    rows = [
      ...new Set([base, base + 0.5, ...bands.map(([y]) => y), ...holes.flatMap((o) => [o.sill, o.head])]),
    ]
      .filter((y) => y >= base && y <= top)
      .sort((a, b) => a - b),
    of = (y: number) => bands.find(([t]) => y < t)![1],
    light = (y: number) => 0.74 + 0.26 * Math.min(1, (y - base) / 0.5)
  for (let i = 1; i < rows.length; i++) {
    const [low, high] = [rows[i - 1], rows[i]],
      paint = of((low + high) / 2),
      cut = holes.filter((o) => o.sill < high && o.head > low).sort((a, b) => a.x - b.x)
    let left = x - w / 2
    for (const [l, r] of [
      ...cut.map((o) => [o.x - o.w / 2, o.x + o.w / 2]),
      [x + w / 2, x + w / 2],
    ]) {
      if (l - left > 1e-4)
        face(
          k,
          [
            [left, low, 0],
            [l, low, 0],
            [l, high, 0],
            [left, high, 0],
          ],
          paint,
          [
            [left, low],
            [l, low],
            [l, high],
            [left, high],
          ],
          [light(low), light(low), light(high), light(high)]
        )
      left = r
    }
  }
  for (const o of holes) reveal(k, o, of((o.sill + o.head) / 2))
}
/** The four sides of an opening. A head that is an arch is closed by `archHead`. */
function reveal(k: Kit, { x, w, sill, head, depth }: Opening, paint: Coat, arch = false) {
  const [l, r] = [x - w / 2, x + w / 2]
  slab(k, [[l, sill, -depth], [l, sill, 0], [l, head, 0], [l, head, -depth]], paint, [1, 0, 0], sill) // prettier-ignore
  slab(k, [[r, sill, 0], [r, sill, -depth], [r, head, -depth], [r, head, 0]], paint, [-1, 0, 0], sill) // prettier-ignore
  slab(k, [[l, sill, 0], [r, sill, 0], [r, sill, -depth], [l, sill, -depth]], paint, up) // prettier-ignore
  if (!arch) slab(k, [[l, head, 0], [r, head, 0], [r, head, -depth], [l, head, -depth]], paint, [0, -1, 0]) // prettier-ignore
}

/** Flat arch of bricks on end over an opening, and the sill below it. */
export function trim(k: Kit, o: Opening, bricks: Coat, sill: string | undefined = 'portland:#d8d2c2') {
  slab(
    k,
    [
      [o.x - o.w / 2 - 0.03, o.head, 0.008],
      [o.x + o.w / 2 + 0.03, o.head, 0.008],
      [o.x + o.w / 2 + 0.14, o.head + 0.29, 0.008],
      [o.x - o.w / 2 - 0.14, o.head + 0.29, 0.008],
    ],
    // The scan is turned so that its courses stand on end.
    { ...bricks, turn: Math.PI / 2 },
    forward
  )
  if (sill) k.box(o.x, o.sill - 0.04, (0.07 - o.depth) / 2, o.w + 0.14, 0.09, 0.07 + o.depth, sill)
}

/** White sash with a drawn curtain: `closed` from 0 to 1. */
export function curtained(k: Kit, o: Opening, cols: number, rows: number, closed = 1, frame = 0.085) {
  joinery(k, o, { cols, rows, sash: rows % 2 === 0, frame })
  if (rows % 2) k.box(o.x, o.sill + (o.head - o.sill) * 0.6, 0.05 - o.depth, o.w - 0.1, 0.05, 0.06, white)
  const wide = o.w - 2 * frame + 0.02,
    h = o.head - o.sill - 2 * frame + 0.02,
    y = (o.sill + o.head) / 2
  if (closed >= 1) k.box(o.x, y, 0.028 - o.depth, wide, h, 0.006, net)
  else if (closed > 0)
    for (const s of [-1, 1])
      k.box(o.x + (s * wide * (2 - closed)) / 4, y, 0.028 - o.depth, (wide * closed) / 2, h, 0.006, net)
}

/** Cast-iron pipe with its joints. */
export function downpipe(k: Kit, x: number, low: number, high: number, tint = iron, r = 0.045) {
  k.cyl(x, (low + high) / 2, 0.09, r, r, high - low, tint, 8)
  for (let y = low + 0.4; y < high; y += 1.8) {
    k.cyl(x, y, 0.09, r * 1.35, r * 1.35, 0.09, tint, 8)
    k.box(x, y, 0.045, 0.16, 0.05, 0.09, tint)
  }
}

/** A square pier with four faces of brick, in the space of its parent. */
export function pier(k: Kit, x: number, z: number, w: number, d: number, low: number, high: number, paint: Coat) {
  const [l, r, b, f] = [x - w / 2, x + w / 2, z - d / 2, z + d / 2]
  slab(k, [[l, low, f], [r, low, f], [r, high, f], [l, high, f]], paint, forward, low) // prettier-ignore
  slab(k, [[r, low, b], [l, low, b], [l, high, b], [r, high, b]], paint, [0, 0, -1], low) // prettier-ignore
  slab(k, [[r, low, f], [r, low, b], [r, high, b], [r, high, f]], paint, [1, 0, 0], low) // prettier-ignore
  slab(k, [[l, low, b], [l, low, f], [l, high, f], [l, high, b]], paint, [-1, 0, 0], low) // prettier-ignore
}

export type Coping = 'round' | 'stone' | 'brick' | 'none'
const moss = coat('gault:#7f8064'),
  mossy = 'stone:#9a9b7e'
/**
 * Garden wall whose top follows the ground. The line is its outer face, from left to right
 * as seen from outside.
 */
export function wallAlong(
  k: Kit,
  site: Feature,
  line: Vec2[],
  high: number,
  thick: number,
  paint: Coat,
  { cap = 'brick' as Coping, bay = 6 } = {}
) {
  const level = foundationLevel(site)
  line.slice(1).forEach((b, j) => {
    const a = line[j],
      n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / bay)),
      on = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    for (let i = 0; i < n; i++) {
      const [p, q] = [on(i / n), on((i + 1) / n)],
        [y, v] = [p, q].map((c) => walkHeight(...c) - level + high)
      elevation(k, site, p, q, (w, base) => {
        const foot = base - 0.12,
          turn = Math.atan2(v - y, w),
          [l, r] = [-w / 2, w / 2]
        slab(k, [[l, foot, 0], [r, foot, 0], [r, v, 0], [l, y, 0]], paint, forward, foot) // prettier-ignore
        slab(k, [[r, foot, -thick], [l, foot, -thick], [l, y, -thick], [r, v, -thick]], paint, [0, 0, -1], foot) // prettier-ignore
        if (!i && !j) slab(k, [[l, foot, -thick], [l, foot, 0], [l, y, 0], [l, y, -thick]], paint, [-1, 0, 0], foot) // prettier-ignore
        if (i === n - 1 && j === line.length - 2)
          slab(k, [[r, foot, 0], [r, foot, -thick], [r, v, -thick], [r, v, 0]], paint, [1, 0, 0], foot) // prettier-ignore
        const mid = (y + v) / 2,
          box = (dy: number, z: number, h: number, d: number, tint: string) =>
            k.box(0, mid + dy, z, w + 0.01, h, d, tint, 0, 0, turn)
        if (cap === 'stone') box(0.05, -thick / 2, 0.12, thick + 0.14, 'portland:#c9c4b4')
        if (cap === 'brick') {
          box(-0.12, -thick / 2, 0.07, thick + 0.07, paint.tint)
          box(0.05, -thick / 2, 0.11, thick + 0.02, 'stock:#a8a89c')
        }
        if (cap === 'round') {
          // A stone course stands out below the weathered top, which is thick with moss.
          box(-0.02, -thick / 2, 0.08, thick + 0.12, 'stone:#a39f8c')
          const [f, m] = [0.05, 0.19]
          for (const [z0, z1, h0, h1, out] of [
            [0.03, -thick * 0.28, f, m, 1],
            [-thick - 0.03, -thick * 0.72, f, m, -1],
          ] as const)
            slab(k, [[l, y + h0, z0], [r, v + h0, z0], [r, v + h1, z1], [l, y + h1, z1]], moss, [0, 0.4, out]) // prettier-ignore
          slab(k, [[l, y + m, -thick * 0.28], [r, v + m, -thick * 0.28], [r, v + m, -thick * 0.72], [l, y + m, -thick * 0.72]], moss, up) // prettier-ignore
          // Closed at both ends of the run.
          for (const [x, h, out, end] of [
            [l, y, -1, !i && !j],
            [r, v, 1, i === n - 1 && j === line.length - 2],
          ] as [number, number, number, boolean][])
            if (end)
              flat(k, [[x, h + f, 0.03], [x, h + f, -thick - 0.03], [x, h + m, -thick * 0.72], [x, h + m, -thick * 0.28]], mossy, [out, 0, 0]) // prettier-ignore
        }
      })
    }
  })
}
