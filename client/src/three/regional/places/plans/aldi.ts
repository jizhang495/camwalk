import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// Measure t northeast along Newmarket Road w834716398 and d back
// from that line towards the shop. Both coordinates are in metres.
const road: Vec2[] = [
  [2007.5, -794.9],
  [2089.8, -876.4],
]
export const at = (t: number, d: number) => offset(road, t, -d)
export const stands = [89.4, 90.5, 91.6]
export const shelter = 81.6
export const sign = 87.52
// Near the first-return sample at t85.4, d5.7. Keep a clear route at
// t85.2 and place the stem just behind the existing paved footway.
export const lamp = at(85.95, 6.05)
const [lx, lz] = lamp

// Front of the pylon is 6.68 m back, beyond the 5.01 m walk line.
export default {
  bounds: [2028, -886, 2075, -828],
  // EA 1 m first returns reach 17.1 and 10.7 m where the August 2026
  // view still shows crowns. Stem positions are estimates within the
  // long raised bed and the green edge just beyond the cycle stands.
  trees: [
    [...at(52.9, 7.6), 16.5, 13.2],
    [...at(94.2, 7.6), 10.7, 8.6],
  ],
  solids: [
    [
      'lamp',
      [
        [lx - 0.1, lz - 0.1],
        [lx - 0.1, lz + 0.1],
        [lx + 0.1, lz + 0.1],
        [lx + 0.1, lz - 0.1],
      ],
      3,
    ],
  ],
  walls: [
    ['bed', [at(46, 7.6), at(78.5, 7.6)], 1.34, 0.38],
    [
      'shelter',
      [at(shelter - 1.6, 7.23), at(shelter - 1.6, 8.08), at(shelter + 1.6, 8.08), at(shelter + 1.6, 7.23)],
      0.105,
      2.28,
    ],
    ['pylon', [at(sign, 6.68), at(sign, 8.02)], 0.45, 3.81],
    ...stands.map((t, i): [string, Vec2[], number, number] => [
      'stand' + i,
      [at(t, 6.9), at(t, 7.84)],
      0.1,
      0.79,
    ]),
  ],
} satisfies PlacePlan
