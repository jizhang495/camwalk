import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { plane, side, soldiers, type Item } from './catharineParts'
import { eavesBoard, lights, onEdge, opening, room, type Bands, type Opening, type Site } from './gwydirParts'
import { clip } from './homePlan'
import { dim, face, panel, shaded, sheet, type Coat, type Point } from './homeFinish'
import type { Bay } from './coleridgeVillasPlan'
import { along } from './placeParts'
import { at, P, soffit } from './rossParts'

// Roofs, windows, bays and fences of the houses on Coleridge Road that have a model of their
// own. Points are given as u along a front and v into the plot, see coleridgeVillasPlan.ts.

/** Height of a roof plane: a u + b v + c. */
export type Slope = [a: number, b: number, c: number]
export type Body = {
  /** West to east along the front, then front to back, with the overhangs. */
  u: Vec2
  v: Vec2
  slopes: Slope[]
  paint: Coat
  eaves: number
  /** Lies over the other roofs and leaves them whole, for a dormer whose roof hangs past its walls. */
  loose?: boolean
}
const height = ([a, b, c]: Slope, [u, v]: Vec2) => a * u + b * v + c
export const roofTop = ({ slopes }: Pick<Body, 'slopes'>, p: Vec2) =>
  Math.min(...slopes.map((s) => height(s, p)))
const less = (p: Slope, q: Slope, by = 0): Slope => [p[0] - q[0], p[1] - q[1], p[2] - q[2] - by]

/**
 * Roofs that run into one another. Each body is a convex roof over a rectangle, and only the
 * part of it that lies above all others is drawn, so valleys close by themselves.
 */
export function roofs(k: Kit, s: Site, bodies: Body[]) {
  bodies.forEach((body, i) => {
    const {
      u: [l, r],
      v: [f, b],
      slopes,
      paint,
      eaves,
    } = body
    slopes.forEach((p, n) => {
      let parts: Vec2[][] = [
        slopes.reduce<Vec2[]>(
          (ring, q, m) => (m === n || !ring.length ? ring : clip(ring, less(q, p))),
          [
            [l, f],
            [r, f],
            [r, b],
            [l, b],
          ]
        ),
      ]
      bodies.forEach((other, j) => {
        if (j === i || other.loose) return
        // An equal height goes to the first body.
        const tie = j < i ? 1e-4 : -1e-4
        const [L, R, F, B] = [...other.u, ...other.v]
        const cut = (ring: Vec2[], ...by: Slope[]) =>
          by.reduce<Vec2[]>((rest, one) => (rest.length ? clip(rest, one) : rest), ring)
        parts = parts.flatMap((ring) => {
          if (!ring.length) return []
          const inside = cut(ring, [1, 0, -L], [-1, 0, R], [0, 1, -F], [0, -1, B])
          if (!inside.length) return [ring]
          return [
            cut(ring, [-1, 0, L]),
            cut(ring, [1, 0, -R]),
            cut(ring, [1, 0, -L], [-1, 0, R], [0, -1, F]),
            cut(ring, [1, 0, -L], [-1, 0, R], [0, 1, -B]),
            ...other.slopes.map((q, m) =>
              cut(inside, less(p, q, tie), ...other.slopes.filter((_, o) => o !== m).map((o) => less(o, q)))
            ),
          ].filter((part) => part.length)
        })
      })
      for (const ring of parts)
        if (ring.length) plane(k, s, paint, eaves, ...ring.map((q) => at(q, height(p, q))))
    })
  })
}

/** Board and gutter along a wall under a roof plane that hangs `out` over it. */
export const gutter = (
  k: Kit,
  p: Vec2,
  q: Vec2,
  eaves: number,
  pitch: number,
  { trim = '#e4e2da', tint = '#2c2d2e', out = 0.25, ends = [0, 0] as Vec2 } = {}
) => eavesBoard(k, P(p), P(q), eaves, { trim, gutter: tint, out, drop: pitch * out, ends })

