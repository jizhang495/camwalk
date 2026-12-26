import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { both, plain, reveal, sheet, type Hole, type P2, type V3 } from './castleEndTimber'
import { pitch } from './magdaleneVillage'

// Frame and carpentry for the pub and the house at the mouth of Honey Hill. Each
// building is drawn from its street front: x runs left to right along one mapped
// edge, y rises from the ground at a chosen place and z points at the street. A
// place behind the front therefore has a negative z. All sizes are in metres.
export type Wall = {
  /** Wall ends in plan, from left to right as seen from outside. */
  a: P2
  b: P2
  /** Level top, or a crest from left to right. */
  top: number | P2[]
  tint: string
  /** Foot of the masonry. Runs into the ground if left out. */
  from?: number
  /** Openings by the middle, from the left end. */
  holes?: (Hole & { deep?: number })[]
  /** Finish of the returns of the openings. */
  lining?: string
}
export type Stage = {
  k: Kit
  w: number
  foot: number
  /** Ground beside a place in the frame. */
  ground: (x: number, z: number) => number
  local: (p: Vec2) => P2
  wall: (o: Wall, paint?: (w: number, grade: (x: number) => number) => void) => void
}

export function stage(k: Kit, site: Feature, edge: number, at: number, paint: (s: Stage) => void) {
  const a = site.points[edge],
    b = site.points[(edge + 1) % site.points.length]
  const yaw = yawOf(a, b),
    c = Math.cos(yaw),
    s = Math.sin(yaw),
    street = k.scope === 'district',
    level = foundationLevel(site)
  const floor = (x: number, z: number) => walkHeight(a[0] + x * c + z * s, a[1] - x * s + z * c) - level
  const datum = street ? floor(at, 0.25) : 0
  const ground = (x: number, z: number) => (street ? floor(x, z) - datum : 0)
  const foot = street ? -0.75 : -0.12
  k.at(a[0], datum, a[1], yaw, () =>
    paint({
      k,
      w: length(a, b),
      foot,
      ground,
      local: ([x, z]) => {
        const u = x - a[0],
          v = z - a[1]
        return [u * c - v * s, u * s + v * c]
      },
      wall: ({ a, b, top, tint, from = foot, holes = [], lining = tint }, paint) => {
        const w = length(a, b),
          turn = yawOf(a, b)
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, turn, () => {
          const crest: P2[] = typeof top === 'number' ? [[0, top], [w, top]] : top
          const cuts = holes.map((o) => ({ ...o, x: o.x - w / 2 }))
          sheet(
            k,
            [[-w / 2, from], [w / 2, from], ...crest.map(([x, y]): P2 => [x - w / 2, y]).reverse()],
            0,
            tint,
            cuts
          )
          for (const o of cuts) if (o.deep !== 0) reveal(k, o, 0, o.deep ?? 0.11, lining)
          paint?.(w, (x) => ground((a[0] + b[0]) / 2 + x * Math.cos(turn) + 0.2 * Math.sin(turn), (a[1] + b[1]) / 2 - x * Math.sin(turn) + 0.2 * Math.cos(turn)))
        })
      },
    })
  )
}

/** Roof slope or flat roof through any level or sloping outline in plan, with its underside. */
export const slope = (k: Kit, points: V3[], tint: string, under = '#3b3833') => pitch(k, points, tint, under)

/** Tarred foot of a wall that keeps its height as the ground falls. */
export function tarred(k: Kit, w: number, grade: (x: number) => number, foot: number, h: number, gaps: P2[] = []) {
  const n = Math.max(2, Math.round(w / 1.2)),
    tar = 'matte:#26272a'
  let parts: P2[] = Array.from({ length: n }, (_, i) => [(i / n - 0.5) * w, ((i + 1) / n - 0.5) * w])
  for (const [a, b] of gaps)
    parts = parts.flatMap(([l, r]): P2[] => {
      const cut: P2[] = [
        [l, Math.min(r, a)],
        [Math.max(l, b), r],
      ]
      return b <= l || a >= r ? [[l, r]] : cut.filter(([u, v]) => v - u > 0.01)
    })
  for (const [l, r] of parts) {
    const p = grade(l) + h,
      q = grade(r) + h
    k.tri([l, foot, 0.014], [r, foot, 0.014], [r, q, 0.014], tar)
    k.tri([l, foot, 0.014], [r, q, 0.014], [l, p, 0.014], tar)
    k.tri([l, p, 0.014], [r, q, 0.014], [r, q, 0], tar)
    k.tri([l, p, 0.014], [r, q, 0], [l, p, 0], tar)
  }
}

