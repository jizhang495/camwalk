import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import { wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'

// Parts shared by the elevations of Garden Hostel: a wall with real openings,
// steel casements in stone, the pale top storey and its oversailing roof.
type P3 = [number, number, number]
/** Left, right, sill and head in metres, seen from outside. */
export type Hole = [x0: number, x1: number, y0: number, y1: number]

export const white = '#eceeec'
// Measured against the door case in the builder's photograph. The plain stone scan is too brown.
export const stone = 'portland:#e7d4b3'
const pane = 'glass:#46525b'

/** Wall space with its origin at the first point: +X runs to the second and +Z faces outdoors. */
export function face(k: Kit, level: number, a: Vec2, b: Vec2, paint: (w: number, base: number) => void) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const base = k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(w, base))
}

export function quad(k: Kit, a: P3, b: P3, c: P3, d: P3, finish: string, uv?: Vec2[]) {
  k.tri(a, b, c, finish, uv && [uv[0], uv[1], uv[2]])
  k.tri(a, c, d, finish, uv && [uv[0], uv[2], uv[3]])
}
export const rect = (k: Kit, x0: number, x1: number, y0: number, y1: number, z: number, finish: string) =>
  quad(k, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], finish)

/** One brick face around its openings. The courses run through every piece. */
export function pierced(k: Kit, [x0, x1, y0, y1]: Hole, holes: Hole[], finish: string, z = 0) {
  const levels = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])]
    .filter((y) => y >= y0 && y <= y1)
    .sort((a, b) => a - b)
  for (let i = 1; i < levels.length; i++) {
    const mid = (levels[i - 1] + levels[i]) / 2
    let x = x0
    const row = holes.filter((h) => h[2] < mid && h[3] > mid).sort((a, b) => a[0] - b[0])
    for (const [l, r] of [...row, [x1, x1]]) {
      if (l - x > 1e-4) rect(k, x, l, levels[i - 1], levels[i], z, finish)
      x = r
    }
  }
}

/** Sides, soffit and floor of an opening that runs back from the wall face. */
export function reveal(k: Kit, [x0, x1, y0, y1]: Hole, depth: number, finish: string, soffit = finish) {
  for (const x of [x0, x1])
    quad(k, [x, y0, 0], [x, y0, -depth], [x, y1, -depth], [x, y1, 0], finish, [
      [0, y0],
      [depth, y0],
      [depth, y1],
      [0, y1],
    ])
  quad(k, [x0, y1, 0], [x1, y1, 0], [x1, y1, -depth], [x0, y1, -depth], soffit)
}

/** White metal casement in a stone frame: a top light, two leaves and a hopper. */
export function casement(k: Kit, [x0, x1, y0, y1]: Hole, frame = stone) {
  const x = (x0 + x1) / 2,
    y = (y0 + y1) / 2,
    w = x1 - x0,
    h = y1 - y0,
    t = 0.095
  for (const s of [-1, 1]) {
    k.box(x + (s * (w - t)) / 2, y, -0.055, t, h, 0.17, frame)
    k.box(x, y + (s * (h - t)) / 2, s < 0 ? -0.045 : -0.055, w - 2 * t, t, s < 0 ? 0.19 : 0.17, frame)
  }
  const W = w - 2 * t,
    H = h - 2 * t,
    z = -0.085
  k.box(x, y, z - 0.03, W, H, 0.02, pane)
  // Curtains show behind some of the leaves.
  const fold = Math.round((x0 * 7 + y0 * 3 + w) * 10) % 3
  if (fold)
    k.box(x + (fold === 1 ? -1 : 1) * W * 0.37, y - 0.03, z - 0.019, W * 0.2, H - 0.1, 0.004, 'glass:#b9c2c1')
  for (const s of [-1, 1]) {
    k.box(x + s * (W / 2 - 0.022), y, z, 0.044, H, 0.045, white)
    k.box(x, y + s * (H / 2 - 0.022), z, W, 0.044, 0.045, white)
  }
  const low = y - H * 0.33,
    high = y + H * 0.24
  k.box(x, low, z + 0.004, W, 0.05, 0.05, white)
  k.box(x, high, z + 0.004, W, 0.05, 0.05, white)
  k.box(x, (low + high) / 2, z + 0.002, 0.052, high - low, 0.05, white)
}

