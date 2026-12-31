import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, post, type Yard } from '../../yardPlan'

// The same origin as w95211355. Metres along Ascham Road towards Milton
// Road, then inwards from the mapped line. Neither road surfacing nor
// the library and flats' access restrictions change.
const front: Vec2[] = [
  [770.1, -1582.5],
  [790.1, -1557.4],
]
export const at = (s: number, d: number) => offset(front, s, -d)
export const angle = -Math.atan2(25.1, 20)

// Smb1001, 31 October 2021. Two open gaps, a smaller one at the
// north-west end of the new building and the brick piers of the library.
// https://commons.wikimedia.org/wiki/File:Milton_Road_Library,_Cambridge.jpg
export const piers = [at(21.78, -2.2), at(24.42, -2.2)]
export const iron = [
  [at(1, -2.34), at(5.29, -2.29)],
  [at(7.04, -2.27), at(14.16, -2.21)],
  [at(15.7, -2.2), at(21.78, -2.2)],
  [at(24.42, -2.2), at(32, -1.83), at(42, -1.66)],
  [at(31.42, 11.67), at(34.49, 11.67), at(34.49, 10.02), at(42, 10.02)],
]
// Reading garden, NEC Cultural Placemaking Strategy (2020), p136.
// The seats face the lawn and the path separates them from the doors.
export const seats = [
  { point: at(35.27, 9.13), yaw: angle + Math.PI / 2 },
  { point: at(37.67, 9.49), yaw: angle },
]
export const lamp = at(35.18, -4.32)
export const garden = {
  edges: [
    { kind: 'hedge', line: [at(15.88, -1.85), at(21.45, -1.85)], height: 0.89, depth: 0.55, tint: '#4a6a32' },
    { kind: 'hedge', line: [at(24.79, -1.86), at(31.12, -1.55)], height: 0.79, depth: 0.47, tint: '#3f5b2f' },
    { kind: 'board', line: [at(34.55, 12.87), at(42, 12.87)], height: 1.71, tint: '#87664c' },
  ],
  shrubs: [
    [...at(3.21, 0.37), 1.27, '#487033'],
    [...at(4.29, 0.46), 1.39, '#435c2e'],
    [...at(36.38, 12.06), 1.07, '#597237'],
    [...at(37.36, 12.16), 0.89, '#455934'],
    [...at(41.13, 11.96), 1.24, '#486331'],
  ],
} satisfies Yard

export default {
  bounds: [767, -1586, 807, -1547],
  // The recently pollarded tree in 2019 has leafed out by 2021. EA
  // first returns near the Ascham Road gate reach 6.1 m above grade.
  // The small standard at the corner of the lawn is a planting estimate.
  trees: [
    [...at(13.05, -1.43), 7.2, 7.48],
    [...at(33.27, -0.94), 4.2, 2.22],
  ],
  walls: [
    ...iron.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rail-' + i, line, 0.06, 1.43]),
    ...guards(garden).walls,
  ],
  solids: [
    ['west-pier', plot(piers[0], angle, 0.44, 0.44), 1.706],
    ['east-pier', plot(piers[1], angle, 0.44, 0.44), 1.706],
    ...seats.map(({ point, yaw }, i): NonNullable<PlacePlan['solids']>[number] => [
      'bench-' + i,
      plot(point, yaw, 1.6, 0.48),
      0.89,
    ]),
    ['light', post(lamp, 0.17), 4.76],
  ],
} satisfies PlacePlan
