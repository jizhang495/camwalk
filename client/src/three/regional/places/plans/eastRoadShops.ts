import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The car park on Adam and Eve Street with the yards behind East Road, the pavement
// before the shops from 182 East Road round the corner, and the tables of 44–45
// Burleigh Street. The car park, its 46 spaces and the tables are mapped in OpenStreetMap.

/** Metres along the car park from the back of the Tram Depot, then out from the buildings. */
export const park = (s: number, d: number): Vec2 => [1039.1 + 0.557 * s - 0.836 * d, -68 - 0.831 * s - 0.55 * d]
/** Turn of a car that stands with its nose to the street. */
export const parkYaw = Math.atan2(-0.836, -0.55)
/** Two rows of spaces with the drive between them. The way in from the street cuts the outer row. */
export const space = 2.5
export const rows: { from: number; count: number; d: [number, number] }[] = [
  { from: 1.2, count: 17, d: [0.1, 4.8] },
  { from: 0.8, count: 24, d: [9.2, 13.9] },
  { from: 69.5, count: 6, d: [9.2, 13.9] },
]
export const ground: Vec2[] = [
  park(-0.2, 0),
  park(-0.2, 14.2),
  [1066.7, -135.1],
  [1068.7, -139.2],
  [1069.1, -145.5],
  [1073.2, -147.1],
  [1075, -150.2],
  [1077.8, -148.7],
  [1090.2, -142],
  [1088.7, -139.3],
  [1097.7, -133.5],
  [1090.3, -123],
  [1089.4, -121.7],
  [1087.3, -115.7],
  [1091.2, -113.8],
  [1087.5, -105.2],
  [1090, -104],
  [1088.7, -101.6],
  [1078.6, -105.5],
  [1073.4, -95.8],
  [1082, -90.5],
  [1079.7, -86.9],
  [1059.1, -96.6],
]
/** Boards between the cars and the yards of 174 to 182 East Road. */
export const fence: Vec2[] = [[1059.3, -96.95], park(72, -0.15), [1090, -123.3]]
export const cars: { s: number; d: number; paint: number; out: boolean }[] = [
  ...[
    [1, 2, 1],
    [4, 4, 0],
    [5, 1, 1],
    [9, 3, 1],
    [13, 5, 0],
  ].map(([i, paint, out]) => ({ s: rows[0].from + (i + 0.5) * space, d: 2.55, paint, out: !!out })),
  ...[
    [2, 0, 1],
    [3, 3, 0],
    [7, 2, 1],
    [11, 4, 1],
    [16, 1, 0],
    [17, 5, 1],
    [21, 3, 1],
  ].map(([i, paint, out]) => ({ s: rows[1].from + (i + 0.5) * space, d: 11.45, paint, out: !!out })),
  { s: rows[2].from + 2.5 * space, d: 11.45, paint: 2, out: false },
]

/** From the walls of 182 East Road to the back of the mapped pavement, then into Burleigh Street. */
export const pavement: Vec2[] = [
  [1097.4, -97.1],
  [1087.8, -82.4],
  [1085.5, -78.8],
  [1086, -78.4],
  [1088.8, -81.9],
  [1099.2, -96.1],
  [1105.8, -105.9],
  [1110.7, -112.9],
  [1122.2, -128.5],
  [1129.7, -137.4],
  [1130.1, -139.2],
  [1127.9, -141],
  [1116.4, -151.3],
  [1115.3, -150],
  [1126.7, -139.5],
  [1119.4, -130.5],
  [1108.1, -114.5],
  [1103.7, -107.2],
]

/** Tables along the front of 44–45 Burleigh Street: metres from its left end, then out from it. */
export const terrace = (s: number, d: number): Vec2 => [
  1097.5 - 0.7285 * s + 0.685 * d,
  -167.1 - 0.685 * s - 0.7285 * d,
]
export const terraceYaw = Math.atan2(0.685, -0.7285)
export const tables: Vec2[] = [
  [3, 1.35],
  [5, 1.35],
  [7, 1.35],
]
export const screens: Vec2[][] = [
  [terrace(1.75, 0.35), terrace(1.75, 2)],
  [terrace(8.05, 0.35), terrace(8.05, 2)],
]

/** Along the front of 182 East Road, then out from it. */
const batim = (s: number, d: number): Vec2 => [
  1088 + 0.5442 * s + 0.839 * d,
  -82.5 - 0.839 * s + 0.5442 * d,
]

const block = (at: (s: number, d: number) => Vec2, s: number, d: number, w: number, deep: number) =>
  [
    at(s - w / 2, d - deep / 2),
    at(s + w / 2, d - deep / 2),
    at(s + w / 2, d + deep / 2),
    at(s - w / 2, d + deep / 2),
  ] as [Vec2, Vec2, Vec2, Vec2]

export default {
  bounds: [1027, -176, 1131, -67],
  // The mapped drive runs through the middle of the car park, which has no pavements.
  ways: ['w148827007', 'w148827009'],
  unraised: ['w148827007', 'w148827009'],
  walls: [
    ['yard-fence', fence, 0.12, 1.85],
    ...screens.map((line, i): [string, Vec2[], number, number] => ['screen-' + i, line, 0.08, 0.95]),
  ],
  solids: [
    // The brick trough below the last window of 182.
    ['trough', block(batim, 14.4, 0.17, 2.3, 0.36), 0.6],
    ...cars.map(({ s, d }, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'car-' + i,
      block(park, s, d, 1.8, 4.3),
      1.5,
    ]),
    ...tables.map(([s, d], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'table-' + i,
      block(terrace, s, d, 1.5, 0.7),
      0.8,
    ]),
  ],
} satisfies PlacePlan
