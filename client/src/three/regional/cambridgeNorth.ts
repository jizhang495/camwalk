import type { Feature } from '../../geo'
import type { OpenFloor } from './homePlan'
import { frameAt } from './solidSpans'

// The mapped entrance n4592511848 and the two rear corners of
// w1435215304 put the doors this far behind the aluminium screen.
export const recess = 3.61

export function stationFront({ points }: Feature) {
  const origin = points[18],
    end = points[19]
  const dx = end[0] - origin[0],
    dz = end[1] - origin[1]
  const yaw = Math.atan2(-dz, dx)
  return { origin, yaw, width: Math.hypot(dx, dz), point: frameAt(origin, yaw) }
}

// Only the cantilever above the public pavement is open beneath.
// Keep the glass doors, ticket gates and railway footprint closed.
export function northStationGround(site: Feature): OpenFloor {
  const { points } = site
  const { point, width } = stationFront(site)
  const left = point(0, -recess),
    right = point(width, -recess)
  return {
    solid: [[...points.slice(0, 18), left, right]],
    ceilings: [[left, points[18], points[19], right]],
    walks: [],
  }
}
