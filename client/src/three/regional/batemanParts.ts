import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from './magdaleneRiver'

// Brickwork, black timber and roofs of Bishop Bateman Court. Painters of openings work in the frame
// of a wall: X from its left end as seen from outside, Y above the foundation, +Z facing outdoors.
export const buff = 'stock:#ffe8c2',
  soldier = 'stock:#f4d6a4',
  black = 'matte:#24262a',
  board = 'matte:#1d1f23',
  slate = 'slate:#8d8b89',
  rafter = 'matte:#4c3427',
  red = 'matte:#8f3226',
  strut = 'matte:#4d211d',
  sillStone = 'stone:#b9b0a0',
  pane = 'glass:#3a4656',
  curtain = 'glass:#77777a'
export const sides = [-1, 1]

/** A plane over a plan: height at the origin and its rise along both axes. */
export type Plane = [level: number, u: number, v: number]
export const heightOf = ([h, a, b]: Plane, [u, v]: Vec2) => h + a * u + b * v
function cut(ring: Vec2[], keep: Plane): Vec2[] {
  const out: Vec2[] = []
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length],
      [s, t] = [heightOf(keep, p), heightOf(keep, q)]
    if (s >= 0) out.push(p)
    if (s * t < 0) {
      const m = s / (s - t)
      out.push([p[0] + (q[0] - p[0]) * m, p[1] + (q[1] - p[1]) * m])
    }
  })
  return out
}
/** A roof whose surface is the lowest of several planes, without gaps at hips, ridges and breaks. */
export function envelope(
  k: Kit,
  ring: Vec2[],
  planes: Plane[],
  place: (p: Vec2) => Vec2,
  tint: string,
  drop = 0
) {
  planes.forEach((own, i) => {
    let part = ring
    planes.forEach((other, j) => {
      if (i !== j) part = cut(part, [other[0] - own[0], other[1] - own[1], other[2] - own[2]])
    })
    if (part.length < 3) return
    pitch(
      k,
      part.map((p): Point => {
        const [x, z] = place(p)
        return [x, heightOf(own, p) - drop, z]
      }),
      tint
    )
  })
}

/** An opening of any outline, cut by the caller with `plate` and lined here in brick. */
export type Gap = { ring: Vec2[]; deep: number; fill: (k: Kit) => void }
const sill = (k: Kit, x: number, y: number, w: number) =>
  k.box(x, y - 0.02, 0.02, w + 0.08, 0.07, 0.2, sillStone)

/** Tall window with a black frame. Wide ones stand deep in the brick, with a low panel and one casement. */
export function slot(x: number, y: number, w: number, h: number, deep: number, light = false): Gap {
  return {
    ring: rect(x - w / 2, y, x + w / 2, y + h),
    deep,
    fill(k) {
      const z = -deep + 0.03,
        t = 0.055
      k.box(x, y + h / 2, z - 0.02, w, h, 0.03, light ? curtain : pane)
      for (const s of sides) {
        k.box(x + s * (w / 2 - t / 2), y + h / 2, z + 0.02, t, h, 0.07, black)
        k.box(x, y + h / 2 + s * (h / 2 - t / 2), z + 0.02, w - 2 * t, t, 0.07, black)
      }
      if (w > 0.7) {
        k.box(x - w * 0.18, y + h / 2, z + 0.02, t, h - 2 * t, 0.07, black)
        k.box(x, y + 0.2, z + 0.02, w - 2 * t, 0.32, 0.06, board)
      }
      k.box(x, y - 0.02, 0.02 - deep / 2, w + 0.06, 0.07, deep + 0.12, sillStone)
    },
  }
}
export const disc = (x: number, y: number, r: number, n = 20): Vec2[] =>
  Array.from({ length: n }, (_, i): Vec2 => {
    const a = (2 * Math.PI * (i + 0.5)) / n
    return [x + r * Math.cos(a), y + r * Math.sin(a)]
  })
