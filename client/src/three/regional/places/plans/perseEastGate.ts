import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Hills Road to the main hall. The two private footways follow
// w1418029863 and w463106230 outside the piers. Keep the entrance
// as open as in the September 2018 photographs.
export const yaw = Math.atan2(-13.6, -82.8)
export const drive = frameAt([1583.1, 2505.6], yaw)
export const width = 0.636
export const length = 2.416
export const gateSides = [-2.41, 3.055]
export const piers = gateSides.map((v) => drive(v * 0.163, v))
export const leaves = gateSides.map((v) => {
  const u = v * 0.163
  const hinge = v - Math.sign(v) * 0.388
  return [drive(u, hinge), drive(u + length, hinge)]
})
export const chain = Array.from({ length: 7 }, (_, i) => drive(5.241 + i * 2.345, 2.416))
export const lamp = drive(12.276, 2.652)
function pier(v: number): Vec2[] {
  const u = v * 0.163,
    d = width / 2
  return [drive(u - d, v - d), drive(u - d, v + d), drive(u + d, v + d), drive(u + d, v - d)]
}
export default {
  bounds: [1562, 2501, 1585, 2510],
  solids: [
    ['south-pier', pier(gateSides[0]), 2.6],
    ['north-pier', pier(gateSides[1]), 2.6],
    ['verge-lamp', plot(lamp, yaw, 0.17, 0.17), 4.327],
  ],
  walls: [
    ['south-leaf', leaves[0], 0.1, 2.33],
    ['north-leaf', leaves[1], 0.1, 2.33],
    ['chain', chain, 0.076, 0.68],
  ],
} satisfies PlacePlan
