import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { forbesOrigin, forbesTurn } from './ashbyPlan'
import { pantileUV, type P3 } from './placeParts'

// Finishes and small parts of the Forbes Mellon Library. The stone and iron are
// shared with the gate and its two pavilions, whose brick is Scott's, greyer than
// the buff brick of the library. The tints were set in the walk beside the views of
// 2013, 2016 and 2018.
// On the octagon the headers appear every fifth row, unlike Scott's court.
export const brick = 'libraryBrick:#d4daef:#a5a0a0:0.81',
  shade = 'libraryBrick:#b8bdd1:#8d8888:0.81',
  scott = 'courtBrick:#f2f7ff:#b4aca5:0.76',
  scottShade = 'courtBrick:#bbc7d9:#998f94:0.76',
  dressing = 'portland:#ebe6da',
  worn = 'portland:#bdb9af',
  cast = '#efece2',
  panel = '#dad6c9',
  weathered = 'portland:#d9d6cd',
  render = '#e4dccb',
  frame = '#8d7a6f',
  dark = 'glass:#39424a',
  lead = 'metal:#9aa3a6',
  flat = '#6f7371',
  iron = 'enamel:#1c1f20'
export const both = [-1, 1]

/** Draw in metres east and south of the middle of the west front. */
export const inForbes = (k: Kit, paint: () => void) =>
  k.at(forbesOrigin[0], 0, forbesOrigin[1], forbesTurn, paint)

/** A face from left to right as seen from outdoors. Local +Z points outdoors. */
export function side(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
    paint(Math.hypot(b[0] - a[0], b[1] - a[1]))
  )
}

/** A box between two heights with its face at z. */
export function slab(
  k: Kit,
  x: number,
  w: number,
  low: number,
  high: number,
  z: number,
  depth: number,
  finish: string
) {
  k.box(x, (low + high) / 2, z - depth / 2, w, high - low, depth, finish)
}

/** Short boxes along an arc about (x, y), from one angle to another. Zero points up. */
export function bow(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  [from, to]: Vec2,
  n: number,
  thick: number,
  depth: number,
  finish: string
) {
  const step = (to - from) / n
  for (let i = 0; i < n; i++) {
    const t = from + (i + 0.5) * step
    k.box(
      x + r * Math.sin(t),
      y + r * Math.cos(t),
      z,
      2 * (r + thick / 2) * Math.tan(Math.abs(step) / 2) + 0.004,
      thick,
      depth,
      finish,
      0,
      0,
      -t
    )
  }
}

/** The wall between a round arch springing at y and a level top. Faces +Z. */
export function overArch(k: Kit, half: number, y: number, r: number, top: number, z: number, finish: string) {
  const n = 18,
    ring = Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const t = (Math.PI * i) / n
      return [-r * Math.cos(t), y + r * Math.sin(t)]
    })
  const at = ([x, h]: Vec2): P3 => [x, h, z]
  const quad = (a: Vec2, b: Vec2, c: Vec2, d: Vec2) => {
    k.tri(at(a), at(b), at(c), finish, [a, b, c])
    k.tri(at(a), at(c), at(d), finish, [a, c, d])
  }
  for (let i = 0; i < n; i++) quad(ring[i], ring[i + 1], [ring[i + 1][0], top], [ring[i][0], top])
  if (half <= r) return
  quad([-half, y], [-r, y], [-r, top], [-half, top])
  quad([r, y], [half, y], [half, top], [r, top])
}

/** Half disc of glass or panelling, facing +Z. */
export function lunette(k: Kit, y: number, r: number, z: number, finish: string, from = 0) {
  const n = 16,
    end = Math.PI - from
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => from + ((end - from) * j) / n)
    const p = (t: number): P3 => [r * Math.cos(t), y + r * Math.sin(t), z]
    k.tri([0, y + r * Math.sin(from), z], p(a), p(b), finish)
  }
}

