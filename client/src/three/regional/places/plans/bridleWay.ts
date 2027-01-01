import type { Vec2 } from '../../../../geo'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// David P Howard, April 2013, https://www.geograph.org.uk/photo/3424005
// Looking in from Coton Road, the nearer, dark-posted plate is on the
// left. The pale reverse on the right is also visible in October 2021.
// https://www.geograph.org.uk/photo/6982577
export const near: Vec2 = [-1954.17, 2494.79]
export const far: Vec2 = [-1963.27, 2491.64]
export const turn = Math.atan2(12.9, 15.6)
export const gardenTree: Vec2 = [-1960.6, 2502.3]
export const gardenFence: Vec2[] = [
  [-1964.39, 2492.41],
  [-1965.18, 2490.43],
]
export const hedgeHeights = [2.075, 1.71, 2.47, 1.76]
export const verges: Vec2[][] = [
  [
    [-1952.49, 2495.29],
    [-1957.55, 2498.74],
    [-1961.45, 2502.23],
  ],
  [
    [-1963.75, 2505.05],
    [-1964.2, 2505.18],
    [-1962.8, 2507.83],
  ],
  [
    gardenFence[0],
    [-1965.54, 2494.87],
    [-1967.02, 2496.78],
    [-1969.85, 2498.22],
    [-1972.35, 2499.48],
    [-1973.91, 2498.94],
  ],
  [
    [-1981.27, 2500.01],
    [-1987.18, 2502.46],
    [-1992.24, 2504.11],
  ],
]
export default {
  bounds: [-1994, 2489, -1951, 2510],
  ways: ['w4159734'],
  unraised: ['w4159734'],
  walls: [
    ...verges.map((v, i): [string, Vec2[], number, number] => ['privet-' + i, v, 1.26, hedgeHeights[i]]),
    ['pickets', gardenFence, 0.089, 1.21],
  ],
  solids: [
    ['near', boxAt(near, turn - Math.PI, 1.18, 0.096), 0.73],
    ['far', boxAt(far, turn + 0.18, 1.25, 0.096), 0.73],
  ],
  // Clear first returns along the two garden edges in the EA 1 m
  // composite. Diameters estimated from the individual crown extents.
  trees: [
    [...gardenTree, 7.24, 3.68],
    [-1973.7, 2508.9, 7.14, 3.12],
    [-1987.6, 2502.5, 6.58, 4.48],
  ],
} satisfies PlacePlan
