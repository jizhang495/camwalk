import type { PlacePlan } from '../../places'
import { waterEdges, type Reach } from '../../brooksideBanks'
import { link, steps } from '../../brooksideWalls'

type Vec2 = [number, number]
/** Middle of the road from Bateman Street to Pemberton Terrace. */
const road: Vec2[] = [
  [371.9, 1001.2],
  [362.4, 901.4],
  [352.6, 790],
]
/** Point beside the road at a map Z, by metres east of its middle. */
export const beside = (z: number, out: number): Vec2 => {
  const [a, b] = z > road[1][1] ? [road[0], road[1]] : [road[1], road[2]]
  return [+(a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + out).toFixed(2), z]
}
/** Iron railings between the road and the brook, with a gap at the footpath. */
export const west: Vec2[][] = [
  [beside(985, -3.5), beside(904, -3.5)],
  [beside(899.4, -3.5), beside(794, -3.5)],
]
/** Railings before the fronts, each run between two sets of steps. */
export const east: [from: number, to: number][] = [
  [811, 813.65],
  [816.4, 828.65],
  [833.55, 841.1],
  [843.35, 847.3],
  [849.55, 853.55],
  [855.8, 860.35],
  [862.6, 867.2],
  [869.45, 874],
  [876.25, 880.8],
  [883.1, 887.3],
  [891.4, 902.6],
  [936, 944.4],
  [949.4, 957],
  [961.6, 966.4],
  [969.4, 977.6],
]
export const gate = 5
// The short garden rail stops clear of No. 5's flight and the side passage.
export const schoolRail = [beside(925.5, gate), beside(932.55, gate)]
// The two 1851 bridges at Pemberton Terrace and midway along Brookside
// are w23799056 and w23799054. Carry the water just under their edges.
// The wider reach south of the second bridge narrows by the cycleway.
// Widths, bank heights and the last bend towards Bateman Street are estimates.
// https://historicengland.org.uk/listing/the-list/list-entry/1067752
// https://historicengland.org.uk/listing/the-list/list-entry/1126074
export const brook: Reach[] = [
  [
    [342.6, 791.4, 1.65, 0],
    [342.45, 793.5, 1.7, 0.16],
    [341.6, 797, 1.7, 0.21],
    [341.9, 830, 1.85, 0.15],
    [341.8, 870, 1.65, 0.23],
    [341.5, 897.5, 1.7, 0.19],
    [341.5, 901.27, 1.7, 0],
  ],
  [
    // Meet the outer stone sill of the 1.64 m footbridge. The water
    // under the deck used to close the crossing to the routing grid.
    [341.7, 902.9, 1.7, 0],
    [341.4, 905.5, 1.9, 0.17],
    [342, 915, 2.15, 0.2],
    [342, 918.9, 3.25, 0.21],
    [342.25, 923.4, 3.4, 0.21],
    [342.4, 929.1, 3.22, 0.18],
    [342.72, 933, 2.5, 0.2],
    [343.08, 937, 1.72, 0.18],
    [343.38, 941.7, 1.62, 0.16],
    [343.55, 950, 1.72, 0.13],
    [343.7, 956.5, 1.65, 0.15],
    [343.2, 969.5, 1.9, 0.2],
    [343.2, 986.5, 1.68, 0.19],
    [345.4, 992.8, 1.59, 0.2],
    [345.7, 995.6, 1.48, 0.16],
  ],
]

// Last section before the conduit turns under Bateman Street.
export const outlet: Vec2 = [345.7, 995.76]
export default {
  bounds: [339, 791, 377, 997],
  homes: ['w159706921', 'w159706925', 'w159706922', 'w159706919', 'w159706926', 'w159706918', 'w532902196'],
  trees: [
    [346.4, 986, 20.5, 10],
    [346.6, 970, 19, 9],
    [346.2, 950, 20.5, 10],
    [346, 936.5, 17.5, 8],
    [346.3, 921.5, 14, 7],
    [345.2, 910.5, 11.5, 6],
    [354, 970, 12.5, 6],
    [355.5, 953, 9, 5],
    // EA canopy over the lawn. The exact stem within the crown is estimated.
    [357.3, 937.75, 21.3, 16.6],
    [344.6, 815, 19, 9],
    [348, 805.5, 16.5, 7.5],
    [347.6, 824, 13, 6],
    [350.6, 861, 7, 4.5],
    [345.6, 880, 6.5, 4],
  ],
  walls: [
    [
      'headwall',
      [
        [outlet[0] - 1.33, outlet[1]],
        [outlet[0] + 1.33, outlet[1]],
      ],
      0.36,
      0.64,
    ],
    ['school-rail', schoolRail, 0.1, 1.35],
    ...west.map((line, i): [string, Vec2[], number, number] => ['west-' + i, line, 0.12, 1.2]),
    ...east.map(([a, b], i): [string, Vec2[], number, number] => [
      'front-' + i,
      [beside(a, gate), beside(b, gate)],
      0.12,
      1.1,
    ]),
  ],
  solids: [link, ...steps, ...waterEdges(brook)],
} satisfies PlacePlan