/** Bricks on end above an opening or along a wall. */
export const soldiers = (k: Kit, x: number, y: number, w: number, brick: string, h = 0.225, out = 0.012) =>
  k.box(x, y, out - 0.05, h, w, 0.1, brick, 0, 0, Math.PI / 2)

/** Flat glazing between two edges: white frame, even lights and an optional transom. */
export function lights(
  k: Kit,
  [x0, x1, y0, y1]: Hole,
  count: number,
  {
    transom = 0,
    bar = 0.075,
    frame = white,
    z = 0,
  }: { transom?: number; bar?: number; frame?: string; z?: number } = {}
) {
  const x = (x0 + x1) / 2,
    y = (y0 + y1) / 2,
    w = x1 - x0,
    h = y1 - y0
  k.box(x, y, z + 0.005, w - 0.03, h - 0.03, 0.03, pane)
  for (let i = 0; i <= count; i++)
    k.box(x0 + bar / 2 + (i / count) * (w - bar), y, z + 0.03, bar, h, 0.07, frame)
  for (const v of [y0 + bar / 2, y1 - bar / 2, ...(transom ? [y1 - transom] : [])])
    k.box(x, v, z + 0.032, w, bar, 0.066, frame)
}

/** Square glass blocks in a pale grid on the current wall. */
export function glassBlocks(k: Kit, [x0, x1, y0, y1]: Hole, z: number, grid = '#cfd4d1', tint = 0) {
  const n = Math.max(1, Math.round((x1 - x0) / 0.21)),
    m = Math.round((y1 - y0) / 0.21)
  const w = (x1 - x0) / n,
    h = (y1 - y0) / m
  rect(k, x0, x1, y0, y1, z, grid)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++)
      rect(
        k,
        x0 + (i + 0.1) * w,
        x0 + (i + 0.9) * w,
        y0 + (j + 0.1) * h,
        y0 + (j + 0.9) * h,
        z + 0.006,
        blocks[tint + ((i * 5 + j * 3 + ((i * j) % 7)) % 4)]
      )
}
const blocks = [
  ...['glass:#8fa19f', 'glass:#98a9a5', 'glass:#889a99', 'glass:#a0afab'],
  ...['glass:#515b5d', 'glass:#5b6668', 'glass:#495355', 'glass:#667173'],
]

/** Glass-block stair drum between two compass angles, measured from +Z towards +X. */
export function drum(k: Kit, [cx, cz]: Vec2, r: number, from: number, to: number, y0: number, y1: number) {
  const n = Math.round((Math.abs(to - from) * r) / 0.21)
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => {
      const t = from + ((to - from) * j) / n
      return [cx + r * Math.sin(t), cz + r * Math.cos(t)] as Vec2
    })
    k.at(a[0], 0, a[1], yawOf(a, b), () => glassBlocks(k, [0, Math.hypot(b[0] - a[0], b[1] - a[1]), y0, y1], 0))
  }
}

/** Upright boards with a dark joint. Tints change from board to board. */
export function boards(k: Kit, [x0, x1, y0, y1]: Hole, z: number, seed = 0) {
  const n = Math.max(1, Math.round((x1 - x0) / 0.14)),
    w = (x1 - x0) / n
  rect(k, x0, x1, y0, y1, z, '#6b4a2e')
  for (let i = 0; i < n; i++)
    rect(k, x0 + i * w + 0.007, x0 + (i + 1) * w - 0.007, y0, y1, z + 0.008, timber(i + seed))
}
export const timber = (i: number) =>
  ['matte:#b98d5c', 'matte:#ad8150', 'matte:#c0966a', 'matte:#b28656', 'matte:#a87b4c'][
    ((i * 7) ^ (i >> 2)) % 5
  ]

type Section = { soffit: number; edge: number; top: number; under: string; rim: string; cover: string }
/**
 * Flat roof that sails out over its walls to a thin edge. Each corner carries the
 * overhang of the wall that starts there. Zero ends the roof against a taller wall.
 */
