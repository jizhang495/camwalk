import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'

// Sturton Street from Hooper Street to Sleaford Street: kerbs, yellow lines and
// parked cars. ../sturtonWest.ts draws them and the climbers on the west side.
//
// The mapped line runs up to 1.5 m off the middle between the fronts, and 71 to
// 89 stand 2.8 to 3.6 m from it, where the usual kerb would be. So both kerbs
// follow the fronts here, about 1.1 to 1.3 m in front of them. That is the width
// of the pavements in the photographs named in the street file w1113762766.ts.
const points: Vec2[] = [
  [1576.5, 310.1],
  [1580.3, 268.4],
  [1586.1, 216.7],
  [1592.1, 167.8],
  [1574.3, 60.2],
]
/** Metres from Hooper Street and to the right of the mapped line, which is the east side. */
export const on = wayFrame(points)

export const west: Edge = [
  [0, 3.1, 4.9],
  [3.4, 3.6, 5.68],
  [7, 4, 5.66],
  [23, 3.98, 5.5],
  [33, 3.9, 5.36],
  [38.9, 3.3, 5.2],
  [39.4, 3.24, 4.4],
  [44, 2.8, 4.1],
  [49, 2.6, 3.78],
  [57, 2.65, 3.92],
  [60, 2.8, 4.12],
  [93.8, 2.8, 4.06],
  [112, 2.8, 4.02],
  [124, 2.45, 4.02],
  [124.2, 2.42, 3.52],
  [133, 2.4, 3.62],
  [141, 2.65, 4.16],
  [145, 2.78, 4.4],
  [152, 2.65, 4],
  [160, 2.42, 3.72],
  [169, 2.12, 3.42],
  [177, 1.86, 3.15],
  [187, 1.7, 2.86],
  [187.4, 1.72, 3.72],
  [192, 1.95, 3.72],
  [196, 2.12, 3.72],
  [201, 2.25, 3.62],
  [206, 2.1, 3.36],
  [220.4, 1.95, 3.15],
  [224, 2.4, 4.42],
  [231, 2.6, 4.34],
  [235, 2.45, 3.72],
  [247, 2.6, 3.72],
  [252.3, 2.5, 3.6],
]
export const east: Edge = [
  [0, 0.7, 1.55],
  [4.6, 0.55, 1.55],
  [10, 0.6, 1.62],
  [18, 0.75, 1.96],
  [24.3, 1.1, 2.26],
  [24.6, 1.14, 4.06],
  [28.4, 1.36, 4.16],
  [28.7, 1.38, 2.6],
  [38, 1.62, 2.82],
  [56, 1.8, 2.95],
  [70, 1.95, 3.14],
  [75, 2.35, 3.8],
  [80, 2.95, 4.43],
  [173, 2.95, 4.43],
  [177, 2.6, 3.76],
  [181, 2.42, 3.54],
  [185, 2.45, 3.66],
  [193, 2.62, 3.82],
  [201, 2.8, 4.18],
  [211, 2.92, 4.4],
  [221, 2.95, 4.48],
  [240, 2.95, 4.66],
  [247.9, 2.95, 4.56],
  [252.3, 2.95, 4.43],
]

/**
 * Reaches with cars at the kerb: up to the yard and south of Kerridge Close on the west side, then on the
 * east. The height survey of 2019 has the first row 2.3 to 4 m from the mapped line.
 */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [-1, 8, 34],
  [-1, 61, 89],
  [1, 102, 173],
  [1, 189, 243],
]
/** Double yellow lines on the other side of the street. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [1, 7, 88],
  [-1, 98, 252.2],
]
// Where the cars stand, their paint and their number are illustrative.
export const cars = kerbCars(on, { [-1]: west, 1: east }, [
  // Between the front doors, which each keep an open way to the street.
  [-1, 16.2, 5],
  [-1, 24.4, 2],
  [-1, 64, 1],
  [-1, 78, 3],
  [1, 104.3, 0],
  [1, 111.5, 4],
  [1, 128, 2],
  [1, 137.5, 6],
  [1, 146.5, 1],
  [1, 151.8, 5],
  [1, 160.5, 3],
  [1, 197, 2],
  [1, 204.3, 6],
  [1, 215.4, 1],
  [1, 228.7, 4],
  [1, 236.6, 3],
])

/**
 * Garden walls of 5 and 6 Oswald Terrace, which stand inside the mapped pavement of the next
 * part of the street. Along the front of each home and out from it, then the opening.
 */
export const gardens: { home: string; gate: Vec2; walls: [Vec2, Vec2][] }[] = [
  {
    home: 'w1493382959',
    gate: [0.45, 1.45],
    walls: [
      [
        [1.48, -0.9],
        [4.29, -0.89],
      ],
    ],
  },
  {
    home: 'w134271461',
    gate: [2.73, 3.89],
    walls: [
      [
        [0.05, -0.89],
        [2.7, -0.83],
      ],
      [
        [3.92, -0.81],
        [4.63, -0.79],
      ],
    ],
  },
]

/** Short walls out from the fronts: between the doors of 35 and 37, and beside the covered way of 39. */
export const between = [
  { home: 'w827854969', at: 4.93, out: 1.2 },
  { home: 'w827854971', at: 3.92, out: 1.42 },
]
// The left end of each front on the map, as in homePlan.ts, and the way along it.
const fronts: [at: Vec2, along: Vec2][] = [
  [
    [1580.9, 216],
    [0.1015, -0.9948],
  ],
  [
    [1581.9, 206.2],
    [0.1241, -0.9923],
  ],
]

export default {
  bounds: [1567, 49, 1598, 312],
  ways: ['w1113762766'],
  // The young tree in front of 35.
  trees: [[...on(97.4, -4.68).at, 4.6, 2.3]],
  // The same three walls on the map.
  walls: [
    [
      'wall-5',
      [
        [1570.214, 57.98],
        [1569.69, 55.22],
      ],
      0.2,
      0.95,
    ],
    [
      'wall-6',
      [
        [1569.67, 55.104],
        [1569.175, 52.5],
      ],
      0.2,
      0.95,
    ],
    [
      'end-6',
      [
        [1568.955, 51.3],
        [1568.818, 50.603],
      ],
      0.2,
      0.95,
    ],
    ...between.map(({ home, at, out }, i): [string, Vec2[], number, number] => {
      const [[x, z], [dx, dz]] = fronts[i]
      const point = (v: number): Vec2 => [x + dx * at - dz * v, z + dz * at + dx * v]
      return [home + '-between', [point(0.05), point(out)], 0.26, 0.9]
    }),
  ],
  solids: [
    ...carSolids(cars),
    // The low front beside The Petersfield, in blocks/w37800469.ts, closes a gap of the map.
    [
      'yard-2',
      [
        [1595.1, 308],
        [1599.33, 308.4],
        [1599.35, 308.16],
        [1595.12, 307.76],
      ],
      2.8,
    ],
  ],
} satisfies PlacePlan
