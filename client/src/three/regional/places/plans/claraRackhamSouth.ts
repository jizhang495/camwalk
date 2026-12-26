import type { Vec2 } from '../../../../geo'
import { solids, type Front, type Garden, type Parked } from '../../claraFrontsPlan'
import type { PlacePlan } from '../../places'

// The two arms of Clara Rackham Street south of the park, with the fronts of 59 to 93.
export const fronts: Front[] = [
  ['59', 1966.79, 255.13, 1961.8, 254.0, 'L'],
  ['61', 1961.8, 254.0, 1956.31, 252.82, 'R'],
  ['63', 1954.18, 252.24, 1949.0, 251.0, 'L'],
  ['65', 1949.0, 251.0, 1943.62, 249.77, 'R'],
  ['67', 1941.59, 248.89, 1936.2, 247.7, 'L'],
  ['69', 1936.2, 247.7, 1930.81, 246.58, 'R'],
  ['71', 1929.58, 246.74, 1924.3, 245.5, 'L'],
  ['73', 1904.6, 237.9, 1899.12, 236.73, 'R'],
  ['75', 1895.25, 235.85, 1889.6, 235.0, 'L'],
  ['77', 1889.6, 235.0, 1883.96, 233.87, 'R'],
  ['79', 1882.78, 233.66, 1877.2, 232.5, 'L'],
  ['81', 1877.2, 232.5, 1871.57, 231.15, 'R'],
  ['83', 1869.59, 230.54, 1864.0, 229.4, 'L'],
  ['85', 1864.0, 229.4, 1858.42, 228.15, 'R'],
  ['87', 1856.94, 227.46, 1851.4, 226.0, 'L'],
  ['89', 1851.4, 226.0, 1846.2, 224.7, 'R'],
  ['91', 1845.2, 224.7, 1839.6, 223.4, 'L'],
  ['93', 1839.6, 223.4, 1834.0, 222.16, 'R'],
]
export const lamps: Vec2[] = [
  [1956.6, 245.9],
  [1931.3, 240.9],
  [1883.8, 232.1],
  [1858.0, 226.1],
]
/** The houses with a shed, and the depth of their gardens from the front. */
export const gardens = fronts.slice(8).map((f): Garden => [f, 16.5])
/** Clear of the doors. */
export const parked: Parked[] = [
  [fronts[1], 1.5, 4],
  [fronts[2], 4.2, 1],
  [fronts[5], 1.4, 0],
]

export default {
  bounds: [1831, 216, 1971, 258],
  ways: ['w1104934246', 'w1188674320'],
  unraised: ['w1104934246', 'w1188674320'],
  solids: solids(fronts, [], lamps, gardens, parked),
} satisfies PlacePlan
