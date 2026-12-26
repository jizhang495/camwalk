import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { solidShrub } from '../../solidSpans'

// The land behind the west side of Gwydir Street: tarmac, parked cars and the
// notice board of the Enterprise Centre, the wall of Mill Road Cemetery and the
// garden trees on both sides of the street. ../gwydirYards.ts draws it.
//
// Trees, wall and the row of cars come from the heights that the Environment
// Agency surveyed in 2019, on a grid of one metre. The two trees at the
// street are on photographs: https://www.geograph.org.uk/photo/8292949
// (9 April 2026) and https://www.geograph.org.uk/photo/858071 (24 June 2008).
type Corners = [Vec2, Vec2, Vec2, Vec2]
type Tree = NonNullable<PlacePlan['trees']>[number]

/** Tarmac outside the yard that ../../../blocks/w134420139.ts draws. The last two are an estimate. */
export const tarmac: Vec2[][] = [
  // Both sides of the lane from the street to the gates.
  [
    [1456.35, 36.5],
    [1452.2, 32.1],
    [1455.6, 31.1],
    [1468.8, 29.7],
    [1475.5, 28.5],
    [1479.7, 28],
    [1480.4, 31.6],
    [1480.7, 36.8],
    [1473.4, 38.4],
    [1468.3, 39.6],
    [1467.7, 42.2],
    [1456.6, 43.6],
    [1455.2, 42.1],
    [1454.1, 37],
  ],
  // North yard, between the long range and the offices.
  [
    [1434.5, 20.6],
    [1433.4, 30.5],
    [1420.9, 29],
    [1421.4, 26.9],
    [1423.1, 9],
    [1423.9, 1.8],
    [1436, -2.3],
    [1448, -3.4],
    [1449, 6],
    [1443.8, 6],
    [1439.1, 6.8],
    [1440, 11.9],
    [1434.8, 12.8],
    [1436.2, 20.8],
  ],
  // South of the small building.
  [
    [1444.2, 44.4],
    [1455.2, 42.1],
    [1456.6, 43.6],
    [1455.5, 47],
    [1453, 52],
    [1457, 60],
    [1457.6, 68.5],
    [1450, 69],
    [1441, 66.5],
    [1439.7, 63],
    [1440.6, 55],
    [1443.2, 55.3],
  ],
]

/** Yellow brick wall of the cemetery, open where a path passes through. */
export const wall = { deep: 0.34, high: 1.5 }
export const walls: Vec2[][] = [
  [
    [1426.4, -27],
    [1420.3, 25.4],
  ],
  [
    [1424, 64.2],
    [1459.2, 72.8],
    [1441.3, 173.3],
  ],
  [
    [1440.7, 176.7],
    [1413.3, 287.1],
  ],
]

/** Back fences of Nos. 17a and 19, in line with those that the kit gives their neighbours. */
export const fences: Vec2[][] = [
  [
    [1467.2, 25.1],
    [1456.1, 27.6],
    [1453.95, 17.6],
  ],
  [
    [1464.7, 20.7],
    [1455, 22.8],
  ],
]

export type Parked = { at: Vec2; towards: Vec2; paint: number; scale: number }
const south: Vec2 = [0.2, 0.98],
  north: Vec2 = [-0.2, -0.98]
export const cars: Parked[] = [
  // Nose to the lane beside the lean-to: https://www.geograph.org.uk/photo/6353800 has a white van here.
  { at: [1458, 39.5], towards: north, paint: 0, scale: 1 },
  { at: [1460.4, 39.05], towards: south, paint: 4, scale: 0.942 },
  { at: [1462.8, 38.6], towards: south, paint: 6, scale: 1 },
  { at: [1465.2, 38.15], towards: north, paint: 3, scale: 1 },
  // Along the wall of the cemetery.
  { at: [1425.4, 5.6], towards: [0.993, 0.115], paint: 5, scale: 0.942 },
  { at: [1425.1, 8.2], towards: [0.993, 0.115], paint: 1, scale: 1 },
  { at: [1424.6, 13.4], towards: [-0.993, -0.115], paint: 2, scale: 0.942 },
]

