import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

export const shrubs = [
  [2390.075, -1097.118, 1.802],
  [2396.29, -1098.798, 1.278],
  [2397.51, -1098.94, 1.481],
  [2398.84, -1099.38, 1.823],
]

// w1062471609. The hedge on the Barnwell Meadows side is broken at
// the approach from the Chisholm Trail. EA TL4555 and Geograph 7052722.
// Leave w126619801 and the existing Newmarket Road steps w951297731
// with their mapped surfaces and access. The new ramp goes indoors.
export default {
  bounds: [2388, -1122, 2417, -1085],
  trees: [
    [2394.63, -1113.76, 12.64, 7.31, 'Taxus'],
    [2402.16, -1120.26, 11.65, 6.52],
  ],
  solids: shrubs.map(([x, z, h], i) => ['shrub-' + i, plot([x, z], 0, h * 0.496, h * 0.41), h]),
  walls: [
    [
      'meadow-north',
      [
        [2414.69, -1115.57],
        [2415.11, -1108.38],
      ],
      1.12,
      1.83,
    ],
    [
      'meadow-south',
      [
        [2414.71, -1102.82],
        [2413.46, -1094.18],
        [2412.17, -1086.81],
      ],
      1.22,
      2.02,
    ],
  ],
} satisfies PlacePlan
