import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// Homerton College sports ground, Mr Ignavy, 17 April 2022.
// https://www.geograph.org.uk/photo/7172048
// Estimate the enclosure from the two gables of w915481010 and the edge
// of grass w1436200879. Keep both ends open and the return behind the
// raised walks on Harrison Drive w4235898 and its spur w915481009.
export const screen: Vec2[] = [
  [1004.28, 2109.52],
  [1012.8, 2101.4],
  [1023.36, 2102.6],
]
export const rails: Vec2[] = [
  screen[2],
  [1029.04, 2105.4],
  [1030.25, 2108.12],
  [1035.39, 2113.96],
  [1036.26, 2116.2],
]
export const lamps: Vec2[] = [
  [1028.37, 2105.41],
  [1034.56, 2113.5],
]

export default {
  bounds: [979, 2074, 1037, 2124],
  walls: [
    ['screen', screen, 0.1, 2.04],
    ['rail', rails, 0.075, 2.08],
  ],
  solids: lamps.map((p, i) => ['lamp-' + i, post(p, 0.15), 3.65]),
  // EA composite 1 m first returns. A 16.28 m crown over the near edge
  // of w1444552244 and a second row behind the south gable. Stem centres
  // and crown widths estimated. Keep the painted field clear.
  trees: [
    [1006.35, 2111.32, 16.3, 10.6],
    [986.6, 2115.6, 17.4, 11.4],
    [990, 2109.5, 16.8, 11.6],
    [991.3, 2103.5, 15.45, 11.3],
    [990.7, 2097.4, 16, 11.4],
    [991.4, 2091, 15.3, 11.2],
    [989.5, 2085.2, 14.6, 10.2],
    [992.1, 2081.3, 11.7, 9.1],
  ],
} satisfies PlacePlan
