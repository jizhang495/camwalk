import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The western bank of w100538566 is grazed up to the fringe. The eastern
// bank carries a denser belt of low willows above the reeds. Only the
// woody centres there impede a walker. Keep the near footpath clear.
export const sallows: Vec2[] = [
  [-1176.4, 2297.8],
  [-1176.2, 2311.9],
  [-1175.8, 2322.4],
]
export const bend: Vec2[] = [
  [-1175.8, 2322.4],
  [-1176.5, 2327],
  [-1173.8, 2334.6],
]
export const grove: Vec2[] = [
  [-1160.7, 2367.9],
  [-1161.4, 2385.1],
  [-1170.4, 2405],
  [-1180, 2415],
  [-1196.8, 2422.3],
]

export default {
  bounds: [-1204, 2293, -1156, 2427],
  ways: ['w25159819', 'w103994047', 'w103994027', 'w103994031', 'w34617657'],
  // Environment Agency 1 m first and last returns, TL4055, 2022. Estimate
  // the stems of the small willows and the crowns that overhang the bend.
  // Geograph 7565117 (11 August 2023) shows the opening over the near bank.
  trees: [
    [-1195.8, 2300.3, 6.9, 5.8, 'Salix'],
    [-1188.2, 2385.6, 5.4, 5.9, 'Salix'],
    [-1198.7, 2394.9, 6.1, 5.3, 'Salix'],
    [-1170.4, 2405, 15.9, 12.6, 'Salix'],
    [-1180, 2415, 16.2, 13.5, 'Salix'],
    [-1196.8, 2422.3, 15, 12.7, 'Salix'],
  ],
  walls: [
    ['sallows', sallows, 2.4, 3.7],
    ['bend', bend, 1.9, 2.1],
    ['grove', grove, 2.9, 3.8],
  ],
} satisfies PlacePlan
