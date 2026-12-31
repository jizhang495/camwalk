import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// w82623473. Metres along the glazed return, then out into w82623474.
export const roomYaw = Math.atan2(10.3, -0.7)
const c = Math.cos(roomYaw),
  s = Math.sin(roomYaw)
export const roomAt = (x: number, z: number): Vec2 => [-1434.45 + x * c + z * s, 2942.95 - x * s + z * c]

// Only the middle leaves of the screen open. The walk ends at the
// partition, clear of the servery and the exit on the car park side.
export const orchardRoom = [
  6,
  7,
  ...roomAt(-0.38, -0.025),
  ...roomAt(-0.38, -0.18),
  ...roomAt(-2.57, -0.18),
  ...roomAt(-2.57, -4.74),
  ...roomAt(4.55, -4.74),
  ...roomAt(4.55, -0.18),
  ...roomAt(1.38, -0.18),
  ...roomAt(1.38, -0.025),
]

export const dining: Vec2[] = [
  [-1.61, -1.7],
  [-1.61, -3.64],
  [3.37, -1.65],
]

// Mark Percy, May 2023, geograph.org.uk/photo/7495218. Square dark
// tables, green canvas deckchairs and a few upright folding chairs.
// Keep the gravel walk w27430424 and its turn to Mill Way clear.
type Seat = { x: number; z: number; yaw: number; upright?: boolean; printed?: boolean }
type Group = [x: number, z: number, yaw: number, seats: number | Seat[], upright?: boolean]
// The photographer looked east at low level. A deckchair stands
// apart from the three seats around a table a little farther down.
const lawn: Seat[] = [
  { x: -1413.7, z: 2921.219, yaw: -1.34, printed: true },
  { x: -1410.93, z: 2921.77, yaw: 1.58, upright: true },
  { x: -1410.96, z: 2922.74, yaw: -1.33 },
  { x: -1409.21, z: 2921.52, yaw: -1.77, upright: true, printed: true },
]
export const tables: Group[] = [
  [-1431.32, 2945.53, -0.12, 4, true],
  [-1430.38, 2940.02, 0.04, 3, true],
  [-1432.1, 2934.2, -0.28, 4],
  [-1423.84, 2937.54, 0.26, 3],
  [-1423.98, 2927.73, -0.08, 4],
  [-1433.63, 2925.58, -0.47, 3],
  [-1434.24, 2918.18, 0.36, 4],
  [-1423.02, 2917.85, -0.21, 2],
  [-1417.56, 2931.97, 0.35, 4],
  [-1415.88, 2942.46, -0.18, 3],
  [-1406.24, 2939.13, 0.44, 2],
  [-1408.55, 2924.45, 0.2, 4],
  [-1416.82, 2916.21, -0.68, 3],
  [-1421.8, 2907.43, 0.53, 4],
  [-1436.14, 2909.1, 0.23, 3],
  [-1426.03, 2896.38, -0.44, 4],
  [-1414.47, 2898.03, 0.62, 2],
  [-1410.1, 2921.82, -0.05, lawn],
  [-1401.82, 2919.99, 0.11, 3],
  [-1398.81, 2927.19, -0.12, 3],
]

export function chairs([x, z, yaw, n, upright]: Group): Seat[] {
  if (Array.isArray(n)) return n
  return [0, 2, 1, 3].slice(0, n).map((side, i) => {
    const a = yaw + (side * Math.PI) / 2,
      d = (upright ? 0.78 : 0.99) + i * 0.04
    return { x: x - d * Math.sin(a), z: z - d * Math.cos(a), yaw: a + (i % 2 ? 0.15 : -0.08), upright }
  })
}

type Solid = NonNullable<PlacePlan['solids']>[number]
const solids: Solid[] = [
  ['settee', plot(roomAt(3.07, -4.24), roomYaw, 2.12, 0.83), 0.92],
  ['dresser', plot(roomAt(0.02, -4.45), roomYaw, 1.62, 0.46), 1.74],
  ['coffee', plot(roomAt(3.07, -3.26), roomYaw, 1.02, 0.58), 0.46],
  ...dining.map(([x, z], i): Solid => ['dining-' + i, plot(roomAt(x, z), roomYaw, 0.86, 1.82), 0.88]),
]
tables.forEach((group, i) => {
  const [x, z, yaw] = group
  solids.push(['table-' + i, plot([x, z], yaw, 0.78, 0.78), 0.71])
  chairs(group).forEach(({ x, z, yaw, upright }, j) =>
    solids.push(['chair-' + i + '-' + j, plot([x, z], yaw, 0.56, upright ? 0.5 : 0.93), upright ? 0.9 : 1.03])
  )
})

// Tree positions estimated from the path views and the taller groups
// on the 1 m EA last returns. The fruit trees stand low over the seats.
export const apples: Vec2[] = [
  [-1426.72, 2930.14],
  [-1431.18, 2938.33],
  [-1425.54, 2940.63],
  [-1425.04, 2934.69],
  [-1432.84, 2929.7],
  [-1432.25, 2922.18],
  [-1422.22, 2922.44],
  [-1433.52, 2913.17],
  [-1427.23, 2912.47],
  [-1427.97, 2904.4],
  [-1434.68, 2902.7],
  [-1436.36, 2896.35],
  [-1419.12, 2927.28],
  [-1415.53, 2935.42],
  [-1418.95, 2939.47],
  [-1419.53, 2945.04],
  [-1410.62, 2943.75],
  [-1402.37, 2937.25],
  [-1407.46, 2934.33],
  [-1403.75, 2929.34],
  [-1412.02, 2929.24],
  [-1405.84, 2919.23],
  [-1420.48, 2921.63],
  [-1411.53, 2912.41],
  [-1417.02, 2906.52],
  [-1424.32, 2903.27],
  [-1419.81, 2895.48],
  [-1429.38, 2890.38],
  [-1438.25, 2890.34],
  [-1437.41, 2882.28],
  [-1423.32, 2884.53],
  [-1426.54, 2876.38],
  [-1439.7, 2926.84],
  [-1437.42, 2934.85],
  [-1439.55, 2916.82],
  [-1440.6, 2904.1],
  [-1428.34, 2880.43],
  [-1402.9, 2915.08],
  [-1399.8, 2924.75],
]

// The photograph looking east shows a bank of foliage beyond the
// last groups of deckchairs. End it well north of the gate to Mill Way.
export const belt: Vec2[] = [
  [-1388.16, 2901.67],
  [-1390.71, 2912.4],
  [-1391.8, 2923.5],
  [-1393.6, 2933.7],
  [-1396.1, 2943.6],
]

export default {
  bounds: [-1446, 2868, -1385, 2953],
  solids,
  walls: [['belt', belt, 1.4, 1.78]],
  trees: [
    ...apples.map(([x, z], i): [number, number, number, number, string] => [
      x,
      z,
      5.5 + (i % 4) * 0.49,
      5.97 + (i % 3) * 0.65,
      'Malus',
    ]),
    [-1410.9, 2876.4, 11.3, 9.7],
    [-1400.1, 2885.42, 9.5, 7.1],
    [-1394.85, 2890.25, 6.5, 5.1],
    [-1403.07, 2932.44, 6.32, 6.1],
    [-1403.33, 2944.79, 7.5, 5.36],
    [-1390.57, 2908.58, 8.1, 7.5],
    [-1392.75, 2917.67, 7.8, 8.65],
    [-1394.38, 2924.33, 9.13, 9.8],
    [-1395.21, 2931.57, 8.56, 8.76],
    [-1396.64, 2940.21, 8.1, 8.4],
  ],
} satisfies PlacePlan
