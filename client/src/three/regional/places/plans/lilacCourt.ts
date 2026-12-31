import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The lamp in the sales view of No 31 stands with the tree at the end of the
// walk. Set its foot in grass behind the footway, clear of the turning apron.
export const lamp: Vec2 = [2272.36, 2019.22]
const [x, z] = lamp

// End of the lock-ups. The timber screen returns into the closed end
// of the parking court, south of the mapped access road.
export const screen: Vec2[] = [
  [2256.92, 2026.55],
  [2263.65, 2028.27],
]

// Sparse pollards at the entrances to Nos 13–24 and 25–36 in the agents' photographs.
// Winter branch height and exact centres estimated. The broad crown at the southern end
// also appears on the 11 December 2019 surface. Keep the paths between the trunks open.
export default {
  bounds: [2256, 1912, 2303, 2034],
  walls: [['garage-screen', screen, 0.11, 1.85]],
  solids: [
    [
      'lamp',
      [
        [x - 0.08, z - 0.08],
        [x + 0.08, z - 0.08],
        [x + 0.08, z + 0.08],
        [x - 0.08, z + 0.08],
      ],
      6.4,
    ],
  ],
  trees: [
    [2295.06, 1937.81, 4.55, 3.05],
    [2293.64, 1943.23, 4.3, 2.6],
    [2288.74, 1960.52, 4.6, 2.45],
    [2287.6, 1964.98, 3.8, 2],
    [2283.7, 1978.69, 4.5, 2.35],
    [2282.27, 1984.11, 5, 2.6],
    [2278, 2005.83, 4.1, 2.2],
    [2273.14, 2019.3, 6.8, 4.45],
    [2270.7, 2026.8, 5.15, 3.7],
    [2254.51, 2029.45, 7.1, 5.7],
    [2251.45, 2028.19, 4.65, 4.1],
  ],
} satisfies PlacePlan