/** Round window in a black ring with one bar across. */
export function eye(x: number, y: number, r: number, deep = 0.16): Gap {
  return {
    ring: disc(x, y, r),
    deep,
    fill(k) {
      plate(k, disc(x, y, r), [disc(x, y, r - 0.055)], black, -deep + 0.03)
      plate(k, disc(x, y, r), [], pane, -deep)
      if (r > 0.4) k.box(x, y + r * 0.2, -deep + 0.03, r * 1.9, 0.045, 0.04, black)
    },
  }
}
/** Office window of two broad lights over a stone sill. */
export function office(x: number, w: number, y = 0.7, h = 1.32): Gap {
  return {
    ring: rect(x - w / 2, y, x + w / 2, y + h),
    deep: 0.14,
    fill(k) {
      k.box(x, y + h / 2, -0.14, w, h, 0.03, pane)
      for (const s of sides) {
        k.box(x + s * (w / 2 - 0.045), y + h / 2, -0.1, 0.09, h, 0.08, black)
        k.box(x, y + h / 2 + s * (h / 2 - 0.045), -0.1, w - 0.18, 0.09, 0.08, black)
      }
      k.box(x, y + h / 2, -0.095, 0.1, h - 0.18, 0.08, black)
      for (const s of sides)
        for (const t of sides)
          k.box(x + s * (w / 4) + t * (w / 4 - 0.08), y + h / 2, -0.105, 0.035, h - 0.2, 0.05, board)
      sill(k, x, y, w)
    },
  }
}
/** Dark doorway deep in the brick with a black door, half glazed. */
export function doorway(x: number, w: number, h = 2.35, deep = 0.95, base = 0): Gap {
  return {
    ring: rect(x - w / 2, base, x + w / 2, h),
    deep,
    fill(k) {
      const y = (base + h) / 2
      k.box(x, y, -deep, w, h - base, 0.04, board)
      for (const s of sides) k.box(x + s * (w / 2 - 0.05), y, -deep + 0.05, 0.1, h - base, 0.08, black)
      k.box(x - w * 0.22, h * 0.52, -deep + 0.045, w * 0.34, h * 0.72, 0.03, pane)
      k.box(x + w * 0.02, y, -deep + 0.05, 0.08, h - base, 0.07, black)
      k.box(x + w * 0.25, h * 0.68, -deep + 0.045, w * 0.3, h * 0.34, 0.03, pane)
      k.cyl(x + w * 0.08, 1.05, -deep + 0.11, 0.016, 0.016, 0.42, 'metal:#a5a9ab', 6)
    },
  }
}

/** Line an opening from the face back to a depth, with its bricks at their true size. */
export function reveal(k: Kit, ring: Vec2[], deep: number, tint: string) {
  ring.forEach(([x, y], i) => {
    const [u, v] = ring[(i + 1) % ring.length],
      upright = Math.abs(v - y) > Math.abs(u - x)
    const at = (a: number, b: number, d: number): Vec2 => (upright ? [d, b] : [a, d])
    k.tri([x, y, 0], [u, v, 0], [u, v, -deep], tint, [at(x, y, 0), at(u, v, 0), at(u, v, deep)])
    k.tri([x, y, 0], [u, v, -deep], [x, y, -deep], tint, [at(x, y, 0), at(u, v, deep), at(x, y, deep)])
  })
}
/** A brick wall of any outline with its openings lined and filled. */
export function brickwork(k: Kit, outline: Vec2[], gaps: Gap[], tint = buff) {
  plate(
    k,
    outline,
    gaps.map((g) => g.ring),
    tint
  )
  for (const g of gaps) {
    reveal(k, g.ring, g.deep, tint)
    g.fill(k)
  }
}
/** A course of bricks on end above an opening. */
export function onEnd(k: Kit, l: number, r: number, y: number, high = 0.22) {
  const [a, b, c, d]: Point[] = [
    [l, y, 0.006],
    [r, y, 0.006],
    [r, y + high, 0.006],
    [l, y + high, 0.006],
  ]
  k.tri(a, b, c, soldier, [
    [0, 0],
    [0, r - l],
    [high, r - l],
  ])
  k.tri(a, c, d, soldier, [
    [0, 0],
    [high, r - l],
    [high, 0],
  ])
}

/** Two braces that rise from the feet of a panel to its middle post. */
export function braces(k: Kit, x: number, low: number, high: number, w: number, z: number) {
  k.box(x, (low + high) / 2, z, 0.07, high - low, 0.05, black)
  const run = Math.hypot(w / 2, high - low),
    lean = Math.atan2(high - low, w / 2)
  for (const s of sides)
    k.box(x + (s * w) / 4, (low + high) / 2, z, run - 0.05, 0.075, 0.045, black, 0, 0, -s * lean)
}
/** Level weatherboards on a panel. */
export function boards(k: Kit, x: number, low: number, high: number, w: number, z: number) {
  const n = Math.max(1, Math.round((high - low) / 0.14)),
    each = (high - low) / n
  for (let i = 0; i < n; i++) k.box(x, low + (i + 0.5) * each, z, w, each - 0.022, 0.03, board, 0.08)
}

