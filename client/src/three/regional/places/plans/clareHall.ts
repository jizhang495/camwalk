import { boxAt, type Corners, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

type Vec2 = [number, number]
const cm = (n: number) => Math.round(n * 100) / 100
/** Metres east and then north from the south-west corner of Front Court. */
export const courtAt = (s: number, t: number): Vec2 => [
  cm(-1234 + 0.981 * s + 0.193 * t),
  cm(-82 + 0.193 * s - 0.981 * t),
]
export const birches = [
  [3, 3],
  [7.4, 3],
  [11.8, 3],
  [3, 6.8],
  [7.4, 6.8],
  [11.8, 6.8],
  [3, 10.6],
  [7.4, 10.6],
].map(([s, t]) => courtAt(s, t))

/** Side walls of the raised walk, interrupted by the steps w161481411. */
export const planters: Vec2[][] = [
  [
    [-1265.74, -88.23],
    [-1264.42, -94.5],
  ],
  [
    [-1266.01, -86.23],
    [-1267.32, -80.04],
  ],
]
// The rail on the south edge of the ramp runs beside the private w161481409.
export const ramp: Vec2[] = [
  [-1264.14, -94.82],
  [-1247.51, -91.32],
]
// East side of lawn w161481509. The EA first returns trace a wall parallel
// to this edge and a stepped return to the west. The arch meets w161481410.
const garden = ruler([
  [-1231.7, -59.2],
  [-1234.8, -45.2],
])
export const gardenArch = [garden.at(1.71, 0), garden.at(3.63, 0)]
export const gardenWalls: Vec2[][] = [
  [garden.at(0, 0), gardenArch[0]],
  [gardenArch[1], garden.at(garden.long, 0)],
  [garden.at(garden.long, 0), [-1239, -46.1]],
  [
    [-1239, -46.1],
    [-1239.5, -43.3],
  ],
  [
    [-1239.5, -43.3],
    [-1246.2, -44.7],
  ],
]
export const lamps: Vec2[] = [
  [-1259.6, -84.7],
  [-1267, -96.6],
  [-1246.6, -98.4],
  [-1238.9, -88.6],
  [-1221.5, -98.2],
  [-1213.6, -74.2],
]

// Garden elevations of w161481380 and w161481375. Keep the mapped turn
// of w161481501 clear between the end bench and the west side of the lounge.
export const rooms = ruler([
  [-1287.2, -66.1],
  [-1265.3, -61.6],
])
const lounge = ruler([
  [-1254.6, -67.5],
  [-1234.8, -63.6],
])
export const seats = [
  { at: rooms.at(23.29, 0.18), yaw: rooms.yaw(0) },
  { at: lounge.at(-0.43, -1.14), yaw: lounge.yaw(0) - Math.PI / 2 },
  ...[2.72, 9.44, 14.06, 17.66].map((u) => ({ at: lounge.at(u, 0.92), yaw: lounge.yaw(0) })),
]
// Short clipped shrubs beside the doors and the taller growth against the link.
export const bushes = [
  [0.78, 1.79, 0.72, 1.08, 1.1],
  [4.91, 6.48, 0.72, 1.08, 1.14],
  [19.02, 20.1, 0.72, 1.02, 1.11],
  [20.5, 22.03, -1.06, 1.5, 1.66],
  [25.61, 29.8, -0.59, 2.16, 3.05],
].map(([from, to, out, depth, height]) => ({
  line: [lounge.at(from, out), lounge.at(to, out)],
  depth,
  height,
}))

export default {
  bounds: [-1289, -101, -1202, -43],
  homes: ['w161481379'],
  ways: [
    'w161481501',
    'w161481503',
    'w161481409',
    'w161481458',
    'w161481411',
    'w161481389',
    'w161481467',
    'w161481485',
    'w161481444',
    'w161481410',
    'w161481420',
    'w161481407',
    'w161481394',
    'w161481400',
  ],
  // December 2019 survey. Keep the established garden stems. Estimate their crowns
  // from EA first returns above terrain, including the taller trees on the banks
  // east of the house. The birches of Front Court are estimates.
  trees: [
    ...birches.map(([x, z], i): [number, number, number, number, string] => [
      x,
      z,
      5.8 - (i % 3) * 0.21 + (i % 2) * 0.65,
      1.97,
      'Betula',
    ]),
    // Slender trees in the college gallery. EA returns on the east part
    // of w161481510 and the two lawns w161481511 and w161481517.
    [-1198.93, -81.15, 5.7, 2.43],
    [-1193.13, -88.88, 5.55, 2.51],
    [-1255.85, -79.77, 3.5, 2.43],
    [-1253.93, -88.97, 3.2, 2.78],
    // The smaller tree beside the rail appears in the later college view.
    [-1257.07, -92.47, 3.51, 2.36],
    [-1254.8, -117.5, 10.9, 5.5],
    [-1219.3, -117.5, 6.6, 5],
    [-1259.8, -116.8, 11.5, 7],
    [-1237.3, -114, 10.6, 6],
    [-1232.3, -114, 12.1, 5],
    [-1243.3, -112.9, 13.6, 7],
    [-1226.8, -110.5, 12.4, 5],
    [-1193.3, -74.5, 12.8, 6],
    [-1197.8, -67, 15.6, 7.8],
    [-1288.8, -52, 10.6, 9, 'Betula'],
    [-1218.8, -47, 16.4, 11.5],
    [-1241.8, -45.5, 6, 4.5, 'Cupressus'],
    [-1259.3, -42, 13.6, 9.5],
    [-1203.8, -39, 20.9, 9, 'Pinus'],
    [-1197.8, -39, 21, 12, 'Pinus'],
    [-1220.8, -38.5, 12.4, 6],
    [-1226.8, -38, 8.8, 5.5],
    [-1209.8, -37.9, 13.5, 8],
    [-1230.8, -35, 8.9, 7.5],
    [-1259.8, -33, 6.7, 7],
    [-1267.8, -32, 5.9, 6.5],
    [-1286.3, -30.5, 11.6, 12],
    // Separate crowns on w161481522, w161481540 and the west bank of
    // w161481509. Stem positions inferred within the planted areas.
    [-1183.75, -89.95, 13.2, 9.4],
    [-1190.75, -78.5, 13.2, 6.3],
    [-1201.4, -68.1, 14.5, 7.6],
    [-1203.5, -49.5, 23.1, 10.2],
    [-1282, -36.5, 15.4, 9.7],
  ],
  walls: [
    ...gardenWalls.map((line, i): [string, Vec2[], number, number] => ['garden-' + i, line, 0.34, 2.6]),
    ...planters.map((line, i): [string, Vec2[], number, number] => ['terrace-planter-' + i, line, 0.29, 0.4]),
    ['terrace-ramp', ramp, 0.23, 0.91],
    ...bushes.map(({ line, depth, height }, i): [string, Vec2[], number, number] => [
      'terrace-bush-' + i,
      line,
      depth,
      height,
    ]),
  ],
  solids: [
    ['terrace-lounge', boxAt(rooms.at(23.1, -2.75), rooms.yaw(0), 1.4, 4.9), 2.58],
    ...lamps.map((p, i): [string, Corners, number] => ['lamp-' + i, boxAt(p, 0, 0.2, 0.2), 1.1]),
    ...seats.map(({ at, yaw }, i): [string, Corners, number] => [
      'terrace-bench-' + i,
      boxAt(at, yaw, 1.64, 0.49),
      0.9,
    ]),
  ],
} satisfies PlacePlan
