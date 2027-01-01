import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The short gravel apron forks at the white post. The mapped lane
// w201115576 stays open between the hedge and the planted island.
// The hedge follows the narrow dry bank beside w1255256564 and w1255256567.
// https://www.geograph.org.uk/photo/6829493
export const at = frameAt([-1505.4, 3022.9], Math.atan2(3, -7.9))
export const line = [
  at(7.9, 15.96),
  at(9.233, 14.757),
  at(12.733, 12.841),
  at(15.687, 11.434),
  at(18.955, 10.348),
  at(21.812, 8.712),
  at(24.037, 7.673),
]
export const green = [at(15.714, 2.129), at(18.321, 1.832), at(22.874, 0.973), at(26.739, 0.497)]
export const number = [at(7.04, 15.964), at(7.232, 15.964)]
export const white = [at(9.227, 0.332), at(9.391, 0.332)]
export default {
  bounds: [-1531, 3004, -1503, 3025],
  trees: [
    [-1503.13, 3016.93, 12.823, 8.314],
    [-1507.264, 3005.235, 9.461, 4.242],
    [-1523.293, 3016.262, 3.716, 1.62],
  ],
  walls: [
    ['screen', line, 0.861, 2.644],
    ['island', green, 0.809, 0.793],
    ['number', number, 0.128, 2.814],
    ['entry', white, 0.211, 1.732],
  ],
} satisfies PlacePlan
