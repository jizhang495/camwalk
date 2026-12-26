import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { homePlans, type HomePlan } from './homePlan'
import { openings } from './suburbanHome'
import { wallIvy } from './wallIvy'

// Creepers on the fronts of homes from the kit. Doors and windows stay free.

export type Rect = [x0: number, x1: number, y0: number, y1: number]
/** Work on the front of one home in an outline of several: X from its left end, Z out over the garden. */
export function front(k: Kit, id: string, home: number, paint: (plan: HomePlan, holes: Rect[]) => void) {
  const plan = homePlans.get(id)![home]
  const { frame, main, datum } = plan
  const wall = main.edges.find((e) => e.face === 'front')!
  const holes = openings(plan, main, wall).map(
    ({ x, w, low, top }): Rect => [x - w / 2 - 0.06, x + w / 2 + 0.06, low - 0.1, top + 0.08]
  )
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan, holes)))
}
/** Leaves over the wall between its openings, in upright strips. */
export function between(
  k: Kit,
  holes: Rect[],
  [l, r, low, high]: Rect,
  tint: string,
  look = { size: 0.3, each: 9, close: true }
) {
  const stops = [l, r, ...holes.flatMap(([a, b]) => [a, b])]
    .filter((x) => x >= l && x <= r)
    .sort((a, b) => a - b)
  stops.slice(1).forEach((b, i) => {
    const a = stops[i],
      m = (a + b) / 2
    if (b - a < 0.08) return
    let y = low
    for (const [, , from, to] of holes.filter(([u, v]) => u < m && v > m).sort((p, q) => p[2] - q[2])) {
      if (from - y > 0.1) wallIvy(k, 11 + i * 7 + Math.round(y), rect(a, b, y, from), tint, look)
      y = Math.max(y, to)
    }
    if (high - y > 0.1) wallIvy(k, 13 + i * 7 + Math.round(y), rect(a, b, y, high), tint, look)
  })
}
const rect = (a: number, b: number, c: number, d: number): Vec2[] => [
  [a, c],
  [b, c],
  [b, d],
  [a, d],
]
