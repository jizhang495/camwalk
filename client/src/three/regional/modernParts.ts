import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  dim,
  flat,
  mullioned,
  panel,
  sheet,
  slope,
  wall,
  type Coat,
  type Light,
  type Look,
  type Point,
} from './defrevilleParts'

// Parts of the newer flats: dark metal windows with a course of upright bricks
// over them, balconies set back in the wall, glass rails and zinc roofs.
export const graphite = '#35393d'
export const zinc = flat('#40464c')

export type Pane = {
  /** Middle, width, sill and head. */
  x: number
  w: number
  low: number
  top: number
  lights?: number
  /** A deep recess with a rail in front of glazed doors. */
  balcony?: boolean
  transom?: number
}
const clear = 'glass:#3b4853'

/** Brick wall with metal windows and deep balconies. */
export function metalWall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  tops: number | Vec2[],
  look: Look,
  panes: Pane[],
  {
    more,
    base,
    head = true,
    frame = graphite,
    deep = 1.35,
  }: { more?: (w: number) => void; base?: number; head?: boolean; frame?: string; deep?: number } = {}
) {
  wall(k, a, b, tops, look, {
    base,
    lights: panes.map(
      ({ x, w, low, top, balcony }): Light => ({
        x,
        w,
        low,
        top,
        panes: 'open',
        head: 'none',
        deep: balcony ? deep : 0.12,
      })
    ),
    more: (long) => {
      for (const p of panes) {
        // `wall` lays a stone sill under every opening. Metal covers it here.
        k.box(p.x, p.low - 0.045, 0.03, p.w + 0.22, 0.1, 0.18, frame)
        if (head) soldiers(k, p.x, p.top, p.w + (p.balcony ? 0.1 : 0.24), look.brick)
        if (p.balcony) recess(k, p, deep, frame)
        else
          k.at(p.x - p.w / 2, 0, -0.06, 0, () =>
            mullioned(k, p.w, p.low, p.top, p.lights ?? 1, {
              transom: p.transom ?? 0,
              frame,
              post: 0.055,
              glass: clear,
            })
          )
      }
      more?.(long)
    },
  })
}
/** Course of upright bricks. */
export function soldiers(k: Kit, x: number, y: number, w: number, brick: Coat, h = 0.22) {
  const paint = { ...brick, turn: Math.PI / 2 }
  panel(k, x - w / 2, x + w / 2, y, y + h, 0.012, paint)
}
function recess(k: Kit, { x, w, low, top }: Pane, deep: number, frame: string) {
  const l = x - w / 2
  // Pale soffit and floor, and glazed doors with a solid leaf beside them.
  k.box(x, top - 0.02, -deep / 2, w, 0.03, deep, '#cfc9b9')
  k.box(x, low + 0.015, -deep / 2, w, 0.03, deep, '#8d8b86')
  k.at(l, 0, -deep + 0.08, 0, () =>
    mullioned(k, w * 0.68, low + 0.04, top - 0.2, 2, { transom: 0, frame, glass: clear })
  )
  sheet(k, l + w * 0.68, l + w, low, top, -deep + 0.03, '#2c2f32')
  k.box(x, top - 0.12, -deep + 0.05, w, 0.18, 0.08, frame)
  glassRail(k, l, l + w, low, 0.02, frame)
}
/** Sheet of glass between a rail and a dark channel. */
export function glassRail(k: Kit, x0: number, x1: number, y: number, z: number, frame = graphite, high = 1.08) {
  const [x, w] = [(x0 + x1) / 2, x1 - x0]
  k.box(x, y + high / 2, z, w, high - 0.12, 0.02, 'glass:#66777c')
  k.box(x, y + high, z, w + 0.04, 0.05, 0.06, frame)
  k.box(x, y - 0.02, z, w + 0.06, 0.1, 0.09, frame)
}

/** A metal slope with standing seams, given as its two ends from the eaves to the ridge. */
export function seamed(k: Kit, [a, b, c, d]: [Point, Point, Point, Point], paint: Coat, every = 0.5) {
  // A hip has one point at the ridge.
  slope(k, c.every((n, i) => n === d[i]) ? [a, b, c] : [a, b, c, d], paint)
  const long = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
  const n = Math.max(1, Math.round(long / every))
  const tint = dim(paint.tint, 1.22)
  const mix = (p: Point, q: Point, t: number): Point => [0, 1, 2].map((i) => p[i] + (q[i] - p[i]) * t) as Point
  for (let i = 0; i <= n; i++) {
    const [p, q] = [mix(a, b, i / n), mix(d, c, i / n)]
    if (Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 0.2) continue
    k.rod(p[0], p[1] + 0.02, p[2], q[0], q[1] + 0.02, q[2], 0.018, tint, 4)
  }
}
/** Flat roof with a raised edge, from the four sides of a rectangle. */
export function flatRoof(
  k: Kit,
  [u0, u1]: Vec2,
  [v0, v1]: Vec2,
  y: number,
  edge: string,
  cover = '#7a7c7b',
  rim = 0.12
) {
  slope(
    k,
    [
      [u0, y, -v0],
      [u1, y, -v0],
      [u1, y, -v1],
      [u0, y, -v1],
    ],
    flat(cover)
  )
  const [u, v, w, d] = [(u0 + u1) / 2, (v0 + v1) / 2, u1 - u0, v1 - v0]
  for (const s of [-1, 1]) {
    k.box(u, y + rim / 2, -v + (s * d) / 2, w + 0.12, rim + 0.06, 0.16, edge)
    k.box(u + (s * w) / 2, y + rim / 2, -v, 0.16, rim + 0.06, d, edge)
  }
}
/** Walls round a rectangle, each given with its windows: front, right side, back and left side. */
export function shell(
  k: Kit,
  [u0, u1]: Vec2,
  [v0, v1]: Vec2,
  top: number,
  look: Look,
  panes: [Pane[], Pane[], Pane[], Pane[]],
  about: Parameters<typeof metalWall>[6] = {}
) {
  const c: Vec2[] = [
    [u0, v0],
    [u1, v0],
    [u1, v1],
    [u0, v1],
  ]
  c.forEach((p, i) => metalWall(k, p, c[(i + 1) % 4], top, look, panes[i], about))
}
