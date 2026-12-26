import type { Vec2 } from '../../geo'
import { gardenRow, type Yard } from './yardPlan'

// Back gardens whose party lines run askew to the map. gardenRow lays them out
// square, and each garden is then stretched between its own two party lines.
// Plain data, because navigation loads it.

export type Slanted = {
  /** Each party line: its end at the front of the houses, and its end at the foot of the gardens. */
  lines: [front: Vec2, foot: Vec2][]
  /** Metres from the front of each house to the end of its rear wing. */
  rears: number[]
  /** Party lines without a fence, where a wall or another list draws one. */
  skip?: number[]
  seed: number
  deep?: number
  /** Share of the shrubs to keep, as one in so many. */
  thin?: number
}
export function slantedGardens({ lines, rears, skip, seed, deep, thin = 2 }: Slanted): Yard {
  const long = ([[a, b], [c, d]]: [Vec2, Vec2]) => Math.hypot(c - a, d - b)
  // Every garden counts the same metres from front to foot, so that the fences stay in one piece.
  const foot = Math.max(...lines.map(long))
  const parties = lines.reduce<number[]>((list, [[x, z]], i) => {
    const [a, b] = lines[Math.max(0, i - 1)][0]
    return [...list, i ? list[i - 1] + Math.hypot(x - a, z - b) : 0]
  }, [])
  const at = ([v, u]: Vec2): Vec2 => {
    const i = Math.max(
      1,
      parties.findIndex((p) => p >= u - 1e-6)
    )
    const f = (u - parties[i - 1]) / (parties[i] - parties[i - 1])
    const on = ([[a, b], [c, d]]: [Vec2, Vec2]): Vec2 => [a + ((c - a) * v) / foot, b + ((d - b) * v) / foot]
    const [p, q] = [on(lines[i - 1]), on(lines[i])]
    return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]
  }
  const flat = gardenRow({ parties, rears, foot, skip, seed, deep })
  return {
    paving: flat.paving?.map((area) => ({ ...area, ring: area.ring.map(at) })),
    edges: flat.edges?.map((edge) => ({ ...edge, line: edge.line.map(at) })),
    shrubs: flat.shrubs
      ?.filter((_, i) => i % thin === 0)
      .map(([v, u, size, tint]) => [...at([v, u]), size, tint] as [number, number, number, string]),
  }
}
/** The ends of a list of party lines, as the fence across the foot of the gardens. */
export const feet = (lines: Slanted['lines']) => lines.map(([, foot]) => foot)
/** Party lines which end where they meet a boundary between two points. */
export const until = (fronts: Vec2[], [u, v]: Vec2, [[a, b], [c, d]]: [Vec2, Vec2]): Slanted['lines'] =>
  fronts.map(([x, z]) => {
    // Cross products give the distance along the party line.
    const t = ((a - x) * (d - b) - (b - z) * (c - a)) / (u * (d - b) - v * (c - a))
    return [
      [x, z],
      [+(x + u * t).toFixed(2), +(z + v * t).toFixed(2)],
    ]
  })
