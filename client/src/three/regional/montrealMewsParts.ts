import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { region } from '../../geo/region'
import { pane, type Pane } from './baileyMewsParts'
import { block, coat, dim, panel, sheet, slope, wall, type Coat, type Light, type Look } from './defrevilleParts'
import type { Plane } from './homePlan'
import { on as place, type Site } from './napierPlan'

// Openings, stacks and roofs shared by Montreal Mews, 1 Brookfields and Ashtead Court.

/** An opening in a wall: a metal window, a sash or something the caller draws. */
export type Opening = Pane & {
  kind?: 'metal' | 'sash' | 'own'
  /** Depth of the frame behind the wall. */
  deep?: number
}
type About = {
  base?: number
  frame: string
  /** Colour of the sill, or none. */
  sill?: string
  more?: (w: number) => void
}
/** Brick wall with its openings. Unlike `wall` it draws no stone of its own. */
export function openWall(k: Kit, a: Vec2, b: Vec2, tops: number | Vec2[], brick: Coat, openings: Opening[], { base = -0.5, frame, sill, more }: About) { // prettier-ignore
  const look: Look = { brick, red: brick, stone: brick.tint, frame }
  wall(k, a, b, tops, look, {
    base,
    // Holes are cut here and filled below, so that the sills can differ.
    lights: openings.map(({ x, w, low, top, kind, deep }): Light => ({ x, w, low, top, panes: kind === 'sash' ? [1, 1] : 'open', head: 'none', deep: deep ?? 0.1 })), // prettier-ignore
    more: (w) => {
      for (const o of openings) {
        const { kind = 'metal', deep = 0.1 } = o
        if (kind === 'metal') pane(k, o, -deep - 0.01, frame)
        if (sill && kind !== 'own') k.box(o.x, o.low - 0.045, 0.035, o.w + (kind === 'sash' ? 0.24 : 0.08), 0.1, 0.18, sill)
      }
      more?.(w)
    },
  })
}

const sites = new Map<string, number>()
/** Height of the ground at a point of the plan over the datum of its building. */
export function floorAt(k: Kit, site: Site, u: number, v: number) {
  if (k.scope === 'building') return 0
  let level = sites.get(site.id)
  if (level === undefined) sites.set(site.id, (level = foundationLevel(region.buildings.find((b) => b.id === site.id)!)))
  return walkHeight(...place(site, u, v)) - level
}

const grown = ([a, b]: Vec2, by: number): Vec2 => [a - by, b + by]
/** Gault stack with four courses of red brick stepping out under its top, and red pots in a row. */
export function redStack(k: Kit, u: Vec2, v: Vec2, foot: number, top: number, brick: Coat, red: Coat, pots = 3) {
  const neck = top - 0.52
  block(k, u, v, [foot, neck], brick)
  k.box((u[0] + u[1]) / 2, neck - 0.3, -(v[0] + v[1]) / 2, u[1] - u[0] + 0.02, 0.025, v[1] - v[0] + 0.02, '#6d6655')
  for (let i = 0; i < 4; i++) {
    const by = 0.035 * (i + 1)
    block(k, grown(u, by), grown(v, by), [neck + i * 0.075 - 0.001, neck + (i + 1) * 0.075], i % 2 ? red : { ...red, gain: red.gain * 0.86 }) // prettier-ignore
  }
  block(k, grown(u, 0.05), grown(v, 0.05), [neck + 0.299, top], brick)
  const long = u[1] - u[0] > v[1] - v[0]
  for (let i = 0; i < pots; i++) {
    const t = (i + 0.5) / pots
    const x = long ? u[0] + (u[1] - u[0]) * t : (u[0] + u[1]) / 2,
      y = long ? (v[0] + v[1]) / 2 : v[0] + (v[1] - v[0]) * t
    k.cyl(x, top + 0.14, -y, 0.12, 0.13, 0.32, '#9c4632', 10)
    k.cyl(x, top + 0.29, -y, 0.135, 0.135, 0.05, '#a34b36', 10)
    k.cyl(x, top + 0.317, -y, 0.095, 0.095, 0.004, '#1b1614', 10)
  }
}

/** Roof planes over a range along u: front and rear eaves, and the line and height of the ridge. */
export const twoSlopes = (front: Vec2, rear: Vec2, [at, high]: Vec2): Plane[] => {
  const a = (high - front[1]) / (at - front[0]),
    b = (high - rear[1]) / (rear[0] - at)
  return [
    [0, a, front[1] - a * front[0]],
    [0, -b, rear[1] + b * rear[0]],
  ]
}
/** The top of a gable cut off under a stack, which stands on it from x0 to x1. */
export function shouldered(tops: Vec2[], [x0, x1]: Vec2, y: number): Vec2[] {
  return [...tops.filter(([x]) => x < x0 - 0.01), [x0, y], [x1, y], ...tops.filter(([x]) => x > x1 + 0.01)]
}
export const heightOn = (tops: Vec2[], x: number) => {
  for (let i = 1; i < tops.length; i++) {
    const [[a, p], [b, q]] = [tops[i - 1], tops[i]]
    if (x <= b + 1e-6) return p + ((q - p) * (x - a)) / Math.max(1e-6, b - a)
  }
  return tops.at(-1)![1]
}

/** Lean-to roof along a wall: X from l to r, its top at the wall and its foot `out` in front. */
export function leanTo(k: Kit, l: number, r: number, foot: number, top: number, out: number, cover: Coat, trim: string) {
  slope(k, [[l, foot, out], [r, foot, out], [r, top, 0.01], [l, top, 0.01]], cover) // prettier-ignore
  sheet(k, l, r, foot - 0.02, foot + 0.001, out - 0.001, trim)
  k.box((l + r) / 2, foot - 0.03, out + 0.04, r - l, 0.1, 0.1, trim)
  k.box((l + r) / 2, foot - 0.06, out / 2, r - l - 0.02, 0.03, out - 0.02, dim(trim, 0.9))
  for (const x of [l, r]) k.tri([x, foot - 0.05, out], [x, foot - 0.05, 0.01], [x, top, 0.01], trim)
}

/** Black pipe down a wall with its clips. */
export function downpipe(k: Kit, x: number, foot: number, top: number, tint = '#1d1f21', z = 0.09) {
  k.cyl(x, (foot + top) / 2, z, 0.045, 0.045, top - foot, tint, 8)
  for (let y = foot + 1; y < top - 0.3; y += 1.7) k.box(x, y, z - 0.02, 0.15, 0.05, 0.1, tint)
}

/** Level underside, facing down. */
export function underside(k: Kit, points: Vec2[], y: number, tint: string) {
  const area = points.reduce((s, [u, v], i) => {
    const [a, b] = points[(i + 1) % points.length]
    return s + u * b - v * a
  }, 0)
  const order = area > 0 ? points.slice().reverse() : points
  for (let i = 2; i < order.length; i++) k.tri(...([order[0], order[i - 1], order[i]].map(([u, v]) => [u, y, -v]) as [[number, number, number], [number, number, number], [number, number, number]]), tint) // prettier-ignore
}
/** Lamps in a ceiling. */
export const lamp = (k: Kit, u: number, v: number, y: number) => k.box(u, y - 0.04, -v, 0.28, 0.06, 0.28, 'light:#fff0cf')

/** Red bricks on end over an opening. */
export const redSoldiers = (k: Kit, x: number, y: number, w: number, red: Coat, h = 0.22, z = 0.012) =>
  panel(k, x - w / 2, x + w / 2, y, y + h, z, { ...red, turn: Math.PI / 2 })
export const newSlate = coat('slate:#575b60')
