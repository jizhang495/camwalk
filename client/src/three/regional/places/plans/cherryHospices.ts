import type { PlacePlan } from '../../places'
import { guards, type Yard } from '../../yardPlan'

// The low brick wall and the clipped hedge behind it cover the lower
// bay in the January 2025 view. Leave the path to the door on the left.
export const garden: Yard = {
  edges: [
    {
      kind: 'wall',
      line: [
        [1478.411, 1690.561],
        [1478.665, 1689.429],
        [1476.233, 1688.883],
      ],
      height: 0.724,
      depth: 0.213,
      tint: 'brick:#a27356',
      coping: 'stone:#a99072',
    },
    {
      kind: 'privet',
      line: [
        [1478.49, 1689.838],
        [1476.369, 1689.355],
      ],
      height: 2.32,
      depth: 0.675,
      tint: '#40562b',
    },
  ],
}

// Retain the mapped party walls, solids and private lane behind 52–58.
export default {
  homes: ['w172917615', 'w172917610', 'w172917596'],
  bounds: [1475, 1688, 1480, 1691],
  walls: guards(garden).walls,
  // Only the bay at 52 projects onto the pavement at ground level.
  solids: [
    [
      'bay-52',
      [
        [1475.408, 1692.336],
        [1475.963, 1691.727],
        [1477.94, 1692.171],
        [1478.181, 1692.959],
      ],
      5.6,
    ],
  ],
} satisfies PlacePlan
