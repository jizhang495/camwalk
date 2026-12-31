import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Follow the northern and far banks of w174194834. The open arc
// opposite the reeds stays clear. https://www.geograph.org.uk/photo/1045583
export const margins: Vec2[][] = [
  [
    [-6.93, 1917.04],
    [8.35, 1922.17],
    [24.62, 1927.69],
    [32.74, 1930.67],
  ],
  [
    [32.74, 1930.67],
    [32.78, 1934.52],
    [29.88, 1937.6],
  ],
]
export const rail: Vec2[] = [
  [63.28, 1951.47],
  [61.39, 1959.85],
  [65.45, 1963.22],
]
export const border: Vec2[] = [
  [-1.25, 1916.84],
  [18.21, 1921.1],
  [33.62, 1922.39],
  [46.31, 1925.22],
  [62.13, 1928.97],
]

export default {
  bounds: [-10, 1905, 95, 1973],
  // Approximate positions from local maxima of the EA TL4055 1 m
  // composite. Offset stems on the northern bank away from the water.
  // The lower crowns and hedge depths are estimated from both views.
  trees: [
    [2.72, 1913.16, 7.4, 6.09],
    [12.68, 1912.22, 9.44, 8.32],
    [21.69, 1913.51, 5.02, 6.04],
    [33.58, 1915.79, 10.16, 8.23],
    [39.48, 1920.04, 6.51, 6.17],
    [47.41, 1923.24, 10.55, 8.54],
    [56.33, 1925.47, 6.71, 6.18],
    [63.38, 1924.71, 4.73, 5.11],
    [64.68, 1948.83, 4.41, 3.99],
    [92.13, 1967.57, 7.12, 5.23],
  ],
  // The low rail is estimated along the line of the green, leaving
  // room for the mapped path round the clubhouse to the south.
  walls: [
    ['rail', rail, 0.113, 0.691],
    ['edge', border, 2.41, 3.17],
  ],
} satisfies PlacePlan