export type Pane = {
  /** Lights side by side. */
  parts?: number
  frame?: string
  /** Height of a transom above the sill, as a share of the opening. */
  transom?: number
  sill?: string | false
  /** Bricks on end over the opening. */
  head?: Coat
  deep?: number
  glass?: string
}
/** White window with its sill. */
export const pane = (
  mid: number,
  w: number,
  low: number,
  top: number,
  { parts = 2, frame = '#eeeeea', transom, sill = '#d8d5cb', head, deep = 0.09, glass }: Pane = {}
): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low,
  top,
  deep,
  paint: (k, o) => {
    lights(k, o, { frame, parts, transom: transom ? low + (top - low) * transom : undefined, glass })
    if (sill) k.box(o.x, low - 0.03, (0.06 - deep) / 2, w + 0.14, 0.055, 0.06 + deep, sill)
    if (head) soldiers(k, o.x - w / 2 - 0.1, o.x + w / 2 + 0.1, top, head)
  },
})
/** Plain modern door: a flat leaf with narrow lights and a letter plate. */
export const leaf = (
  mid: number,
  w: number,
  top: number,
  paint: string,
  {
    frame = '#eeeeea',
    lights: slits = 2,
    deep = 0.12,
    side = 0,
    light = 0.1,
  }: { frame?: string; lights?: number; deep?: number; side?: number; light?: number } = {}
): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  top,
  deep,
  paint: (k, o) => {
    const z = -deep,
      { x, low } = o,
      f = 0.06
    // A side light takes the left (-) or right (+) part of the opening.
    const s = Math.abs(side),
      wide = w - s,
      c = x - (Math.sign(side) * s) / 2
    for (const t of [-1, 1])
      k.box(x + t * (w / 2 - f / 2 - 0.004), (low + top) / 2, z + 0.045, f, top - low, 0.09, frame)
    k.box(x, top - f / 2, z + 0.045, w - 2 * f, f, 0.09, frame)
    if (s) {
      const g = x + (Math.sign(side) * (w - s)) / 2
      sheet(k, g - s / 2 + 0.03, g + s / 2 - 0.03, low + 0.05, top - f, z + 0.02, room(x + top))
      k.box(g - (Math.sign(side) * s) / 2, (low + top) / 2, z + 0.045, f, top - low, 0.08, frame)
    }
    const h = top - f - low
    k.box(c, low + h / 2, z + 0.02, wide - 2 * f, h, 0.045, paint)
    for (let i = 0; i < slits; i++)
      for (const [a, b] of [
        [0.52, 0.86],
        [0.14, 0.42],
      ]) {
        const g = c + (i - (slits - 1) / 2) * 0.2
        sheet(k, g - light / 2, g + light / 2, low + h * a, low + h * b, z + 0.046, '#2c353c')
      }
    k.box(c, low + 1, z + 0.05, 0.26, 0.04, 0.02, '#c9c7bf')
    k.box(c + wide * 0.36, low + 1.02, z + 0.06, 0.03, 0.14, 0.05, '#b9b7af')
    k.box(x, low - 0.06, 0.03 - deep / 2, w + 0.1, 0.14, deep + 0.18, '#a9a69c')
  },
})
/** Panelled metal door of a garage. */
export const garageLeaf = (mid: number, w: number, top: number, paint: string): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  top,
  deep: 0.14,
  paint: (k, { x, low, deep }) => {
    for (const t of [-1, 1])
      k.box(x + t * (w / 2 - 0.035), (low + top) / 2, 0.045 - deep, 0.07, top - low, 0.09, '#e8e6df')
    k.box(x, top - 0.035, 0.045 - deep, w - 0.14, 0.07, 0.09, '#e8e6df')
    panel(k, x - w / 2 + 0.07, x + w / 2 - 0.07, low, top - 0.07, 0.02 - deep, {
      tint: paint,
      gain: 1,
      scale: 1,
    })
    for (let y = low + 0.3; y < top - 0.2; y += 0.3)
      sheet(k, x - w / 2 + 0.07, x + w / 2 - 0.07, y - 0.008, y + 0.008, 0.024 - deep, dim(paint, 0.72))
    k.box(x, low + 0.85, 0.05 - deep, 0.16, 0.04, 0.05, '#55585a')
  },
})
/** Thin flat hood over a door. */
export function flatHood(k: Kit, from: number, to: number, y: number, out = 0.6, tint = '#dcdad0') {
  k.box((from + to) / 2, y + 0.05, out / 2, to - from, 0.1, out, tint)
  k.box((from + to) / 2, y + 0.11, out / 2, to - from + 0.04, 0.02, out + 0.03, '#73756f')
}

