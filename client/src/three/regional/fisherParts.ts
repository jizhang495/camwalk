import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { masonry, opening, panel, type Opening } from '../blocks/botolphMasonry'
import { sheet, type P3 } from './placeParts'

// Parts of the Fisher Building. Plan points are U and V of fisherPlan.ts, drawn
// in its frame, so X is -U and Z is -V. Heights are metres above sea level.
export const stone = 'portland:#dfe7f0',
  dressing = 'portland:#d6dce2',
  hardwood = 'matte:#50342a',
  fascia = 'matte:#624134',
  boards = 'matte:#6a4a3a',
  slates = 'slate:#a09f9d',
  lead = 'metal:#5b5e60',
  gutter = 'metal:#3b3f42',
  glass = 'glass:#35424a',
  cream = '#bdb8ad'

export const point = ([u, v]: Vec2, y: number): P3 => [-u, y, -v]

/** Planar convex face turned towards `out`, with its first edge level for slates. */
export function face(k: Kit, ring: P3[], out: P3, finish: string) {
  const n: P3 = [0, 0, 0]
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    n[0] += (a[1] - b[1]) * (a[2] + b[2])
    n[1] += (a[2] - b[2]) * (a[0] + b[0])
    n[2] += (a[0] - b[0]) * (a[1] + b[1])
  })
  const [a, b, ...rest] = ring
  const front = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] >= 0
  sheet(k, front ? ring : [b, a, ...rest.reverse()], finish)
}
export const flat = (k: Kit, ring: Vec2[], y: number, finish: string, up = 1) => {
  // Fan from the first corner, so any corner that turns inwards must see it.
  face(
    k,
    ring.map((p) => point(p, y)),
    [0, up, 0],
    finish
  )
}

/** Direction out of the building for a wall from a to b, in U and V. */
export const outward = (a: Vec2, b: Vec2): Vec2 => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]
}
/** A line of walls moved outwards, with mitred corners. */
export function offset(line: Vec2[], out: number, closed = false): Vec2[] {
  const n = line.length
  return line.map((p, i) => {
    const before = i || closed ? outward(line[(i + n - 1) % n], p) : undefined,
      after = i < n - 1 || closed ? outward(p, line[(i + 1) % n]) : undefined
    const [a, b] = [before ?? after!, after ?? before!]
    const q = out / (1 + a[0] * b[0] + a[1] * b[1])
    return [p[0] + (a[0] + b[0]) * q, p[1] + (a[1] + b[1]) * q]
  })
}

/**
 * A moulding along the walls. The section runs from its inner top edge round the outside to the
 * bottom: metres out of the wall, then above the line.
 */
export function sweep(k: Kit, line: Vec2[], y: number, section: Vec2[], finish: string, closed = false) {
  const rails = section.map(([out]) => offset(line, out, closed))
  const last = closed ? line.length : line.length - 1
  for (let j = 1; j < section.length; j++) {
    const [[o, h], [p, g]] = [section[j - 1], section[j]]
    for (let i = 0; i < last; i++) {
      const n = (i + 1) % line.length,
        [nu, nv] = outward(line[i], line[n])
      face(
        k,
        [
          point(rails[j - 1][i], y + h),
          point(rails[j - 1][n], y + h),
          point(rails[j][n], y + g),
          point(rails[j][i], y + g),
        ],
        [-nu * (h - g), p - o, -nv * (h - g)],
        finish
      )
    }
  }
}

/** Wall space from a to b: X along the wall from its left end, +Z outdoors. */
export function along(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  const [p, q]: Vec2[] = [
    [-a[0], -a[1]],
    [-b[0], -b[1]],
  ]
  k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () => paint(Math.hypot(q[0] - p[0], q[1] - p[1])))
}

