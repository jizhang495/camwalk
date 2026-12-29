import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Windsor Road. Environment Agency 1 m first and last returns above
// the terrain, TL4060, flight P_10771, 11 December 2019.
// https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
// https://environment.data.gov.uk/dataset/13787b9a-26a4-4775-8523-806d13af58fc
// The broadest return stands on the playing-field side beyond the cycle
// link. Use the clusters for approximate heights and spacing, with stems
// estimated in the clear grass between drives. Allow 0.6–1.2 m of growth
// since 2019 for four small trees beside the walks. Spread and survival of
// individual trees are uncertain. April 2026 views in ../windsorVerges.ts.
export const walkTrees: Vec2[] = [
  [-832.8, -2092.32],
  [-819.78, -2078.54],
]
export default {
  ways: ['w4076085', 'w1113776313', 'w1204501395', 'w136841242'],
  trees: [
    // Western end to the cycle link
    [-848.05, -2121.13, 9.8, 6.4],
    // Two stems on the walk side of the grass, looking north-west in
    // https://www.geograph.org.uk/photo/3378980 (11 March 2013).
    // Keep the survey stations and crowns. The offsets are estimates.
    [...walkTrees[0], 7.1, 6.1],
    [...walkTrees[1], 5.2, 3.5],
    [-811.88, -2083.01, 4.8, 3.6],
    [-806.04, -2066.42, 6.3, 4.6],
    [-793.54, -2053.33, 6.4, 4.6],
    [-784.81, -2054.45, 5.5, 4.1],
    [-783.26, -2042.41, 9, 6.5],
    [-760.64, -2029, 7.3, 5.5],
    [-758.64, -2016.55, 5.2, 4.1],
    [-747.01, -2014.64, 8.4, 5.9],
    [-749.72, -2007.1, 8.1, 6.3],
    // Cycle link towards Oxford Road
    [-726.51, -1985.9, 13.6, 9.3],
    [-710.01, -1980.47, 5.5, 3.9],
    [-714.77, -1975.19, 5.3, 3.1],
    [-700.29, -1961.97, 8.2, 6.9],
    [-681.63, -1954.52, 6.6, 5.3],
    [-675.39, -1939.19, 5.6, 3.7],
    [-661.19, -1926.19, 9.4, 7.2],
    [-640.77, -1917.26, 5.5, 4.2],
  ],
} satisfies PlacePlan