export type BayLook = {
  /** Heights of sill and head, on the ground floor and above. */
  floors: [low: number, top: number][]
  /** Rendered panels below and between the windows. */
  coat: Coat
  frame: string
  /** Lights in the front. */
  parts: number
  /** Small panes above this share of each window. */
  bars?: number
  glass?: string
  cornice: string
  top: number
}
/** Canted bay through both floors with a flat lead top. */
export function cantedBay(k: Kit, s: Site, { x, half, front, out }: Bay, look: BayLook) {
  const ring: Vec2[] = [
    [x - half, 0],
    [x - front, -out],
    [x + front, -out],
    [x + half, 0],
  ]
  const { floors, coat, frame, parts, bars, glass, cornice, top } = look
  for (let i = 1; i < ring.length; i++) {
    const [p, q] = [P(ring[i - 1]), P(ring[i])]
    const light = i === 2 ? 1 : 0.94
    onEdge(k, p, q, (w) => {
      let from = s.foot(p, q)
      for (const [low, high] of floors) {
        panel(k, 0, w, from, low, 0, shaded(coat, light))
        const o = opening(w / 2, w - 0.05, low, high, 0.035)
        const n = i === 2 ? parts : 1
        lights(k, o, { frame, parts: n, transom: bars ? low + (high - low) * bars : undefined, glass })
        if (bars) {
          const y0 = low + (high - low) * bars,
            each = (o.w - 0.12) / n
          for (let j = 0; j < n; j++) {
            const c = w / 2 + (j - (n - 1) / 2) * each
            sheet(k, c - 0.011, c + 0.011, y0, high - 0.05, 0.02, frame)
            sheet(k, c - each / 2, c + each / 2, (y0 + high) / 2 - 0.011, (y0 + high) / 2 + 0.011, 0.021, frame)
          }
        }
        k.box(w / 2, low - 0.02, 0.02, w + 0.03, 0.05, 0.09, frame)
        from = high
      }
      panel(k, 0, w, from, top, 0.004, { tint: cornice, gain: 1, scale: 1 })
      k.box(w / 2, top - 0.03, 0.05, w + 0.08, 0.09, 0.16, cornice)
    })
  }
  const lid = ring.map(([u, v]): Point => at([x + (u - x) * 1.05, v * 1.2], top + 0.03))
  for (const n of [2, 3]) k.tri(lid[0], lid[n], lid[n - 1], '#767c80')
}

