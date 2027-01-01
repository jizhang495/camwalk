import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { boxAt } from '../../laidStreet'

// Maris House, measured from the west corner of its street front.
export const houseYaw = -Math.atan2(8, 10.9)
export const house = frameAt([-473.1, 3397.8], houseYaw)
export const gate = house(13.65, 3.29)

// The mapped wing of Bidwell House stops at its original façade. Consarc's
// plan and the 1 m survey both include the three-storey glass extension.
const yaw = -Math.atan2(21, 9.9)
export const office = frameAt([-373.9, 3448.7], yaw)
export const clinic = frameAt([-406.1, 3358.7], Math.atan2(3.2, -10.8))
export const farm = frameAt([-420.9, 3425.1], Math.atan2(14, -24.7))
const courtYaw = Math.atan2(24.2, 7)
export const court = frameAt([-381.7, 3442.3], courtYaw)
export default {
  bounds: [-478, 3352, -355, 3491],
  homes: ['w150901465', 'w150901466', 'w150901468', 'w150901469', 'w150901471'],
  solids: [
    ['bidwell-extension', boxAt(office(28.6, 1.26), yaw, 25.2, 8.38), 10.42],
    ['bidwell-steps', boxAt(office(16.72, 4.73), yaw - Math.PI / 4, 4.58, 2.51), 1.65],
    ['bidwell-ramp', boxAt(office(25.09, 6.18), yaw, 12.47, 1.5), 1.61],
    ['bidwell-sign', boxAt(office(26.32, 8.04), yaw - 0.63, 2.05, 0.32), 1.55],
    ['office-portico', boxAt(court(27.06, -3), courtYaw + 0.824, 3.4, 2.21), 4.02],
  ],
  trees: [
    [...office(20.46, 12.04), 10.36, 7.71],
    [...farm(31.11, 2.22), 11.84, 9.76],
  ],
  walls: [
    ['hedge', [house(-2.8, 2.73), house(11.17, 2.73), house(11.53, 0.36)], 1.37, 2.96],
    ['gate', [house(11.17, 3.29), house(16.13, 3.29)], 0.17, 1.32],
    ['return', [house(16.13, 3.29), house(17.84, 3.29), house(17.84, 1.4)], 0.36, 1.96],
  ],
} satisfies PlacePlan
