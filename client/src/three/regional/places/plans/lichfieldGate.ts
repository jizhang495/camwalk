import type { PlacePlan } from '../../places'
import type { Yard } from '../../yardPlan'
import { frontGuards } from '../../lichfieldFrontsPlan'

// The way in to 117, 119 and 121 Lichfield Road, which stand end on to the road behind their
// hedges. The Environment Agency survey of 11 December 2019 shows open ground from the pavement
// to each door, dense hedges about 2.3 m high beside it and a row of small trees to the west.
// What the paths are made of, their width and the kinds of the plants are estimates. No
// photograph shows this ground.
export const yard: Yard = {
  paving: [
    {
      // From the pavement between the trees and the hedges
      ring: [
        [2270.2, 1602.9],
        [2271.6, 1603.4],
        [2271.6, 1593.6],
        [2273, 1589.8],
        [2271.9, 1589.2],
        [2270.2, 1593.3],
      ],
      finish: 'flags:#b7b1a4',
      y: 0.006,
    },
    {
      // To the door of 117
      ring: [
        [2271.9, 1589.2],
        [2273, 1589.8],
        [2275.7, 1586.6],
        [2274.7, 1585.9],
      ],
      finish: 'flags:#b7b1a4',
      y: 0.006,
    },
    {
      // To the door of 119
      ring: [
        [2271.6, 1592.8],
        [2271.6, 1594],
        [2277.9, 1592.5],
        [2277.4, 1591.5],
      ],
      finish: 'flags:#b7b1a4',
      y: 0.006,
    },
    {
      // To the door of 121, from the pavement
      ring: [
        [2280, 1605.6],
        [2281.3, 1606],
        [2281.4, 1597.8],
        [2280.4, 1597.7],
      ],
      finish: 'flags:#b7b1a4',
      y: 0.006,
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [
        [2268.7, 1587.4],
        [2273.1, 1586.6],
      ],
      height: 2.2,
      tint: '#5f7d3f',
      depth: 1.2,
    },
    {
      kind: 'leaves',
      line: [
        [2274, 1597.4],
        [2277.4, 1597.3],
      ],
      height: 2.3,
      tint: '#56743a',
      depth: 2.4,
    },
  ],
  shrubs: [
    [2273.6, 1590.9, 2, '#6f8a45'],
    [2272.2, 1601, 1.1, '#7f9061'],
    [2276, 1600.4, 1.7, '#5d7f45'],
    [2278.5, 1597.3, 2, '#56743a'],
  ],
}
const { walls, solids } = frontGuards(yard)

export default {
  bounds: [2268, 1585, 2282, 1607],
  trees: [
    [2266, 1590.3, 8.5, 4],
    [2268.6, 1592.8, 6.3, 3.4],
    [2267.5, 1595.2, 5.7, 2.4],
    [2268.1, 1598.2, 3.4, 2.4],
  ],
  walls,
  solids,
} satisfies PlacePlan