/** Skin of a roof whose outline runs along v. Points of the outline go from left to right over the ridge. */
export function skin(k: Kit, s: Site, paint: Coat, eaves: number, line: Vec2[], from: number, to: number) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    plane(
      k,
      s,
      paint,
      eaves,
      at([a[0], from], a[1]),
      at([b[0], from], b[1]),
      at([b[0], to], b[1]),
      at([a[0], to], a[1])
    )
  }
}
/** Tiled edge of a gable in the frame of its wall, following its outline. */
export function verge(k: Kit, line: Vec2[], tint: string, { z = 0.05, high = 0.09, deep = 0.12 } = {}) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      turn = Math.atan2(b[1] - a[1], b[0] - a[0]),
      // Just under the tiles, which would flicker in one plane with it.
      drop = high / 2 + 0.012
    k.box(
      (a[0] + b[0]) / 2 + Math.sin(turn) * drop,
      (a[1] + b[1]) / 2 - Math.cos(turn) * drop,
      z,
      Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.02,
      high,
      deep,
      tint,
      0,
      0,
      turn
    )
  }
}
/** Flat roof seen from above, with a raised edge. */
export function lid(k: Kit, [l, r]: Vec2, [f, b]: Vec2, y: number, tint: string, edge?: string) {
  const ring = [at([l, f], y), at([r, f], y), at([r, b], y), at([l, b], y)]
  k.tri(ring[0], ring[1], ring[2], tint)
  k.tri(ring[0], ring[2], ring[3], tint)
  if (!edge) return
  const m = (l + r) / 2,
    n = -(f + b) / 2
  for (const [v, t] of [
    [f, 1],
    [b, -1],
  ])
    k.box(m, y - 0.02, -v + t * 0.02, r - l + 0.1, 0.16, 0.1, edge)
  for (const [u, t] of [
    [l, -1],
    [r, 1],
  ])
    k.box(u + t * 0.02, y - 0.021, n, 0.1, 0.158, b - f - 0.06, edge)
}
export { soffit }

/** Red brick at a corner, in blocks of four courses that are long and short by turns. X runs along the wall. */
export function quoins(k: Kit, x: number, turn: 1 | -1, from: number, to: number, coat: Coat) {
  const step = 0.3
  for (let y = from, i = 0; y < to - 0.05; y += step, i++) {
    const w = i % 2 ? 0.24 : 0.46
    panel(k, turn > 0 ? x : x - w, turn > 0 ? x + w : x, y, Math.min(to, y + step), 0.006, coat)
  }
}

/** Boards on edge between slender concrete posts, along a line on the map. */
export function boards(k: Kit, line: Vec2[], high: number, tint: string, post = 'stone:#b9b3a4') {
  along(k, line, 1.8, (w, i, last) => {
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, high / 2, 0, 0.1, high + 0.16, 0.11, post)
    const n = Math.round(w / 0.15)
    k.box(0, high / 2, -0.012, w - 0.1, high - 0.08, 0.02, dim(tint, 0.7))
    for (let j = 0; j < n; j++) {
      const x = -w / 2 + ((j + 0.5) * w) / n
      k.box(
        x,
        high / 2 + (((i * 3 + j * 5) % 4) - 1.5) * 0.006,
        0.008,
        w / n - 0.016,
        high - 0.04,
        0.02,
        dim(tint, 0.94 + ((i + j * 3) % 5) * 0.035)
      )
    }
    for (const y of [0.32, high - 0.28]) k.box(0, y, -0.045, w, 0.08, 0.045, dim(tint, 0.85))
  })
}
/** Woven panels of thin overlapping slats between concrete posts, over a concrete board. */
export function wovenPanels(k: Kit, line: Vec2[], high: number, tint = '#8f8878') {
  along(k, line, 1.92, (w, i, last) => {
    for (const x of last ? [-w / 2, w / 2] : [-w / 2])
      k.box(x, high / 2 + 0.02, 0, 0.12, high + 0.2, 0.12, '#aba79b')
    k.box(0, 0.1, 0, w - 0.1, 0.32, 0.05, '#a09c90')
    const n = 9,
      from = 0.25,
      h = (high - from) / n
    const tone = dim(tint, 0.9 + ((i * 7) % 4) * 0.06)
    for (let j = 0; j < n; j++)
      k.box(
        0,
        from + (j + 0.5) * h,
        0,
        w - 0.12,
        h * 1.12,
        0.014,
        dim(tone, 0.9 + ((i + j * 3) % 4) * 0.06),
        0.09
      )
    for (const z of [-0.026, 0.026])
      for (const x of [-0.47, -0.16, 0.16, 0.47])
        k.box(x * w * 0.98, from + (high - from) / 2, z, 0.035, high - from, 0.018, dim(tone, 0.8))
    k.box(0, high + 0.005, 0, w - 0.12, 0.03, 0.075, dim(tone, 0.95))
  })
}

