import type { Vec2 } from './index'
import { region } from './region'
import { mappedSolids, nearest, occupies, roadWidth } from '../three/streetPlan'

// A line into a building can have a valid approach at either end (a foyer)
// or only one (a ramp or stairs ending inside). Only the sections behind
// these controlled entrances are closed. Private paths can be walkable.
function approach(id: string, building: string, entrance?: 'first' | 'last') {
  const road = region.roads.find((f) => f.id === id)
  if (!road || road.points.length < 2) return
  const points = entrance === 'last' ? road.points.slice().reverse() : road.points
  return { points, building, entrance, reach: (roadWidth(road) / 2) ** 2 }
}

const closed = [
  // Ryle Yard basement shutter. The public hotel walks are separate.
  approach('w1064072660', 'w914709258', 'first'),
  // Alan Reece Building, private steps and reception.
  approach('w164365666', 'r2192008', 'last'),
  approach('w164365675', 'r2192008'),
  // Rubicon Block A, fob-controlled foyer.
  approach('w1218117003', 'r16554690'),
].filter((way) => way !== undefined)

/** Keep a pin on a closed way by its entrance, never on the far side of the building. */
export function missesEntrance(x: number, z: number, [u, v]: Vec2) {
  for (const { points, reach, building, entrance } of closed) {
    if (!points.some((p, i) => i > 0 && nearest(x, z, points[i - 1], p) <= reach)) continue
    if (!mappedSolids(x, z)?.some((f) => f.id === building && occupies(x, z, f))) continue
    // Use the grid's 5 m limit for a nearby alternative, even on solid ground.
    if (Math.hypot(u - x, v - z) > 5) return true
    if (entrance) {
      // A bend may be close to a side wall, yet behind the shut door.
      const [[a, b], [c, d]] = points
      if ((u - a) * (c - a) + (v - b) * (d - b) > 0) return true
    }
  }
  return false
}