/** Black timber oriel through the first and second floors, 1.7 m wide. */
export function oriel(k: Kit, x: number, pipe = true) {
  const w = 1.7,
    out = 0.65,
    low = 2.95,
    top = 8.02
  k.box(x, (low + top) / 2, out / 2 - 0.02, w - 0.06, top - low, out - 0.04, board)
  const levels: [number, number][] = [
    [3.2, 4.68],
    [5.95, 7.4],
  ]
  const z = out - 0.02
  for (const s of sides) k.box(x + s * (w / 2 - 0.05), (low + top) / 2, z, 0.1, top - low, 0.1, black)
  k.box(x, (low + top) / 2, z, 0.12, top - low, 0.1, black)
  for (const y of [low + 0.09, 3.16, 4.74, 5.88, 7.46, top - 0.06]) k.box(x, y, z + 0.005, w, 0.11, 0.11, black)
  for (const [i, [a, b]] of levels.entries())
    for (const s of sides) {
      k.box(x + s * 0.405, (a + b) / 2, z - 0.005, 0.66, b - a, 0.03, i ? 'glass:#8fa3b5' : pane)
      // The side lights have a pale inner frame in two halves.
      const y = (a + b) / 2,
        side = x + s * (w / 2 - 0.02)
      k.box(side, y, 0.3, 0.03, b - a, 0.34, 'glass:#6b6f66')
      for (const t of [a, y, b]) k.box(side + s * 0.012, t, 0.3, 0.03, 0.035, 0.36, '#b9b6ab')
      for (const t of sides) k.box(side + s * 0.012, y, 0.3 + t * 0.17, 0.03, b - a, 0.03, '#b9b6ab')
    }
  for (const s of sides) {
    boards(k, x + s * 0.405, 4.8, 5.83, 0.68, z - 0.005)
    const run = Math.hypot(0.66, 1.03)
    k.box(x + s * 0.4, 5.315, z + 0.025, run, 0.075, 0.05, black, 0, 0, -s * Math.atan2(1.03, 0.66))
    // Sides boarded between the lights.
    k.box(x + s * (w / 2 - 0.005), 5.315, 0.32, 0.03, 1.1, 0.6, board)
  }
  // Bracket that dies into the wall below.
  const [l, r, f] = [x - w / 2 + 0.06, x + w / 2 - 0.06, out - 0.06]
  const foot = 2.28
  const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => {
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
  quad([l, foot, 0.1], [r, foot, 0.1], [r, low, f], [l, low, f], black)
  k.tri([l, low, 0], [l, foot, 0], [l, low, f], board)
  k.tri([l, foot, 0], [l, foot, 0.1], [l, low, f], board)
  k.tri([r, low, 0], [r, low, f], [r, foot, 0], board)
  k.tri([r, foot, 0], [r, low, f], [r, foot, 0.1], board)
  quad([l, foot, 0], [r, foot, 0], [r, foot, 0.1], [l, foot, 0.1], board)
  // Its own small slate roof stands forward of the main eaves, hipped at both ends.
  const e = w / 2 + 0.16,
    [front, y0, y1, back] = [1.12, 8.12, 8.72, -0.35]
  pitch(
    k,
    [
      [x - e, y0, front],
      [x + e, y0, front],
      [x + e - 0.3, y1, back],
      [x - e + 0.3, y1, back],
    ],
    slate
  )
  for (const s of sides)
    pitch(
      k,
      [
        [x + s * e, y0, front],
        [x + s * e, y0 - 0.05, -0.1],
        [x + s * (e - 0.3), y1, back],
      ],
      slate
    )
  quad(
    [x - e, y0 - 0.02, front],
    [x + e, y0 - 0.02, front],
    [x + e, y0 - 0.02, 0],
    [x - e, y0 - 0.02, 0],
    rafter
  )
  k.box(x, y0 - 0.03, front, 2 * e + 0.02, 0.1, 0.05, black)
  for (let i = 0; i < 5; i++) k.box(x + (i / 2 - 1) * 0.86, y0 - 0.1, 0.9, 0.09, 0.14, 0.42, rafter)
  if (!pipe) return
  // The rainwater pipe runs down the middle of the front and back to the wall.
  k.cyl(x, 5.5, out + 0.1, 0.045, 0.045, 5.1, black, 7)
  k.rod(x, 2.98, out + 0.1, x, 2.2, 0.1, 0.045, black, 7)
  k.cyl(x, 1.05, 0.1, 0.045, 0.045, 2.35, black, 7)
  for (const y of [0.5, 1.9]) k.cyl(x, y, 0.1, 0.062, 0.062, 0.07, black, 7)
}
