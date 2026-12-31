import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// Cambridge FP 32, from South Green Road through to the meadows.
// Geograph 6892937 and 7077336. The broad first stretch is open.
export const vent: Vec2 = [-773.26, 1261.04]
export const lamp: Vec2 = [-780.4, 1266.2]
export const verge: Vec2[] = [
  [-785.7, 1267.6],
  [-781.7, 1264.8],
  [-777.8, 1262.6],
  [-775, 1261.28],
]
export const scrub: Vec2[] = [
  [-815.3, 1283.6],
  [-807.5, 1280.2],
  [-797.6, 1275.1],
  [-790.7, 1269.5],
  [-785.7, 1267.6],
]
export const opposite: Vec2[] = [
  [-794.8, 1284.1],
  [-801.5, 1288.3],
  [-811.9, 1296.5],
]

export default {
  bounds: [-818, 1259, -772, 1298],
  ways: ['w3997870'],
  solids: [
    ['vent', post(vent, 0.32), 9.34],
    ['lamp', post(lamp, 0.17), 5.62],
  ],
  walls: [
    ['regrowth', verge, 1.45, 1.38],
    ['woodland', scrub, 2.2, 3.16],
    ['verge', opposite, 1.6, 1.84],
  ],
  // EA TL4055, 1 m first and last returns. Estimate trunks beneath the
  // overlapping crowns. The two highest returns span the track. Keep
  // their trunks behind the scrub, one on each side of the opening.
  trees: [
    [-755.1, 1246.5, 9.69, 6.75],
    [-785.7, 1267.6, 4.5, 4.7],
    [-794.9, 1274.2, 7.6, 6.7],
    [-800.7, 1277.4, 12.8, 10.5],
    [-807.2, 1280.4, 14.3, 14.6, 'Fraxinus'],
    [-803.1, 1288.7, 14.7, 13.3],
  ],
} satisfies PlacePlan
