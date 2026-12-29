import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'
import { at } from './milneCourt'

// From Walton Way, John Sutton, 5 August 2022.
// https://www.geograph.org.uk/photo/7246484
// Estimate heights from doors and lamp columns. Keep w1177264252 clear
// between the timber posts and each trunk on the planted side of the kerb.
// Stations follow milneCourt towards the SE, positive offsets to the NE.
export const avenueYaw = -0.66
export const lamps = [
  [144.6, 4.15, 4.38],
  [156.8, -7.66, 3.12],
]
export const posts = [
  [156.7, 4.2],
  [160.65, -3.8],
]

// Estimated from the cropped plate, the bollard and the kerb in 7246484.
export const waltonPlate = at(164.98, -7.84)
export const poles = [
  [160.59, -4.23, 3.02],
  [171.45, -6.21, 2.73],
]

// The near trees show dense, upright summer crowns. Use the Carpinus
// profile for that outline only. Species are uncertain. The four on the
// NE side stand well in front of the cycle path, at the edge of the grass.
export const nearTrees = [
  [135.6, 4.23, 5.95, 2.64],
  [142.7, 4.24, 5.78, 2.71],
  [150.55, 4.24, 5.55, 2.68],
  [157.65, 4.24, 5.96, 2.58],
]
type Tree = NonNullable<PlacePlan['trees']>[number]

export default {
  bounds: [-2076, -1938, -1984, -1864],
  trees: [
    [...at(101.6, 4.72), 5.84, 2.83],
    [...at(111.4, 4.73), 6.08, 3.26],
    ...nearTrees.map(([s, r, high, wide]): Tree => [...at(s, r), high, wide, 'Carpinus']),
    [...at(131.1, -5.61), 5.28, 2.92],
    [...at(139.6, -5.7), 5.62, 3.05],
    [...at(147.6, -5.55), 6.04, 3.12],
    [...at(157.1, -5.53), 5.17, 2.62, 'Carpinus'],
  ],
  solids: [
    ...[...lamps, ...posts, ...poles].map(([s, r, height], i): NonNullable<PlacePlan['solids']>[number] => {
      const width = height ? 0.17 : 0.23
      return ['column-' + i, plot(at(s, r), avenueYaw, width, width), height ?? 0.87]
    }),
    ['walton-way', plot(waltonPlate, avenueYaw, 0.07, 0.86), 1.04],
  ],
} satisfies PlacePlan
