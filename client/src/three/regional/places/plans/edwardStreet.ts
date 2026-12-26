import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'
import { guards, type Yard } from '../../yardPlan'

// Edward Street and Upper Gwydir Street: kerbs along their real fronts, which stand 6.7 to 8.7 m
// apart, with the cars, bins, boards and posts between them. ../edwardStreet.ts draws it.
export const edward: Vec2[] = [
  [1387, -110.8],
  [1411.4, -111.2],
  [1471.8, -106.4],
]
export const gwydir: Vec2[] = [
  [1466.3, -52.9],
  [1471.8, -106.4],
]
/** Metres from St Matthew's Street, and to the right of the mapped line, which is the south side. */
export const on = wayFrame(edward)
/** Metres from Norfolk Street, and to the right, which is the east side. */
export const onGwydir = wayFrame(gwydir)

export const north: Edge = [
  [0, 2.95, 4.43],
  [6, 2.7, 4],
  [24.6, 2.6, 3.9],
  [26.2, 1.85, 2.9],
  [31, 1.87, 2.94],
  [36.9, 2.15, 3.24],
  [42, 2.3, 3.42],
  [51, 2.38, 3.48],
  [57, 2.6, 3.74],
  [67.5, 2.75, 3.94],
  [69, 2.6, 3.94],
  [72.4, 2.2, 3.3],
  [76.5, 2.28, 3.42],
  [85, 2.38, 3.5],
]
export const south: Edge = [
  [0, 2.95, 4.43],
  [5.8, 2.75, 3.86],
  [10.8, 2.85, 4],
  [13, 3, 4.4],
  [24, 3, 4.34],
  [28, 2.85, 4.05],
  [32, 2.7, 3.86],
  [37, 2.35, 3.78],
  [38, 2.2, 3.22],
  [43, 2.32, 3.42],
  [47, 2.42, 3.52],
  [54, 2.44, 3.54],
  [57, 2.55, 3.72],
  [62, 2.7, 3.88],
  [71.5, 2.8, 3.97],
  [73, 3, 4.36],
  [80, 3.2, 4.52],
  [85, 3.2, 4.52],
]
/** Upper Gwydir Street: the workshop on the left, the terrace on the right. */
export const west: Edge = [
  [0, 2.95, 4.43],
  [4.4, 3.2, 4.66],
  [15.5, 3.45, 4.86],
  [19.6, 3.2, 4.8],
  [20.2, 2.8, 3.97],
  [28, 2.95, 4.16],
  [38, 3.2, 4.44],
  [49, 3.5, 4.76],
  [53.8, 3.5, 4.76],
]
export const east: Edge = [
  [0, 2.95, 4.2],
  [3.8, 2, 3.07],
  [5, 2, 3.07],
  [6, 2.7, 4.35],
  [9.6, 2.7, 4.35],
  [12, 2.6, 3.76],
  [15, 2.45, 3.56],
  [28.4, 2.25, 3.32],
  [30, 2, 3.05],
  [45, 1.9, 2.94],
  [50, 1.72, 2.76],
  [53.8, 1.6, 2.66],
]
export const kerbs = {
  w3987029: { [-1]: north, 1: south },
  w3987028: { [-1]: west, 1: east },
}
export const mouths: Record<keyof typeof kerbs, Record<-1 | 1, Vec2[]>> = {
  w3987029: {
    [-1]: [[0, 4.6]],
    1: [
      [0, 4.6],
      [79.6, 85],
    ],
  },
  w3987028: {
    [-1]: [
      [0, 4.4],
      [49.4, 53.8],
    ],
    1: [[0, 3.8]],
  },
}
/** Double yellow lines: the north side of Edward Street and the east side of the other. */
export const lines = {
  w3987029: [
    [-1, 5, 84.4],
    [1, 5, 24],
  ],
  w3987028: [
    [1, 4.2, 53.2],
    [-1, 4.8, 12],
  ],
} satisfies Record<string, [side: -1 | 1, from: number, to: number][]>
export const bays = {
  w3987029: [[1, 27, 78]],
  w3987028: [[-1, 20.5, 48]],
} satisfies Record<string, [side: -1 | 1, from: number, to: number][]>

/** The row on the south side as in 2017, 2020 and 2025. Paints are illustrative, and each car keeps clear of the doors. */
export const cars = [
  ...kerbCars(on, kerbs.w3987029, [
    [1, 29.5, 5],
    [1, 38.9, 0],
    [1, 48.35, 3],
    [1, 56.7, 1],
    [1, 70, 6],
    [1, 75.2, 4],
  ]),
  ...kerbCars(onGwydir, kerbs.w3987028, [
    [-1, 23.4, 4],
    [-1, 34, 1],
    [-1, 39.6, 3],
  ]),
]
/** The only lamp, at the wall between 8 and 10, so that people pass before it. */
export const lamp = { at: on(47.05, 3.47).at, turn: on(47.05, 0).along }
/** Post with a parking plate before the workshop. */
export const sign = on(70.6, 3.9).at

