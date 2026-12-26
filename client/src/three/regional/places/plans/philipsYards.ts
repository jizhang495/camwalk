import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, type Yard } from '../../yardPlan'

// The open plot between 76 St Philip's Road and the corner of Hemingford Road: tarmac before the two
// garages and along the pavement, and the end of a garden behind boards. The Environment Agency 1 m
// height survey of 11 December 2019 shows it flat and open there, a boundary 12 m behind the road, one
// along the pavement further west, and a tree behind it. Its surface, the boards and the car are estimates.
const axis: Vec2[] = [
  [2179.8, 598.5],
  [2214.4, 609.9],
]
/** Metres from Hemingford Road along the street, then to the right, which is south. */
const at = (s: number, r: number): Vec2 => offset(axis, s, r)

export const yard: Yard = {
  paving: [
    { ring: [at(14.7, 4.3), at(29.4, 4.3), at(29.4, 5.9), at(22.4, 5.9), at(22.4, 12), at(14.7, 12)], finish: 'asphalt:#a19c93', y: -0.012 },
  ],
  edges: [
    { kind: 'board', line: [at(-1.5, 4.62), at(14.6, 4.62)], height: 1.65, tint: '#7f6d55' },
    { kind: 'board', line: [at(14.6, 4.7), at(14.6, 12.2)], height: 1.65, tint: '#7f6d55' },
    { kind: 'board', line: [at(14.65, 12.2), at(23.4, 12.2)], height: 1.65, tint: '#8a7558' },
  ],
  shrubs: [
    [...at(2.2, 6), 1.1, '#6d7f49'],
    [...at(6.1, 6.1), 1, '#5d7741'],
    [...at(12.2, 6), 0.9, '#7f8a4b'],
  ],
  cars: [parked(at(18.2, 8.2), at(18.2, 0), 4)],
}
export default {
  bounds: [2175, 600, 2209, 621],
  trees: [[...at(8.6, 12.4), 6.6, 5]],
  ...guards(yard),
} satisfies PlacePlan
