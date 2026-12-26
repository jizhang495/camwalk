import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'
import { plot, post } from '../../yardPlan'

// Adam and Eve Street from Warkworth Street to Burleigh Street, Dover Street, and the end of John Street
// round its planted island. The mapped lines run 1.2 to 3 m from several fronts, so the roads have their
// own kerbs, as in narrowStreets.ts. Seen in:
//   https://www.geograph.org.uk/photo/6766239 (1 March 2021), cars on the north-west side, double yellow
//     lines before Garden Court and the triangular sign
//   https://www.geograph.org.uk/photo/6588923, the same bays from the north, and the lamp at the wall
//   https://www.geograph.org.uk/photo/7784233 (28 May 2024), pavement and bollards at the Tram Depot
//   https://www.geograph.org.uk/photo/6003609 (29 August 2018), kerbs of Dover Street and the sign at its corner
//   https://www.geograph.org.uk/photo/7783953 (28 May 2024), blocks round the island
// Kerbs, single cars and most lamps are estimates. OpenStreetMap has the bench of w770073322.
type Side = -1 | 1
type Sides = Record<Side, Edge>
export const adam = 'w770073322',
  park = 'w147495400',
  dover = 'w3986849',
  john = 'w3986839',
  cycle = 'w3986840'
const lines: Record<string, Vec2[]> = {
  [adam]: [
    [1022.5, -64.3],
    [1017.4, -63.7],
    [1012.5, -61.2],
    [1001.2, -45.9],
    [978.7, -13.5],
    [960.6, 15.7],
  ],
  [park]: [
    [1064.4, -148],
    [1063.9, -140.5],
    [1059.6, -131.5],
    [1047.4, -113.3],
    [1024.2, -75.6],
    [1025.2, -70.5],
    [1024.6, -67.5],
    [1022.5, -64.3],
  ],
  [dover]: [
    [1022.5, -64.3],
    [1064.6, -39],
  ],
  [cycle]: [
    [1025.2, -70.5],
    [1016.7, -78.4],
  ],
}
/** Metres along a way and to the right of its mapped line. */
export const on = (way: string) => wayFrame(lines[way])
const at = (way: string, s: number, r: number) => on(way)(s, r).at

