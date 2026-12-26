import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { sheet, wall, type Light, type Look } from './defrevilleParts'

// Parts shared by the four single buildings of Gisborne Road: Hawkes House, the corner
// house 66 Perne Avenue, the bungalow and the low building at the road end. Plan points
// run along one edge of the outline (u, from the left seen from outside) and into the
// plot (v), so they lie at (u, y, -v) as in defrevilleParts.ts.

/** Paint in the plan of one surveyed edge. Heights are over the foundation. */
export function onEdge(k: Kit, site: Feature, edge: number, paint: () => void) {
  const a = site.points[edge],
    b = site.points[(edge + 1) % site.points.length]
  k.at(a[0], 0, a[1], yawOf(a, b), paint)
}
/** The same plan as places on the map. */
export function edgeMap(points: Vec2[], edge: number) {
  const a = points[edge],
    b = points[(edge + 1) % points.length],
    l = length(a, b)
  const [x, z] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return (u: number, v: number): Vec2 => [a[0] + u * x + v * z, a[1] + u * z - v * x]
}

export type Pane = {
  /** Middle, width, sill and head. */
  x: number
  w: number
  low: number
  top: number
  /** Where posts stand, as shares of the width. */
  posts?: number[]
  /** Height of a transom as a share of the window. */
  transom?: number
  frame?: string
  glass?: string
  /** A door leaf in the lower part, filled with this paint. */
  leaf?: string
}
/** Frame with a narrower sash inside each light. Glass lies at `z`. */
export function framed(k: Kit, p: Pane, z: number, frame: string) {
  const { x, w, low, top, posts = [], transom = 0, glass = 'glass:#3d4853' } = p
  const l = x - w / 2,
    h = top - low,
    y = (low + top) / 2
  sheet(k, l + 0.02, l + w - 0.02, low + 0.02, top - 0.02, z, glass)
  const stops = [0, ...posts, 1]
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.03), y, z + 0.035, 0.06, h, 0.07, frame)
    k.box(x, y + s * (h / 2 - 0.03), z + 0.035, w - 0.12, 0.06, 0.07, frame)
  }
  for (const s of posts) k.box(l + s * w, y, z + 0.034, 0.07, h - 0.12, 0.066, frame)
  const bar = low + h * transom
  if (transom) k.box(x, bar, z + 0.034, w - 0.12, 0.06, 0.064, frame)
  stops.slice(1).forEach((to, i) => {
    const [a, b] = [l + stops[i] * w + (i ? 0.035 : 0.06), l + to * w - (i < stops.length - 2 ? 0.035 : 0.06)]
    for (const [c, d] of transom
      ? [
          [low + 0.06, bar - 0.03],
          [bar + 0.03, top - 0.06],
        ]
      : [[low + 0.06, top - 0.06]]) {
      for (const m of [a + 0.017, b - 0.017]) k.box(m, (c + d) / 2, z + 0.024, 0.034, d - c, 0.04, frame)
      for (const n of [c + 0.017, d - 0.017]) k.box((a + b) / 2, n, z + 0.023, b - a, 0.034, 0.038, frame)
    }
  })
}
/** A wall with framed windows and doors set back in it. */
export function face(
  k: Kit,
  a: Vec2,
  b: Vec2,
  tops: number | Vec2[],
  look: Look,
  panes: Pane[] = [],
  { base = -0.16, deep = 0.1, more }: { base?: number; deep?: number; more?: (w: number) => void } = {}
) {
  wall(k, a, b, tops, look, {
    base,
    lights: panes.map(({ x, w, low, top }): Light => ({ x, w, low, top, deep, panes: 'open', head: 'none' })),
    more: (w) => {
      for (const p of panes) framed(k, p, -deep, p.frame ?? look.frame ?? '#efeeea')
      more?.(w)
    },
  })
}
/** Panelled front door with a glazed top, on a wall at the given height. */
export function frontDoor(k: Kit, x: number, y: number, paint: string, frame = '#efeeea') {
  k.box(x, y + 1.06, -0.03, 1.02, 2.12, 0.08, frame)
  k.box(x, y + 1.03, 0.012, 0.86, 1.98, 0.05, paint)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.2, y + 1.62, 0.04, 0.27, 0.56, 0.01, 'glass:#5b666c')
    k.box(x + s * 0.2, y + 0.62, 0.042, 0.27, 0.82, 0.016, paint)
  }
  k.box(x + 0.34, y + 1.03, 0.055, 0.035, 0.14, 0.05, 'metal:#b9b4a6')
  k.box(x, y - 0.04, 0.2, 1.16, 0.14, 0.44, 'stone:#bdb5a6')
}
