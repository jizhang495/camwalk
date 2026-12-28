import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// N Chadwick, 26 October 2018, https://www.geograph.org.uk/photo/6437831
// Estimate the north gatepost just behind the pavement on w87286677.
// Follow its third segment south, measuring depth east into the court.
// Only the ironwork immediately either side of the entrance is visible.
export const yaw = Math.atan2(-26.8, -2.6)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (u: number, depth = 0): Vec2 => [-809.42 + c * u - s * depth, 55.73 - s * u - c * depth]
export const span = 4,
  high = 1.84
export const north = [at(-3.56), at(0)],
  south = [at(span), at(span + 3.58)]
export const column = at(-0.98, -0.109),
  tree = at(-1.68, 0.67),
  crown = at(7.54, 2.47)
// Keep the two contrasting shrub groups behind the railings. The low
// flowers at the door have no raised container or barrier.
export const bushes: [centre: Vec2, width: number, height: number, tint: string][] = [
  [at(-0.66, 2.1), 1.64, 2.86, '#868255'],
  [at(5.24, 0.95), 1.44, 2.12, '#64774a'],
  [at(6.11, 1.51), 1.62, 2.71, '#819454'],
  [at(6.98, 1.04), 1.88, 1.96, '#d3c65f'],
]

export default {
  bounds: [-814, 50, -783, 72],
  walls: [
    ['north', north, 0.11, high],
    ['south', south, 0.11, high],
  ],
  solids: [
    ['column', plot(column, yaw, 0.17, 0.17), 6],
    ['tree', plot(tree, yaw, 0.37, 0.37), 3],
    ['crown', plot(crown, yaw, 0.45, 0.45), 3],
    ...bushes.map(([centre, w, h], i): NonNullable<PlacePlan['solids']>[number] => [
      'bush-' + i,
      plot(centre, yaw, w * 0.8, w * 0.8),
      h,
    ]),
  ],
} satisfies PlacePlan
