import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, solidBox } from '../../solidSpans'

// The front edge of OSM w430531668, omitted from the buildings as a roof.
// X runs from the almshouses towards Clare Court. Positive Z faces the road.
export const front: Vec2 = [-330.36, 600.685]
export const yaw = Math.atan2(12.95, 9.36)
const at = frameAt(front, yaw)

// Estimated from both approaches. The centre lane w430531670 crosses
// between the two pairs, and w430531672 runs round the three outer sides.
export const pumps: Vec2[] = [
  [-4.1, -3.45],
  [3.15, -3.45],
  [-4.1, -11.5],
  [3.15, -11.5],
]
export const signs: Vec2[] = [
  [-4.4, 1.45],
  [4.4, 1.45],
]

// Follow the angled return of Clare Court r13710410. A straight wall
// through this corner would run through the neighbouring building.
export const screen: Vec2[] = [
  [9.3, -21.65],
  [10.4, -21.65],
  [12.6, -12.76],
  [12.6, 1.2],
]
const guard = (
  id: string,
  [x, z]: Vec2,
  w: number,
  d: number,
  h: number
): NonNullable<PlacePlan['solids']>[number] => {
  const [a, b, c, end] = solidBox(id, at, x, z, w, d, h).points
  return [id, [a, b, c, end], h]
}

export default {
  bounds: [-357, 577, -319, 615],
  solids: [
    ...pumps.map((p, i) => guard('island-' + i, p, 2.78, 1.24, 2.1)),
    ...signs.map((p, i) => guard('sign-' + i, p, 0.64, 0.15, 1.45)),
    guard('divider', [0, 1.45], 7.85, 0.46, 0.64),
    guard('cash-machine', [6.22, -21.4], 1.2, 0.6, 2.1),
  ],
  walls: [
    ['north', screen.map(([x, z]) => at(x, z)), 0.12, 3],
    ['south', [at(-14.25, -20.5), at(-14.25, -11.1)], 0.2, 2.55],
  ],
} satisfies PlacePlan