export const kerbs: Record<string, Sides> = {
  // From Dover Street to Warkworth Street. Adam & Eve Court and Garden Court are on the left.
  [adam]: {
    [-1]: [
      [0, 3.1, 4.4],
      [5.1, 2.4, 3.7],
      [8.4, 1.88, 3.7],
      [8.9, 1.81, 4.25],
      [10, 1.71, 4],
      [12.9, 1.49, 3.75],
      [13.3, 1.46, 2.9],
      // As far as the front, which leads away from the mapped line
      [15, 1.33, 2.8],
      [20, 1.6, 3.02],
      [29.7, 2.35, 3.8],
      [46.6, 2.95, 4.66],
      [47, 2.95, 4.43],
      [54, 2.95, 4.43],
      [60.5, 4.2, 5.45],
      [92, 4.3, 5.5],
      [98, 3.6, 5],
      [103.5, 2.95, 4.43],
    ],
    1: [
      [0, 2.6, 2.74],
      [5.1, 2.35, 2.49],
      [9, 2.2, 2.5],
      [12.4, 1.95, 2.3],
      [14.1, 1.95, 2.3],
      [15.6, 2.6, 4.43],
      [25, 2.95, 4.43],
      [73.8, 2.95, 4.43],
      [75, 2.95, 4.75],
      [87, 2.95, 4.75],
      [88, 2.95, 4.55],
      [103.5, 2.95, 4.43],
    ],
  },
  // From Burleigh Street to the corner of Dover Street. The car park is on the left.
  [park]: {
    [-1]: [
      [0, 3.45, 4.85],
      [12, 3.45, 4.85],
      [27, 3.25, 4.6],
      [40, 3.2, 4.5],
      [75, 1.95, 3.1],
      [82, 1.35, 2.42],
      [84, 1.6, 2.75],
      [89, 2.4, 3.6],
      [95.8, 2.5, 3.8],
    ],
    1: [
      [0, 3.45, 4.93],
      [31.5, 3.45, 4.93],
      [32.5, 3.1, 4.55],
      [39.4, 2.9, 4.2],
      [44, 3.45, 4.93],
      [74, 3.45, 4.93],
      [84, 2.8, 4.1],
      [86, 2.7, 2.84],
      [95.8, 2.6, 2.74],
    ],
  },
  // From Adam and Eve Street to East Road. The Tram Depot is on the left.
  [dover]: {
    [-1]: [
      [0, 2.5, 3.8],
      [6, 2.2, 3.5],
      [12.8, 1.62, 2.86],
      [23.2, 1.58, 2.8],
      [24.2, 1.75, 3.15],
      [30, 2.3, 4],
      [34, 2.8, 4.45],
      [41, 3.1, 4.5],
      [44, 3.4, 4.95],
      [49.1, 3.55, 5.03],
    ],
    1: [
      [0, 3.1, 4.4],
      [6, 3.3, 4.65],
      [17.6, 3.3, 4.65],
      [21.4, 2.9, 4.18],
      [40, 2.95, 4.22],
      [41.6, 3.2, 4.9],
      [49.1, 3.55, 5.03],
    ],
  },
  // The end of John Street lies level with the blocks round the island.
  [john]: {
    [-1]: [
      [0, 0.12, 0.14],
      [8, 0.12, 0.14],
    ],
    1: [
      [0, 2.7, 2.72],
      [8, 2.7, 2.72],
    ],
  },
}
type Spans = Record<string, Record<Side, Vec2[]>>
export const mouths: Spans = {
  [adam]: {
    [-1]: [[99.4, 103.5]],
    1: [
      [0, 4.6],
      [26.75, 32.6],
      [64.8, 73.4],
      [98.9, 103.5],
    ],
  },
  [park]: {
    [-1]: [
      [0, 3.8],
      [13, 19.4],
      [91.9, 95.8],
    ],
    1: [
      [0, 3.8],
      [35.2, 43.8],
      [84.4, 88.4],
      [91.9, 95.8],
    ],
  },
  [dover]: {
    [-1]: [
      [0, 4.8],
      [44.6, 49.1],
    ],
    1: [[44.6, 49.1]],
  },
  [john]: { [-1]: [[0, 8]], 1: [[0, 8]] },
}
/** Dropped kerbs: the parking bay under Garden Court and the yard of the Tram Depot. */
export const drives: Spans = {
  [adam]: { [-1]: [[62.8, 68]], 1: [] },
  [dover]: { [-1]: [[24.8, 29.2]], 1: [] },
}
export const yellow: Record<string, [side: Side, from: number, to: number][]> = {
  [adam]: [
    [-1, 1, 62.4],
    [-1, 68.4, 99],
    [1, 15.8, 25],
    [1, 34.4, 47.4],
    [1, 74, 77.4],
  ],
  [park]: [
    [-1, 20, 91.4],
    [1, 4.4, 34.6],
    [1, 44.4, 84],
    [1, 88.8, 91.6],
  ],
  [dover]: [
    [-1, 5.2, 24.4],
    [-1, 29.6, 44.2],
    [1, 1, 44.2],
  ],
}
export const bays: [side: Side, from: number, to: number][] = [
  [1, 48, 63.6],
  [1, 78, 97.6],
]
export const cars = kerbCars(on(adam), kerbs[adam], [
  [1, 50.6, 4],
  [1, 55.8, 1],
  [1, 61, 3],
  [1, 81.4, 2],
  [1, 86.7, 0],
  [1, 92.2, 5],
])