/** The board at the gates, facing people who come in from the street. */
export const board = { at: [1456.7, 29.9] as Vec2, turn: 1.25, wide: 1.5, high: 1.7 }
/** Sword-like leaves by the lean-to, and brambles along the north side of the lane. */
export const flax: [x: number, z: number, size: number][] = [
  [1455.9, 40.6, 1.05],
  [1455.75, 39.5, 0.85],
]
export const brambles: [x: number, z: number, size: number][] = [
  [1458.6, 28.7, 1.1],
  [1460.4, 28.2, 1.4],
  [1462.6, 28.4, 1.2],
  [1467.6, 27.9, 1.3],
  [1469.7, 27.5, 1],
  [1472.2, 27.2, 1.2],
  [1456.9, 46.4, 1.2],
  [1455.2, 49, 1],
]

const yardTrees: Tree[] = [
  [1455, 23, 7.4, 4.5],
  [1465.5, 26.4, 8, 3.9],
  [1453.5, 19.2, 5.5, 4],
  [1458, 48.5, 6.8, 4.7],
  [1455.9, 51.5, 5.7, 4.6],
  [1458.6, 54.5, 5.2, 4],
]
const westGardens: Tree[] = [
  [1460.6, 80, 9.8, 4],
  [1462, 84, 6.4, 5],
  [1457, 150.5, 8.4, 3.5],
  [1450.5, 153.5, 9.7, 4],
  [1468, 155, 7.4, 3.8],
  [1464.5, 162, 6.5, 4.3],
  [1473.5, 164.5, 7.2, 3.6],
  [1454.5, 162, 6.7, 3.7],
  [1444.5, 169.5, 7.7, 3],
  [1442, 180.5, 11.2, 3.9],
  [1439.5, 193, 11.6, 4.8],
  [1443.5, 227.5, 7.3, 3.5],
  [1444.5, 231.5, 7.7, 4.3],
  [1429.5, 231, 8.1, 3],
  [1438, 250.5, 6.8, 3],
]
const eastGardens: Tree[] = [
  // The dark conifer behind the Alexandra Arms.
  [1507, 15.5, 11.2, 7, 'Pinus'],
  [1510, 20.5, 7, 5],
  [1515, 41.5, 7.2, 3],
  [1526, 42.5, 8.7, 4.1],
  [1529, 47, 9.3, 3.7],
  [1516.5, 57.5, 9.7, 3],
  [1523, 75, 7.7, 3.3],
  [1517, 81.5, 6.4, 4.1],
  [1529.5, 103, 7.4, 3.6],
  [1529, 142.5, 13.6, 5],
  [1515.5, 200.5, 9.6, 3.6],
]
/** Young tree at the north end of the bed of the closure. */
const youngTree: Tree = [1478.09, 15.22, 3.5, 1.6]

const box = ([x, z]: Vec2, [dx, dz]: Vec2, long: number, wide: number): Corners => {
  const at = (s: number, r: number): Vec2 => [x + (dx * s - dz * r) / 2, z + (dz * s + dx * r) / 2]
  return [at(-long, -wide), at(long, -wide), at(long, wide), at(-long, wide)]
}
export default {
  bounds: [1412, -29, 1482, 289],
  trees: [youngTree, ...yardTrees, ...westGardens, ...eastGardens],
  walls: [
    ...walls.map((line, i): [string, Vec2[], number, number] => ['cemetery-' + i, line, wall.deep, wall.high]),
    ...fences.map((line, i): [string, Vec2[], number, number] => ['fence-' + i, line, 0.08, 1.6]),
  ],
  solids: [
    ...cars.map(({ at, towards }, i): [string, Corners, number] => [
      'car-' + i,
      box(at, towards, 4.4, 1.81),
      1.45,
    ]),
    // As wide and high as `shrub` draws them.
    ...brambles.flatMap(([x, z, size], i) =>
      solidShrub('bramble-' + i, [x, z], 1.2 * size, 0.95 * size).map(
        ({ id, points, height }): [string, Corners, number] => [id, points as Corners, height]
      )
    ),
    ['board', box(board.at, [Math.cos(board.turn), -Math.sin(board.turn)], board.wide, 0.14), 2.2],
  ],
} satisfies PlacePlan