/** A flat outline in any plane, turned to face the given direction. UVs in metres. */
export function sheetTo(k: Kit, ring: P3[], finish: string, toward: P3) {
  const n = [0, 0, 0]
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    for (let j = 0; j < 3; j++) n[j] += p[(j + 1) % 3] * q[(j + 2) % 3] - p[(j + 2) % 3] * q[(j + 1) % 3]
  })
  const points = n[0] * toward[0] + n[1] * toward[1] + n[2] * toward[2] < 0 ? ring.slice().reverse() : ring
  const upright = Math.abs(n[1]) < 0.3 * Math.hypot(n[0], n[2]),
    along = Math.hypot(n[0], n[2]) || 1
  const uv = ([x, y, z]: P3): Vec2 => (upright ? [(x * n[2] - z * n[0]) / along, y] : [x, -z])
  for (let i = 2; i < points.length; i++) {
    const [a, b, c] = [points[0], points[i - 1], points[i]]
    k.tri(a, b, c, finish, [uv(a), uv(b), uv(c)])
  }
}

// One roll and its pan: share of the width, height and light.
const roll = [
  [0, 0, 0.62],
  [0.36, 0, 0.9],
  [0.5, 0.05, 1.05],
  [0.68, 0.078, 1.12],
  [0.86, 0.05, 0.9],
] as const
const tiles = ['#b5917f', '#a98575', '#bd9987', '#a27e6f'].map((tint) => 'pantile:' + tint)
const tile = 0.327

/**
 * Pantiles on one slope with real rolls. `spot` gives a point at u along the eaves,
 * d metres in from them on plan and a lift. The slope runs from lo(u) to hi(u).
 */
export function pantiles(
  k: Kit,
  spot: (u: number, d: number, lift: number) => P3,
  [from, to]: Vec2,
  lo: (u: number) => number,
  hi: (u: number) => number
) {
  const count = Math.max(1, Math.round((to - from) / tile)),
    pitch = (to - from) / count
  for (let i = 0; i < count; i++)
    roll.forEach(([share, lift, light], j) => {
      const [next, high, shine] = roll[j + 1] ?? [1, 0, 0.62]
      const a = from + (i + share) * pitch,
        b = from + (i + next) * pitch
      const [la, lb] = [lo(a), lo(b)],
        [ha, hb] = [Math.max(la, hi(a)), Math.max(lb, hi(b))]
      const rows = Math.max(1, Math.ceil(Math.max(ha - la, hb - lb) / 0.9))
      for (let r = 0; r < rows; r++) {
        const at = (u: number, l: number, h: number, s: number, up: number, part: number, tone: number) => {
          const d = l + ((h - l) * s) / rows
          return {
            p: spot(u, d, up),
            uv: pantileUV(i + part, d * 1.22),
            tone: tone * (0.94 + (((i * 7 + s * 3) % 5) - 2) * 0.02),
          }
        }
        const p = at(a, la, ha, r, lift, share, light),
          q = at(b, lb, hb, r, high, next, shine),
          s = at(b, lb, hb, r + 1, high, next, shine),
          t = at(a, la, ha, r + 1, lift, share, light)
        const finish = tiles[(i * 5 + r * 3 + (i >> 2)) % tiles.length]
        for (const face of [
          [p, q, s],
          [p, s, t],
        ]) {
          const [A, B, C] = face.map((v) => v.p)
          const area = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2])
          if (Math.abs(area) < 1e-5) continue
          const [x, y, z] = area > 0 ? face : [face[0], face[2], face[1]]
          k.tri(x.p, y.p, z.p, finish, [x.uv, y.uv, z.uv], [x.tone, y.tone, z.tone])
        }
      }
    })
}

/** Glass pyramid on n sides over its ribs. */
export function glassCap(k: Kit, r: number, y: number, top: number, n: number, turn: number, bars = 1) {
  const at = (i: number): P3 => {
    const t = turn + (i * 2 * Math.PI) / n
    return [r * Math.sin(t), y, r * Math.cos(t)]
  }
  const paint = 'enamel:#8b9a9c'
  for (let i = 0; i < n; i++) {
    const a = at(i),
      b = at(i + 1)
    k.tri(a, b, [0, top, 0], 'glass:#7f97a3')
    k.rod(...a, 0, top + 0.01, 0, 0.035, paint, 5)
    k.rod(...a, ...b, 0.045, paint, 5)
    for (let j = 1; j < bars; j++) {
      const m: P3 = [a[0] + ((b[0] - a[0]) * j) / bars, y, a[2] + ((b[2] - a[2]) * j) / bars]
      k.rod(...m, m[0] * 0.12, y + (top - y) * 0.88, m[2] * 0.12, 0.02, paint, 4)
    }
  }
}