/** Blocks of the cycleway from the edge of the road to the setts of John Street. */
export const cycleBlocks: Vec2[] = [at(cycle, 3.4, -1.3), at(cycle, 3.4, 1.4), at(cycle, 11.4, 1.4), at(cycle, 11.4, -1.3)]
/** Tarmac between the back of the pavement and the walls: the garden of Garden Court and the depot corner. */
export const strips: Vec2[][] = [
  [at(adam, 74.7, -4.75), at(adam, 74.7, -8), at(adam, 94.6, -8.4), at(adam, 94.6, -4.8)],
  [at(adam, 19.5, 4.3), at(adam, 25, 4.3), at(adam, 25, 5.4), at(adam, 19.5, 5.4)],
]
/** Tarmac under the junction, which shows between the kerbs of the four roads. */
export const junction: Vec2[] = [
  [1008.6, -59.2],
  [1012.4, -63.6],
  [1017.9, -67],
  [1023.4, -76.4],
  [1027.2, -76.2],
  [1035.2, -60.2],
  [1026, -58],
  [1015, -56.4],
]
/** Corner between the car park, the back of the depot and Dover Street, with its tree and bollards. */
export const corner: Vec2[] = [
  [1026.9, -76.2],
  [1039.2, -68.05],
  [1035.25, -60.2],
  [1032.2, -61.9],
  [1028.9, -64.4],
  [1028, -69.9],
]
export const bollards: Vec2[] = [
  [1034.6, -62.3],
  [1033.2, -63.4],
  [1031.9, -64.6],
  [1028.7, -73.3],
  [1027.6, -74.2],
]
/** The small green at Burleigh Street. OpenStreetMap has its bench, the survey of 2019 its trees and bushes. */
export const greenBench: { at: Vec2; yaw: number } = { at: [1052.3, -143.8], yaw: 1.25 }
export const greenShrubs: [x: number, z: number, size: number, tint: string][] = [
  [1048.8, -134.7, 1.3, '#5d7f45'],
  [1049.7, -136.8, 1.5, '#4f7038'],
  [1050.6, -139, 1.25, '#6f8a45'],
  [1051.4, -141.2, 1.4, '#58783f'],
  [1053.7, -146.7, 1.6, '#4f7038'],
  [1054.6, -148.9, 1.35, '#5d7f45'],
]
const seat = on(adam)(20.7, 4.95)
/** Bench on the open ground beside the wall of 16 John Street, turned to the street. */
export const bench = { at: seat.at, yaw: Math.atan2(seat.along[1], -seat.along[0]) }
/** Lamp columns at the back of the pavement: the arm reaches over the road. */
export const lamps = (
  [
    [adam, 22.6, 4.3],
    [adam, 82, 4.6],
    [park, 28, 4.78],
    [park, 62, 4.78],
    [dover, 11.6, 4.9],
  ] as const
).map(([way, s, r]) => {
  const { at, along } = on(way)(s, r)
  return { at, yaw: Math.atan2(along[1], -along[0]) }
})
/** Triangular sign in the pavement of the bays, and the sign of the parking zone at the corner of East Road. */
export const warning = { at: at(adam, 76.6, 4.5), yaw: Math.atan2(-0.53, 0.85) }
export const zone = { at: at(dover, 41.4, -4.75), yaw: Math.atan2(0.857, 0.514) }

export default {
  bounds: [956, -153, 1070, 19],
  ways: [adam, park, dover, john, cycle],
  kerbs: { [adam]: kerbs[adam], [park]: kerbs[park], [dover]: kerbs[dover] },
  trees: [
    // Heights and places from the survey of 2019: the tree behind the depot, then those south of Garden Court.
    [1031.4, -71.3, 6.6, 5.6],
    [985.8, -1.7, 6.8, 5],
    [1001.6, 6, 4.4, 4.4],
    [1009.6, -4, 4.2, 4.2],
    [1059.4, -145, 6.3, 4.4],
    [1052.4, -133.4, 4, 3.4],
  ],
  solids: [
    ...carSolids(cars),
    ...bollards.map((p, i): [string, ReturnType<typeof post>, number] => ['bollard-' + i, post(p), 1]),
    ...lamps.map((p, i): [string, ReturnType<typeof post>, number] => ['lamp-' + i, post(p.at, 0.17), 6]),
    ['warning', post(warning.at, 0.1), 2.6],
    ['zone', post(zone.at, 0.1), 2.6],
    ['bench', benchRing(), 0.9],
    ['green-bench', plot(greenBench.at, greenBench.yaw, 1.7, 0.6), 0.9],
    ...greenShrubs.map(([x, z, size], i): [string, ReturnType<typeof post>, number] => ['green-shrub-' + i, post([x, z], size * 0.75), size * 0.9]),
  ],
} satisfies PlacePlan

function benchRing(): ReturnType<typeof post> {
  const { at: o, along: u } = seat
  const p = (a: number, b: number): Vec2 => [o[0] + u[0] * a - u[1] * b, o[1] + u[1] * a + u[0] * b]
  return [p(-0.85, -0.3), p(0.85, -0.3), p(0.85, 0.3), p(-0.85, 0.3)]
}
