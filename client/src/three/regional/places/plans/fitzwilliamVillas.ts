import type { Vec2 } from '../../../../geo'
import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { guards, parked } from '../../yardPlan'
import { pair } from './fitzwilliamHomes'

// The wall returns along the east edge of the open forecourt. Keep the
// paired paths to w171045220 clear at 5.60, 8.66, 19.86 and 22.92 m.
export const villas = ruler([
  [971.7, 1539.3],
  [998.3, 1529],
])
const { at } = villas
export const boundary = 8.96
export const fronts: Vec2[] = [
  [-2.45, 4.32],
  [10.06, 18.52],
]
export const piers = fronts.flatMap((ends) => ends.map((s) => at(s, boundary)))
export const plant = at(-1.62, 3.78)
const yaw = villas.yaw(0)

// A compact car on the 2022 hardstanding, with a walking gap behind
// the canted bay. Its precise station and the make are unrecorded.
export const yard = {
  cars: [parked(pair.point([13.2, -3.1]), pair.point([16.8, -2.95]), 6, 0.91)],
}

export default {
  bounds: [948, 1540, 994, 1563],
  // EA first returns over the garden boundary reach 15 m at
  // [994.76, 1541.78] and 8–9 m farther east. The two stems are
  // estimated inside the gardens, clear of the paired door paths.
  trees: [
    [...at(21.4, 8.08), 14.9, 7.8, 'Betula'],
    [...at(28.38, 8.05), 8.3, 5.3],
  ],
  walls: [
    ['return', [at(-2.45, 3.43), piers[0]], 0.735, 1.76],
    ['west', [piers[0], piers[1]], 0.258, 1.49],
    ['east', [piers[2], piers[3]], 0.258, 1.49],
  ],
  solids: [
    ...guards(yard).solids,
    ...piers.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'pier-' + i,
      boxAt(p, yaw, 0.454, 0.454),
      1.748,
    ]),
    ['yucca', boxAt(plant, yaw, 0.27, 0.27), 2.51],
  ],
} satisfies PlacePlan
