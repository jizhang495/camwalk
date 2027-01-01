import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'
import { at } from './milneCourt'

// Both rows open straight onto the paving. Stay flush across the cycle
// track by Milne Avenue and the access lane through the bend.
const ways = ['w585442408']

// The lamp and plate share the narrow verge alongside Milne Avenue.
// Keep them away from the parallel cycleway and the drop into the lane.
// https://www.geograph.org.uk/photo/8247206
export const sign = at(98.4, 4.16)
export const column = at(97.42, 4.15)
export default {
  ways,
  unraised: ways,
  bounds: [-2049, -1948, -2029, -1925],
  solids: [
    ['plate', plot(sign, -0.66, 1.2, 0.094), 1.02],
    ['lamp', plot(column, -0.66, 0.17, 0.17), 4.03],
  ],
} satisfies PlacePlan
