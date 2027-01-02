import type { PlacePlan } from '../../places'
import { bushes, guards, parked, post, type Yard } from '../../yardPlan'

// View from opposite Nos 587 and 589, 30 July 2017.
// https://www.geograph.org.uk/photo/5480397. The entrance of No 585
// stays clear to the right of the cars. Keep both pavements open.
export const drives: Yard = {
  cars: [
    parked([2798.44, -966.98], [2799.31, -970.26], 6, 0.94),
    parked([2799.87, -972.17], [2798.99, -969.02], 0, 0.89),
  ],
  edges: [
    {
      kind: 'privet',
      line: [
        [2794.61, -965.43],
        [2796.62, -964.91],
      ],
      height: 2.03,
      depth: 1.14,
      tint: '#3c572e',
    },
    {
      kind: 'palings',
      line: [
        [2808.82, -961.8],
        [2816.4, -960.08],
      ],
      height: 1.02,
      tint: '#564137',
    },
    {
      kind: 'board',
      line: [
        [2804.49, -962.6],
        [2807.41, -973.25],
      ],
      height: 0.93,
      tint: '#52413a',
    },
  ],
  shrubs: [
    [2796.52, -970.19, 2.54, '#467331'],
    [2796.93, -972.83, 2.97, '#557142'],
    [2817.36, -972.1, 0.85, '#679345'],
    [2822.81, -970.31, 1.26, '#42602d'],
    [2822.47, -969.48, 1.34, '#45692f'],
    [2821.13, -968.35, 0.88, '#618037'],
    [2824.92, -968.85, 0.73, '#6d8139'],
    [2825.08, -963.67, 0.98, '#729448'],
  ],
}

export const trellis = [
  [2823.7, -967.95],
  [2824.94, -967.68],
] as const
const { walls, solids } = guards(drives)
export default {
  bounds: [2794, -976, 2827, -957],
  trees: [[2823.24, -955.13, 9.2, 6.62, 'Tilia']],
  walls,
  solids: [
    ...solids,
    ...bushes(drives),
    ...trellis.map(([x, z], i): NonNullable<PlacePlan['solids']>[number] => [
      'trellis-' + i,
      post([x, z], 0.06),
      1.8,
    ]),
  ],
} satisfies PlacePlan
