import type { Vec2 } from '../../../../geo'
import { boxAt, type Corners } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Ibberson w1054171495, p2 to p3. +V faces the lawn w148114094.
// Estimate the two groups of seats from Smb1001, 20 April 2022.
// https://commons.wikimedia.org/wiki/File:Ibberson_Building,_Homerton_College,_Cambridge.jpg
export const yaw = Math.atan2(6.2, 19.3)
export const at = frameAt([1187.3, 2020.9], yaw)
export const seats = [
  { p: at(-0.48, -4.12), angle: yaw - Math.PI / 2, width: 1.76 },
  { p: at(16.02, 0.68), angle: yaw, width: 1.82 },
  { p: at(18.8, 0.68), angle: yaw, width: 1.82 },
  // The backs follow the front of the seating court, facing the hall.
  ...[0, 1, 2].map((i) => ({
    p: at(10.63 + 2.37 * i, 7.6 + 0.29 * i),
    angle: yaw + Math.PI - Math.atan2(0.29, 2.37),
    width: 1.83,
  })),
]
export const pots: Vec2[] = [at(14.67, 0.85), at(17.42, 0.8), at(20.18, 0.9), at(16.87, 8.17)]
export const beds: Vec2[][] = [
  [at(1.69, 4.94), at(4.22, 5.67), at(6.28, 5.99), at(7.24, 7.43), at(8.74, 7.55)],
  [at(17.59, 4.51), at(20.65, 4.58), at(23.15, 4.7)],
]

// w148114003 crosses the whole terrace. Leave that through route,
// w148114046 west of the hall and all three door axes unobstructed.
export default {
  bounds: [1181, 2010, 1215, 2043],
  solids: [
    ...seats.map(({ p, angle, width }, i): [string, Corners, number] => [
      'bench-' + i,
      boxAt(p, angle, width, 0.56),
      i === 0 ? 0.44 : 0.96,
    ]),
    ...pots.map((p, i): [string, Corners, number] => ['pot-' + i, boxAt(p, yaw, 0.6, 0.6), 0.56]),
  ],
  walls: [
    ...beds.map((line, i): [string, Vec2[], number, number] => ['bed-' + i, line, 0.91, 1.16]),
    ['border', [at(2.05, 7.57), at(9.03, 8.1)], 0.52, 0.55],
  ],
} satisfies PlacePlan
