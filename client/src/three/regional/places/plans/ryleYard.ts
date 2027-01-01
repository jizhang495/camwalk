import type { Feature, Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Local axes of w501347120 edge 11. Depths run into the ground floor.
// The diagonal line of the lift lobby turns onto the cycle store at
// 2.12 m from the south-west corner on edge 0.
// https://atlive-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/ML-and-WWM-Ryle-Yard-Drawings-AT.pdf
export const origin: Vec2 = [-2119.3, -1663.5]
export const angle = Math.atan2(-12.9, 6.2)
const toWorld = frameAt(origin, angle)
export const porch: Vec2[] = [
  [3.06, 0],
  [3.06, 3.81],
  [6.39, 3.81],
  [6.39, 3.61],
  [15.17, 1.94],
]
export const seat = { x: 9.43, z: 0.94, length: 3.66, depth: 0.63 }

// Architecture Today, 6 March 2018, shows a way through to Ryle
// Yard before the hotel opened. The current public status of that
// passage is unconfirmed. Reach the bench and the closed lobby only.
export function ryleGround({ points }: Feature): OpenFloor {
  const walls = porch.map(([x, z]) => toWorld(x, -z))
  return {
    solid: [[...points.slice(1), ...walls]],
    ceilings: [[walls[0], points[0], ...walls.slice(1).reverse()]],
    walks: [],
  }
}

// The two mapped beds w501347058 and w501347037 run along the Ridgeway.
// Start at the west end of edge 3 on the terrace. Pull the north-west
// end back from the cycleway and keep the existing gap for pedestrians.
export const ridge = frameAt([-2148.2, -1724], Math.atan2(-60.5, 28.9))
export const beds: [Vec2, Vec2, Vec2, Vec2][] = [
  [ridge(-20.62, 2.58), ridge(20.55, 3.23), ridge(20.55, 8.05), ridge(-20.62, 6.64)],
  [ridge(27.92, 3.12), ridge(69.83, 3.82), ridge(69.83, 6.88), ridge(27.92, 6.16)],
]

// The two long timber seats are off the north-south walking line on the
// forecourt of 2C. Positions estimated from Grandorge W02 looking north
// and the Stanton Williams ground plan, between the existing trees.
// https://www.riba.org/explore/awards/uk-awards/regional-awards/2021/east/key-worker-housing-eddington-cambridge/
export const direction = Math.atan2(0.7, 14.7)
export const benches: Vec2[] = [
  [-2103.96, -1614.53],
  [-2106.75, -1623.77],
]
export const benchWidth = 5.27
const solids: NonNullable<PlacePlan['solids']> = [
  ['seat', plot(toWorld(seat.x, -seat.z), angle, seat.length, seat.depth), 0.49],
]
benches.forEach((p, i) => solids.push(['bench-' + i, plot(p, direction, benchWidth, 0.812), 0.49]))
beds.forEach((ring, i) => solids.push(['bed-' + i, ring, 0.37]))

export default {
  bounds: [-2166, -1759, -2101, -1613],
  homes: ['w501347120'],
  ways: ['w501350501'],
  solids,
} satisfies PlacePlan