/** Painted sash of two leaves with a thick sill. The opening is already cut 11 cm deep. */
export function paintedSash(
  k: Kit,
  { x, y, w, h }: Hole,
  paint: string,
  { cols = 2, rows = 2, net = 0, sill = true, z = 0, edge = 0.075 }: { cols?: number; rows?: number; net?: number; sill?: boolean; z?: number; edge?: number } = {}
) {
  const top = y + h,
    mid = y + h / 2,
    dark = 'glass:#36424b'
  for (const s of both) k.box(x + s * (w / 2 - edge / 2), y + h / 2, z - 0.055, edge, h, 0.1, paint)
  k.box(x, top - edge / 2, z - 0.055, w - 2 * edge, edge, 0.1, paint)
  k.box(x, y + 0.03, z - 0.05, w - 2 * edge, 0.06, 0.11, paint)
  if (sill) k.box(x, y - 0.035, z + 0.02, w + 0.14, 0.07, 0.2, paint)
  const iw = w - 2 * edge
  for (const [lo, hi, back] of [
    [mid - 0.02, top - edge, 0.055],
    [y + 0.06, mid + 0.02, 0.088],
  ]) {
    const cy = (lo + hi) / 2,
      tall = hi - lo
    k.box(x, cy, z - back - 0.012, iw, tall, 0.008, dark)
    for (const e of [lo + 0.022, hi - 0.022]) k.box(x, e, z - back, iw, 0.044, 0.034, paint)
    for (const s of both) k.box(x + s * (iw / 2 - 0.019), cy, z - back, 0.038, tall, 0.034, paint)
    for (let i = 1; i < cols; i++) k.box(x + iw * (i / cols - 0.5), cy, z - back, 0.022, tall - 0.05, 0.028, paint)
    for (let j = 1; j < rows / 2; j++) k.box(x, lo + (tall * j) / (rows / 2), z - back, iw - 0.05, 0.02, 0.026, paint)
  }
  if (net) {
    // Pale half curtain in soft folds behind the panes of either leaf
    const n = Math.round(iw / 0.07),
      hi = y + 0.06 + (h - 0.14) * net
    for (const [a, b, back] of [
      [y + 0.06, Math.min(hi, mid), 0.092],
      [mid, hi, 0.059],
    ])
      if (b > a)
        for (let i = 0; i < n; i++)
          k.box(x + iw * ((i + 0.5) / n - 0.5), (a + b) / 2, z - back + (i % 2) * 0.001, iw / n, b - a, 0.004, i % 2 ? '#b3b9bb' : '#a9b0b3')
  }
}

/** Casement lights in a row behind an opening, with panes across and down each light. */
export function lights(
  k: Kit,
  { x, y, w, h }: Hole,
  n: number,
  paint: string,
  { z = -0.09, glass = 'glass:#4b5963', edge = 0.05, post = 0.05, rows = 1, cols = 1, deep = 0.06 }: { z?: number; glass?: string; edge?: number; post?: number; rows?: number; cols?: number; deep?: number } = {}
) {
  k.box(x, y + h / 2, z - 0.02, w, h, 0.012, glass)
  for (const s of both) {
    k.box(x + s * (w / 2 - edge / 2), y + h / 2, z, edge, h, deep, paint)
    k.box(x, y + h / 2 + s * (h / 2 - edge / 2), z, w - 2 * edge, edge, deep, paint)
  }
  const iw = w - 2 * edge
  for (let i = 1; i < n; i++) k.box(x + iw * (i / n - 0.5), y + h / 2, z, post, h - 2 * edge, deep - 0.004, paint)
  for (let i = 0; i < n * cols; i++)
    if (i % cols) k.box(x + iw * (i / (n * cols) - 0.5), y + h / 2, z - 0.006, 0.022, h - 2 * edge, deep - 0.022, paint)
  for (let j = 1; j < rows; j++) k.box(x, y + edge + ((h - 2 * edge) * j) / rows, z - 0.008, iw, 0.022, deep - 0.026, paint)
}

/** Lapped boards over a wall between two heights, cut to a slope from left to right. */
export function lapped(k: Kit, outline: (y: number) => P2 | undefined, y0: number, y1: number, tint: string, z = 0) {
  const step = 0.17
  for (let y = y0; y < y1 - 0.01; y += step) {
    const span = outline(Math.min(y1 + 0.02, y + step + 0.02))
    if (span && span[1] - span[0] > 0.05)
      k.box((span[0] + span[1]) / 2, y + step / 2, z + 0.022, span[1] - span[0], step - 0.006, 0.03, tint, -0.09)
  }
}

export { both, plain, sheet }
export type { Hole, P2, V3 }
