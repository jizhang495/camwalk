import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// w501347183, point 8 towards point 7. Stations run north-west from
// Burkitt Lane, offsets towards the Turing Way carriageway.
const d = Math.hypot(34.8, 22.3)
export const at = (s: number, r: number): Vec2 => [
  -2111.5 - (34.8 * s + 22.3 * r) / d,
  -1412.9 - (22.3 * s - 34.8 * r) / d,
]
export const fingers = at(11.4, 3.53)
export const roundel = at(20.9, 2.9)
export const lamp = at(22.8, 2.62)

// https://www.geograph.org.uk/photo/7729275 Hugh Venables, 16 March 2024.
// Low hedge on the far side of crossing w1177264260. The ground survey
// does not resolve the crowns. Estimate stems and widths from the two
// Turing Way views, keeping the lamp clear of the first tree.
export default {
  ways: ['w501347124', 'w501347183', 'w1177264260', 'w501347172'],
  bounds: [-2148, -1438, -2114, -1409],
  solids: [
    ['fingerpost', post(fingers), 3.1],
    ['roundel', post(roundel), 2.65],
    ['lamp', post(lamp, 0.17), 6.95],
  ],
  trees: [
    [...at(19.6, 4.16), 5.8, 3.2],
    [...at(28.3, 3.93), 5.1, 2.9],
    [...at(36.7, 3.8), 5.4, 3.1],
    [...at(46.6, 3.56), 5.2, 2.8],
    [...at(56.1, 3.33), 5.7, 3.1],
  ],
} satisfies PlacePlan
