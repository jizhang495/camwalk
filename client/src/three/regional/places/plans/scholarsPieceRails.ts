import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Scholars' Piece, John Sutton, 22 February 2022, geograph.org.uk/photo/7102775.
// A pair of rails at the edge of the open meadow on each side of the view.
// Approximate stations from the pictured post spacing, the eastern bank
// of w488941127 and the wooded rise w26272924. The middle stays open.
export const rails: Vec2[][] = [
  [
    [-358.1, -61.2],
    [-350.55, -61.2],
    [-343.12, -61.46],
  ],
  [
    [-343.8, -31.08],
    [-342.64, -26.52],
    [-337.4, -24.88],
  ],
]

export default {
  bounds: [-395, -70, -336, -21],
  walls: rails.map((line, i) => ['timber-' + i, line, 0.14, 1.02]),
} satisfies PlacePlan