type Plane = (p: Vec2) => number
/** Part of a convex outline where the plane is not above zero. */
export function clip(ring: Vec2[], f: Plane): Vec2[] {
  return ring.flatMap((p, i) => {
    const q = ring[(i + 1) % ring.length],
      [a, b] = [f(p), f(q)]
    const cut: Vec2[] =
      a * b < -1e-12 ? [[p[0] + ((q[0] - p[0]) * a) / (a - b), p[1] + ((q[1] - p[1]) * a) / (a - b)]] : []
    return a <= 1e-6 ? [p, ...cut] : cut
  })
}
/** Slates over a convex outline, with one pitch for each edge. Zero leaves that edge as an open gable. */
export function hips(k: Kit, ring: Vec2[], y: number, pitch: number[], finish = slates) {
  const planes = ring.map((a, i): Plane | undefined => {
    if (!pitch[i]) return
    const [u, v] = outward(a, ring[(i + 1) % ring.length])
    return (p) => y - pitch[i] * ((p[0] - a[0]) * u + (p[1] - a[1]) * v)
  })
  const drawn = new Set<string>()
  planes.forEach((h, i) => {
    if (!h) return
    let part = [...ring.slice(i), ...ring.slice(0, i)]
    for (const g of planes) if (g && g !== h) part = clip(part, (p) => h(p) - g(p))
    if (part.length < 3) return
    face(
      k,
      part.map((p) => point(p, h(p))),
      [0, 1, 0],
      finish
    )
    // Lead rolls on the hips and ridges.
    for (let j = 1; j < part.length; j++) {
      const ends = [part[j], part[(j + 1) % part.length]].map((p) => point(p, h(p) + 0.01))
      const key = ends
        .map((p) => p.map((n) => n.toFixed(1)).join())
        .sort()
        .join(' ')
      if (drawn.has(key) || ends.every((p) => p[1] < y + 0.05)) continue
      drawn.add(key)
      const [p, q] = ends
      if (Math.hypot(p[0] - q[0], p[2] - q[2]) > 0.15) k.rod(...p, ...q, 0.05, lead, 5)
    }
  })
}

/** Hardwood casement in an opening, with a flat stone margin. */
export function casement(k: Kit, o: Opening, lights = 2, { margin = true, panels = false } = {}) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    y = (sill + head) / 2,
    z = -depth
  panel(k, x, y, z, w, h, glass, 1, 0.8)
  for (const e of [-1, 1]) {
    k.box(x + e * (w / 2 - 0.035), y, z + 0.05, 0.07, h, 0.1, hardwood)
    k.box(x, y + e * (h / 2 - 0.035), z + 0.05, w, 0.07, 0.1, hardwood)
  }
  const light = (w - 0.14) / lights
  for (let i = 0; i < lights; i++) {
    const c = x - (w - 0.14) / 2 + light * (i + 0.5)
    if (i) k.box(c - light / 2, y, z + 0.052, 0.085, h - 0.1, 0.104, hardwood)
    // The frame of each opening light.
    for (const e of [-1, 1]) {
      k.box(c + e * (light / 2 - 0.06), y, z + 0.032, 0.05, h - 0.14, 0.064, hardwood)
      k.box(c, y + e * (h / 2 - 0.095), z + 0.032, light - 0.1, 0.05, 0.064, hardwood)
    }
  }
  if (margin) {
    for (const e of [-1, 1]) k.box(x + e * (w / 2 + 0.075), y + 0.03, 0.012, 0.15, h + 0.24, 0.05, dressing)
    k.box(x, head + 0.075, 0.014, w + 0.3, 0.15, 0.054, dressing)
    k.box(x, sill - 0.045, 0.025, w + 0.3, 0.09, 0.09, dressing)
  }
  if (panels) {
    k.box(x, head + 0.42, 0.008, w + 0.42, 0.26, 0.034, stone)
    k.box(x, head + 0.57, 0.012, w + 0.5, 0.04, 0.05, dressing)
    k.box(x, sill - 0.36, 0.006, w + 0.2, 0.32, 0.034, stone)
  }
}

