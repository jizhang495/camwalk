import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Iron railing before the allotments of Fairfax Road and beside 29:
// https://www.rightmove.co.uk/properties/147875567 (seen in 2026). It follows the edge of the
// allotments on the map and leaves the grass track open. Its course east of the track, where the
// height survey of 11 December 2019 shows a hedge, is an estimate, and so is every size. The two street
// trees come from the same survey. No source names the species.
export const high = 1.42
export const railings: [name: string, line: Vec2[]][] = [
  [
    'west',
    [
      [2162.3, 184.4],
      [2165.45, 202.5],
      [2178.3, 200.4],
    ],
  ],
  [
    'east',
    [
      [2185, 199.2],
      [2191.5, 198],
      [2208.4, 197.3],
      [2225.8, 200],
    ],
  ],
]
export default {
  bounds: [2160, 183, 2228, 204],
  // The kerbs of the map. Along the first 12 m, on the right, the planted island between the two
  // links to Ross Street takes the place of the pavement.
  kerbs: {
    w3959572: {
      [-1]: [
        [0, 2.95, 5.75],
        [146, 2.95, 5.75],
      ],
      1: [
        [0, 2.95, 3.1],
        [11.6, 2.95, 3.1],
        [12.6, 2.95, 5.75],
        [146, 2.95, 5.75],
      ],
    },
  },
  walls: railings.map(([name, line]) => [name, line, 0.12, high]),
  trees: [
    [2050, 230.4, 9, 7.5],
    [2106, 232, 10.5, 9],
  ],
} satisfies PlacePlan