/** Ground in the frame of a front: `up` above the terrain. */
export function floor(k: Kit, ring: Vec2[], up: number, finish: string) {
  if (k.scope === 'building') return
  const turn = ring.reduce((sum, [x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length]
    return sum + x * b - a * z
  }, 0)
  terrain(k, () => k.convexGround(turn > 0 ? ring.slice().reverse() : ring, up, finish))
}
/** Path between two points on the map. */
export function strip(k: Kit, a: Vec2, b: Vec2, wide: number, finish: string, up = 0.012) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [((b[1] - a[1]) / d) * (wide / 2), ((a[0] - b[0]) / d) * (wide / 2)]
  floor(
    k,
    [
      [a[0] + x, a[1] + z],
      [b[0] + x, b[1] + z],
      [b[0] - x, b[1] - z],
      [a[0] - x, a[1] - z],
    ],
    up,
    finish
  )
}
/** Face over any corners in one upright plane, seen from outside. X runs along the wall. */
export function patch(k: Kit, ring: Vec2[], coat: Coat, z = 0) {
  face(
    k,
    ring.map(([x, y]): Point => [x, y, z]),
    coat,
    ring
  )
}
/** Wall opening with nothing but its reveals, for a fitting that is drawn apart. */
export const gap = (from: number, to: number, low: number, top: number, deep = 0.1): Item => ({
  from,
  to,
  low,
  top,
  deep,
  paint: (k, o: Opening) => sheet(k, from, to, low, top, -deep, room(o.x)),
})

type Face = { tops: number | Vec2[]; items?: Item[]; base?: number; bands?: Bands; paint?: (w: number) => void }
/** Four walls round a rectangle. A side that is left out stays open. */
export function shell(
  k: Kit,
  s: Site,
  [l, r]: Vec2,
  [f, b]: Vec2,
  bands: Bands,
  { front, right, back, left }: { front?: Face; right?: Face; back?: Face; left?: Face }
) {
  const draw = (one: Face | undefined, p: Vec2, q: Vec2) =>
    one && side(k, s, P(p), P(q), { bands, ...one }, one.paint)
  draw(front, [l, f], [r, f])
  draw(right, [r, f], [r, b])
  draw(back, [r, b], [l, b])
  draw(left, [l, b], [l, f])
}

/** Shadow lines between boards laid level on a wall, broken at its openings. */
export function laps(k: Kit, w: number, { tops, items = [], base = 0.1 }: Face, tint: string, step = 0.19) {
  const line: Vec2[] =
    typeof tops === 'number'
      ? [
          [0, tops],
          [w, tops],
        ]
      : tops
  const top = Math.max(...line.map(([, y]) => y))
  for (let y = base + step; y < top - 0.08; y += step) {
    // The wall is convex, so each line has one left and one right end.
    let [l, r] = [Infinity, -Infinity]
    line.forEach(([x, h], i) => {
      if (h >= y) [l, r] = [Math.min(l, x), Math.max(r, x)]
      const [a, b] = line[i + 1] ?? [x, h]
      if ((h - y) * (b - y) < 0) {
        const cut = x + ((a - x) * (y - h)) / (b - h)
        ;[l, r] = [Math.min(l, cut), Math.max(r, cut)]
      }
    })
    const holes = items
      .filter(({ low = 0, top: head }) => y > low - 0.08 && y < head + 0.03)
      .map(({ from, to }): Vec2 => [from - 0.08, to + 0.08])
      .sort((a, b) => a[0] - b[0])
    for (const [a, b] of [...holes, [r, r] as Vec2]) {
      if (a - l > 0.05) sheet(k, l, Math.min(a, r), y - 0.009, y + 0.009, 0.005, tint)
      l = Math.max(l, b)
    }
  }
}