export function oversail(
  k: Kit,
  ring: [x: number, z: number, out: number][],
  { soffit, edge, top, under, rim, cover }: Section,
  opening?: { at: Vec2; radius: Vec2 }
) {
  const n = ring.length
  const normal = (i: number): Vec2 => {
    const [x, z] = ring[i],
      [u, v] = ring[(i + 1) % n]
    const d = Math.hypot(u - x, v - z)
    return [(z - v) / d, (u - x) / d]
  }
  // Two corners where the overhang changes along a straight wall.
  const outline = (share: number) =>
    ring.flatMap(([x, z, out], i): Vec2[] => {
      const j = (i + n - 1) % n,
        [a, b] = normal(j),
        [c, d] = normal(i),
        p = ring[j][2] * share,
        q = out * share
      const det = a * d - b * c
      if (Math.abs(det) < 0.05)
        return [
          [x + a * p, z + b * p],
          [x + c * q, z + d * q],
        ]
      return [[x + (p * d - q * b) / det, z + (q * a - p * c) / det]]
    })
  const rings: [Vec2[], number][] = [
    [outline(0), soffit],
    [outline(0.5), soffit],
    [outline(0.97), edge - 0.02],
    [outline(1), edge + 0.03],
    [outline(0.985), top],
  ]
  const finishes = [under, under, rim, rim]
  const at = ([x, z]: Vec2, y: number): P3 => [x, y, z]
  const m = rings[0][0].length
  const oval = opening
    ? Array.from({ length: 20 }, (_, i): Vec2 => {
        const t = (-i * Math.PI) / 10
        return [
          opening.at[0] + opening.radius[0] * Math.cos(t),
          opening.at[1] + opening.radius[1] * Math.sin(t),
        ]
      })
    : []
  /** A level sheet, cut by the oval when that lies inside it. */
  const level = (points: Vec2[], y: number, finish: string, cut: boolean) => {
    const all = [...points, ...(cut ? oval : [])]
    const flat = (list: Vec2[]) => list.map(([x, z]) => new Vector2(x, z))
    for (const face of ShapeUtils.triangulateShape(flat(points), cut ? [flat(oval)] : [])) {
      const [a, b, c] = face.map((i) => at(all[i], y))
      k.tri(a, b, c, finish)
    }
  }
  const holds = (points: Vec2[]) =>
    !!opening &&
    [0, 1].every((axis) => {
      const line = points.map((p) => p[axis])
      return Math.min(...line) < opening.at[axis] && Math.max(...line) > opening.at[axis]
    })
  finishes.forEach((finish, r) => {
    const [p, y] = rings[r],
      [q, v] = rings[r + 1]
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m
      if (Math.hypot(q[i][0] - q[j][0], q[i][1] - q[j][1]) < 1e-3) continue
      if (
        Math.hypot(p[i][0] - q[i][0], p[i][1] - q[i][1]) + Math.hypot(p[j][0] - q[j][0], p[j][1] - q[j][1]) <
        1e-4
      )
        continue
      const strip = [p[i], p[j], q[j], q[i]]
      if (!r && holds(strip)) level(strip, soffit, finish, true)
      else quad(k, at(p[i], y), at(p[j], y), at(q[j], v), at(q[i], v), finish)
    }
  })
  // Close the cut ends.
  let at0 = 0
  ring.forEach(([, , out], i) => {
    const before = ring[(i + n - 1) % n][2]
    const count =
      Math.abs(normal((i + n - 1) % n)[0] * normal(i)[1] - normal((i + n - 1) % n)[1] * normal(i)[0]) < 0.05
        ? 2
        : 1
    if (!out !== !before)
      for (let r = 2; r < rings.length; r++)
        k.tri(
          at(rings[0][0][at0], soffit),
          at(rings[r - 1][0][at0], rings[r - 1][1]),
          at(rings[r][0][at0], rings[r][1]),
          rim
        )
    at0 += count
  })
  level(rings[4][0], top, cover, !!opening)
  oval.forEach((p, i) => {
    const q = oval[(i + 1) % oval.length]
    quad(k, at(p, soffit), at(q, soffit), at(q, top), at(p, top), under)
  })
}