/** Band of lights below the eaves, between louvred panels. It stands between two heights in wall space. */
export function band(k: Kit, w: number, low: number, high: number, lights: number, side = 0.34) {
  const run = w - 2 * side,
    y = (low + high) / 2,
    h = high - low
  panel(k, 0, y, -0.14, run, h, glass, 1, 0.72)
  k.box(0, low + 0.05, -0.05, w - 0.02, 0.1, 0.16, hardwood)
  k.box(0, high - 0.045, -0.06, w - 0.02, 0.09, 0.14, hardwood)
  for (let i = 0; i <= lights; i++) k.box((i / lights - 0.5) * run, y, -0.07, 0.08, h, 0.13, hardwood)
  if (side)
    for (const e of [-1, 1]) {
      const x = e * (w / 2 - side / 2)
      panel(k, x, y, -0.045, side, h - 0.12, cream)
      for (let i = 0; i < 9; i++)
        panel(k, x, low + 0.16 + ((h - 0.32) * i) / 8, -0.041, side - 0.05, 0.035, '#8f8777')
    }
}

/** Dull roof light: lead or slate sides on a corner and a low glazed top. */
export function lantern(
  k: Kit,
  [u, v]: Vec2,
  [foot, rim, top]: [number, number, number],
  [wide, narrow]: Vec2,
  sides = 4,
  finish = lead
) {
  const turn = sides === 8 ? Math.PI / 8 : 0
  k.cyl(-u, (foot + rim) / 2, -v, narrow, wide, rim - foot, finish, sides, 0, turn)
  k.cyl(-u, rim, -v, narrow + 0.05, narrow + 0.05, 0.07, gutter, sides, 0, turn)
  k.cyl(-u, (rim + top) / 2, -v, 0.03, narrow - 0.02, top - rim, 'glass:#8d9a9f', sides, 0, turn)
  for (let i = 0; i < sides; i++) {
    const a = turn + (i * 2 * Math.PI) / sides
    k.rod(
      -u + Math.sin(a) * narrow,
      rim + 0.01,
      -v + Math.cos(a) * narrow,
      -u,
      top + 0.015,
      -v,
      0.022,
      'metal:#a9adaf',
      4
    )
  }
}

/** Round window with a raised stone ring, on the face of a wall. */
export function porthole(k: Kit, x: number, y: number, r: number, ring = 0.16) {
  const n = 24
  const at = (i: number, d: number, z: number): P3 => {
    const a = (i * 2 * Math.PI) / n
    return [x + d * Math.cos(a), y + d * Math.sin(a), z]
  }
  for (let i = 0; i < n; i++) {
    k.tri(at(i, 0, 0.012), at(i, r, 0.012), at(i + 1, r, 0.012), glass)
    for (const [a, za, b, zb] of [
      [r, 0.012, r + 0.03, 0.055],
      [r + 0.03, 0.055, r + ring, 0.055],
      [r + ring, 0.055, r + ring, 0],
    ]) {
      k.tri(at(i, a, za), at(i, b, zb), at(i + 1, b, zb), dressing)
      k.tri(at(i, a, za), at(i + 1, b, zb), at(i + 1, a, za), dressing)
    }
  }
}

/** Tall narrow light with round ends in a sunk stone frame. */
export function slot(k: Kit, x: number, low: number, high: number, w = 0.18) {
  for (const [half, z, tint] of [
    [w / 2 + 0.035, 0.004, '#b9b09c'],
    [w / 2, 0.008, glass],
  ] as const) {
    panel(k, x, (low + high) / 2, z, 2 * half, high - low, tint)
    for (const [y, turn] of [
      [high, 0],
      [low, Math.PI],
    ])
      for (let i = 0; i < 6; i++) {
        const [a, b] = [i, i + 1].map((j) => turn + (j * Math.PI) / 6)
        k.tri(
          [x, y, z],
          [x + half * Math.cos(a), y + half * Math.sin(a), z],
          [x + half * Math.cos(b), y + half * Math.sin(b), z],
          tint
        )
      }
  }
}

export { masonry, opening, panel }
