import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// Mill Way looking west over the bridge. The footpath sign stands on
// the grass just west of w24992680, outside its clear walking width.
// https://www.geograph.org.uk/photo/7174370 (17 May 2022)
export const sign: Vec2 = [-1365.81, 3154.71]
const hedge: Vec2[] = [
  [-1367.3, 3149.2],
  [-1367, 3154.8],
  [-1367.9, 3155.04],
  [-1372.23, 3155.46],
  [-1372.42, 3150.16],
]

export default {
  bounds: [-1392, 3147, -1364, 3163],
  ways: ['w201277401'],
  walls: [
    ['footpath', hedge.slice(0, 3), 0.64, 2.48],
    ['drive', hedge.slice(2), 0.64, 1.98],
  ],
  solids: [['footpath-sign', post(sign, 0.092), 2.4]],
} satisfies PlacePlan
