import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'

// D-J, west vehicle entrance to Downing Site. N Chadwick, 28 July 2023.
// https://www.geograph.org.uk/photo/7857158
// Estimate the rail between the Botany School corner and the north pier.
// The south pier stands just inside the site, east of the private path
// w41190137. Both piers are set back from n281450167 on the drive axis.
export const north: Vec2 = [245.94, 195.06]
export const south: Vec2 = [249.52, 199.08]
export const lamp: Vec2 = [244.48, 195.95]
export const yaw = 0.368
export const rail: Vec2[] = [[241.45, 181.02], [240.79, 181.3], north]
// Open, parallel to w131625069, leaving the drive and w131625091 clear.
export const leaf: Vec2[] = [
  [246.25, 195.04],
  [248.92, 194.02],
]

export default {
  bounds: [240, 180, 251, 200],
  walls: [
    ['rail', rail, 0.33, 1.76],
    ['leaf', leaf, 0.09, 1.92],
  ],
  solids: [
    ['north', plot(north, yaw, 0.62, 0.62), 2.17],
    ['south', plot(south, yaw, 0.62, 0.62), 2.17],
    ['lamp', post(lamp, 0.17), 5.68],
  ],
} satisfies PlacePlan
