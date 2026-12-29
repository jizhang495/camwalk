import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// John Sutton, 29 May 2024, https://www.geograph.org.uk/photo/7784875
// Approximate centres on the grass, 2.88 and 2.93 m right of the
// Ridgeway centreline. The near column stands before Appleton Way.
export const nearLamp: Vec2 = [-2222.19, -1867.91]
export const farLamp: Vec2 = [-2210.64, -1845.56]

export default {
  ways: ['w501347161', 'w527047168', 'w1463200877'],
  bounds: [-2235, -1889, -2208, -1839],
  solids: [
    ['north', post(nearLamp, 0.15), 5.25],
    ['south', post(farLamp, 0.15), 5.25],
  ],
} satisfies PlacePlan
