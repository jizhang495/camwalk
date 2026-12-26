import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, type Yard } from '../../yardPlan'

// Between 86 St Philip's Road and the workshop behind Vinery Road: a drive to the sheds at the end of the
// gardens, and a garden behind boards. The Environment Agency 1 m height survey of 11 December 2019 shows
// the drive open and level, a boundary along the pavement with a break at the drive, and a small tree and
// bushes up to 3 m high behind it. Surface and boards are estimates.
// The red rose between the door and the bay of 91 St Philip's Road, across the street, is in
// https://www.geograph.org.uk/photo/6298548 (17 October 2019).
const axis: Vec2[] = [
  [2251.3, 620.8],
  [2321.5, 642.7],
]
/** Metres from Belgrave Road along the street, then to the right, which is south. */
const at = (s: number, r: number): Vec2 => offset(axis, s, r)

export const yard: Yard = {
  paving: [{ ring: [at(48.6, 4.3), at(55.2, 4.3), at(55.2, 21), at(48.6, 21)], finish: 'aggregate:#aca291', y: -0.012 }],
  edges: [
    { kind: 'board', line: [at(55.3, 4.62), at(64.1, 4.62)], height: 1.5, tint: '#7d6c56' },
    { kind: 'board', line: [at(55.3, 4.7), at(55.3, 21)], height: 1.6, tint: '#8a7558' },
    { kind: 'leaves', line: [at(57, 6), at(62.6, 5.9)], height: 2.3, depth: 1.5, tint: '#5f7743' },
  ],
}
const fences = guards(yard)
export const rose: Vec2 = [2308.05, 633.25]

export default {
  bounds: [2289, 631, 2313, 661],
  trees: [[...at(58.6, 7.9), 4.6, 3.2]],
  walls: fences.walls,
  solids: [
    ...fences.solids,
    [
      'rose',
      [
        [rose[0] - 0.2, rose[1] - 0.2],
        [rose[0] + 0.2, rose[1] - 0.2],
        [rose[0] + 0.2, rose[1] + 0.2],
        [rose[0] - 0.2, rose[1] + 0.2],
      ],
      2,
    ],
  ],
} satisfies PlacePlan
