import type { Vec2 } from '../../geo'
import { axes } from './quaysidePlan'

// The door of 28 Thompson's Lane stands at the head of brick steps in the angle between the house and
// its low wing. The map leaves the steps out. Nothing here draws anything.
export const zimbabweId = 'w1229099907'
/** Steps and landing in metres along the gable from the lane, and out from it. */
export const doorSteps = { foot: 0.16, landing: 1.4, out: 1.7, high: 1.05, risers: 6 }

/** Outline for walkers with the steps as a solid block. */
export function zimbabweRing(p: Vec2[]): Vec2[] {
  if (p.length !== 6) return p
  const { map } = axes(p[1], p[2]),
    { foot, out } = doorSteps
  return [p[0], p[1], map([foot, 0]), map([foot, -out]), map([2.6, -out]), ...p.slice(3)]
}