/** Dark boards across the lane between 25 Edward Street and 11 Upper Gwydir Street. */
export const lane: Vec2[] = [
  [1472, -111.2],
  [1474.5, -111.3],
]
export const laneFloor: Vec2[] = [
  [1471.95, -109.95],
  [1472, -111.2],
  [1474.5, -111.3],
  [1474.7, -109.9],
  [1474.62, -108],
  [1474.45, -106.1],
  [1473.4, -106.2],
  [1471.8, -106.4],
  [1471.65, -108.75],
]
const boards = '#4d463e',
  fence = '#7f6c54'
/** Back corners of 1 to 10 Upper Gwydir Street, where the gardens of two homes meet. */
const parties: Vec2[] = [
  [1481.2, -102.6],
  [1480.8, -97.2],
  [1480.2, -90.6],
  [1479.9, -86.5],
  [1479.7, -81.5],
  [1479.2, -76.6],
  [1478.9, -72.3],
  [1478.6, -67.4],
  [1478.3, -64.4],
]
export const yard: Yard = {
  edges: [
    // Between 7 and 9, and between 19 and 21, a little behind the fronts.
    {
      kind: 'palings',
      line: [
        [1429.25, -114.9],
        [1430.45, -114.8],
      ],
      height: 1.8,
      tint: boards,
    },
    {
      kind: 'palings',
      line: [
        [1454.7, -113.2],
        [1458.45, -112.7],
      ],
      height: 1.8,
      tint: boards,
    },
    // The yard behind the corner of St Matthew's Street.
    {
      kind: 'board',
      line: [
        [1398.6, -106.9],
        [1409.1, -106.95],
      ],
      height: 1.8,
      tint: '#857059',
    },
    // The garden of the day centre, with a hedge before its fence.
    {
      kind: 'leaves',
      line: [
        [1403.6, -115.75],
        [1409, -115.9],
        [1413.6, -115.85],
      ],
      height: 1.5,
      tint: '#587a40',
      depth: 0.8,
    },
    // Yard behind 116 Norfolk Street, beside number 20.
    {
      kind: 'board',
      line: [onGwydir(15.7, -4.98).at, onGwydir(20, -4.98).at],
      height: 1.8,
      tint: '#7b6a55',
    },
    { kind: 'palings', line: lane, height: 1.75, tint: '#403c38' },
    // Gardens of Upper Gwydir Street behind the wings, and of 1 to 19 Vicarage Terrace. Their ends and the
    // trees there are in the height survey. The boards are estimates.
    ...parties.map(([x, z]) => ({
      kind: 'board' as const,
      line: [
        [x + 6.2, z + 0.37],
        [1491.6, z + (1491.6 - x) * 0.06],
      ] as Vec2[],
      height: 1.7,
      tint: fence,
    })),
    {
      kind: 'board',
      line: [
        [1491.7, -108.6],
        [1491.7, -57.8],
      ],
      height: 1.75,
      tint: fence,
    },
    {
      kind: 'board',
      line: [
        [1434.4, -131.6],
        [1484, -131.1],
      ],
      height: 1.8,
      tint: '#86745c',
    },
    {
      kind: 'board',
      line: [
        [1488, -131.1],
        [1511.6, -130.9],
      ],
      height: 1.8,
      tint: '#86745c',
    },
  ],
  bins: [
    [1455.7, -112.35, 0, '#2b3f6b'],
    [1456.5, -112.3, 0, '#3f5c3a'],
    [1473, -110.75, 0, '#3f5c3a'],
    [1473.75, -110.8, 0, '#2b3f6b'],
  ],
  shrubs: [
    [1413.6, -114.7, 0.7, '#5d7f45'],
    [1413.2, -117.2, 0.8, '#6f8a45'],
    [1449.5, -132.4, 1.2, '#6f8a45'],
    [1462, -130.2, 1.1, '#587a40'],
    [1468.5, -130, 1.4, '#4f7040'],
    [1505.2, -130, 1.1, '#5d7f45'],
    [1490.4, -106.4, 1.5, '#587a40'],
    [1490.2, -74.8, 1.1, '#6f8a45'],
    [1490.3, -69.6, 1.3, '#4f7040'],
  ],
}
const { walls, solids } = guards(yard)
const post = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1386, -134, 1512, -52],
  ways: ['w3987029', 'w3987028'],
  kerbs,
  // In the gardens, in the 2019 height survey.
  trees: [
    [1440.5, -82.6, 12.5, 8.5],
    [1443, -130.2, 6, 3.6],
    [1453.2, -129.9, 5.2, 3.2],
    [1473.4, -129.9, 4.2, 3],
    [1492.8, -92, 5.6, 3.4],
    [1493.4, -79.7, 6, 3.6],
    [1506, -90.7, 5, 3.4],
  ],
  walls,
  solids: [...solids, ...carSolids(cars), ['lamp', post(lamp.at, 0.07), 5], ['sign', post(sign, 0.05), 2.3]],
} satisfies PlacePlan
