import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, type Yard } from '../../yardPlan'

// The yard between 300 Mill Road and 1 Cyprus Road. The Environment Agency 1 m height survey of
// 11 December 2019 shows open level ground 9 m wide behind the shop, then a store 2.3 to 3 m high that
// stands 12 m back, and a low wall before it. The mapped path beside No. 1 stays open.
// Estimates: the surface, the finish of the store and the wall, the plants and the van.
const axis: Vec2[] = [
  [2244.4, 768.5],
  [2200.7, 910.4],
]
/** Metres from Mill Road along the street, then to the right, which is west. The yard has minus signs. */
const at = (s: number, r: number): Vec2 => offset(axis, s, r)
/** Local +Z looks to Mill Road. */
const north = Math.atan2(axis[0][0] - axis[1][0], axis[0][1] - axis[1][1])

export const yard: Yard = {
  paving: [{ ring: [at(19.2, -4.3), at(29.2, -4.3), at(29.2, -20.4), at(19.2, -20.4)], finish: 'asphalt:#a5a097', y: -0.012 }],
  edges: [
    { kind: 'wall', line: [at(29.4, -4.75), at(34.1, -4.75)], height: 0.75, tint: 'gault:#a18c69', coping: 'gault:#8c7a58' },
    { kind: 'wall', line: [at(29.3, -4.75), at(29.3, -12)], height: 0.75, tint: 'gault:#a18c69', coping: 'gault:#8c7a58' },
    { kind: 'board', line: [at(34.2, -4.75), at(34.2, -12)], height: 1.2, tint: '#7d6c56' },
    { kind: 'board', line: [at(19.3, -20.5), at(29.4, -20.5)], height: 1.8, tint: '#7d6c56' },
  ],
  sheds: [{ at: at(31.8, -16.3), yaw: north, size: [8, 4.6, 2.3, 3], walls: 'gault:#8f7a5c', roof: 'slate:#63645f', door: '#4f5a52' }],
  shrubs: [
    [...at(30.9, -7.2), 0.95, '#6b7d47'],
    [...at(33, -9.5), 1.1, '#5d7741'],
    [...at(32.8, -6.1), 0.8, '#8c9a55'],
  ],
  cars: [parked(at(24.3, -14.8), at(24.3, 0), 0, 1.02)],
}
export default {
  bounds: [2237, 787, 2260, 807],
  ...guards(yard),
} satisfies PlacePlan
