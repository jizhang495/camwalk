import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Turning circle, trees and garden boundaries of Gisborne Road, which the street file
// has no data for. ../gisborneRoad.ts draws them and names the photographs.
/** Mapped line of the road, from Golding Road to the circle. */
export const road: Vec2[] = [
  [2145.8, 1503.3],
  [2174, 1467.3],
  [2241.4, 1391.3],
  [2272.2, 1348.6],
]
/** From the road axis to the kerb and to the back of the raised footway. */
export const kerb = 2.95,
  back = kerb + 2.5
/** Metres along one straight and to the right of its axis. The houses 1 to 28 stand on the left. */
export function beside(segment: number, along: number, right: number): Vec2 {
  const [[x, z], [u, v]] = [road[segment], road[segment + 1]]
  const d = Math.hypot(u - x, v - z)
  const [dx, dz] = [(u - x) / d, (v - z) / d]
  return [x + dx * along - dz * right, z + dz * along + dx * right]
}
/** The same past the end of the road, in metres beyond its last point. */
export const past = (beyond: number, right: number) => beside(2, 52.65 + beyond, right)

/** Rowans at the kerb, by straight, metres along it, height and crown. */
const rowans: [segment: number, along: number, height: number, crown: number][] = [
  [0, 10.6, 5.2, 3.2],
  [0, 22.4, 5.6, 3.4],
  // Two grey stems in front of 9 and 10.
  [1, 6.9, 5.8, 3.6],
  [1, 13.2, 5.4, 3.4],
  [1, 27, 5.6, 3.4],
  [1, 47.4, 5.2, 3.2],
  [1, 75, 5.8, 3.6],
  [1, 90.6, 5.4, 3.4],
  [2, 21.7, 6, 4],
]
/** Low black post at the back of the grass, behind the lamp with the limit sign. */
export const marker = beside(0, 42.4, -kerb - 1)

/** Footway from the south-west end of the mapped road to the drive of 1: along the first straight and right of it. */
export const toFirst: Vec2[] = [
  [0.15, -5.45],
  [0.15, -2.95],
  [-7.4, -2.95],
  [-7.4, -4.56],
  [-3.78, -4.64],
  [-3.78, -5.45],
]

/** Circle of tarmac at the end of the road. */
export const circle = { beyond: 1.5, radius: 4.2 }
/** Brick wall of 28 from its garage drive to the conifer, with the gap for its path. */
export const wall = {
  runs: [
    [past(-4.2, -9.55), past(2.3, -9.61)],
    [past(3.8, -9.62), past(6.6, -9.65)],
  ],
  depth: 0.22,
  high: 1.1,
}
/** Prefabricated garage beside 31, with its door to the circle: middle of the plan and half sizes. */
export const garage = { beyond: -10.6, right: 9.3, long: 2.75, deep: 2.4, eaves: 2.2, ridge: 3.05 }
const corner = (a: 1 | -1, b: 1 | -1) => past(garage.beyond + a * garage.deep, garage.right + b * garage.long)

/** Boards from the wall of 28 to the fence of the path to Radegund Road. */
export const boards: Vec2[] = [past(6.75, -9.6), past(10.2, -6.2), [2279.42, 1337.06]]
/**
 * Ends of the long gardens. The survey has a low line between the path behind them and the
 * belt of trees. The last run, north of the garages, is an estimate.
 */
const ends: Vec2[][] = [
  [
    [2174, 1398.9],
    [2168.6, 1405.6],
    [2152.3, 1427.4],
    [2141.2, 1442],
    [2140.6, 1449.5],
    [2130, 1461],
    [2119.5, 1472.5],
    [2109.5, 1486],
    [2106.5, 1492],
  ],
  [
    [2166.8, 1361.8],
    [2185.7, 1377],
  ],
  [
    [2187.9, 1378],
    [2205.5, 1357],
    [2226.8, 1330.6],
  ],
]
/** Between the gardens of 1 to 27, from the back of the houses to the end. The survey shows parts of five. */
const between: Vec2[][] = [
  [
    [2126.7, 1489.1],
    [2114.2, 1479.8],
  ],
  [
    [2131.5, 1483.5],
    [2118.6, 1473.9],
  ],
  [
    [2141.1, 1482.2],
    [2123.5, 1468.3],
  ],
  [
    [2143.9, 1475.8],
    [2128.1, 1463.2],
  ],
  [
    [2148.0, 1470.5],
    [2132.7, 1458.3],
  ],
  [
    [2153.2, 1464.5],
    [2138.0, 1452.5],
  ],
  [
    [2158.2, 1458.1],
    [2141.1, 1445.1],
  ],
  [
    [2160.4, 1450.0],
    [2144.4, 1438.0],
  ],
  [
    [2166.5, 1442.6],
    [2150.6, 1429.9],
  ],
  [
    [2171.7, 1438.2],
    [2154.6, 1424.5],
  ],
  [
    [2177.9, 1433.2],
    [2159.1, 1418.6],
  ],
  [
    [2181.1, 1425.9],
    [2163.6, 1412.5],
  ],
  [
    [2187.5, 1419.7],
    [2169.4, 1404.8],
  ],
  [
    [2193.2, 1414.4],
    [2175.2, 1399.2],
  ],
  [
    [2198.9, 1409.2],
    [2179.5, 1393.9],
  ],
  [
    [2202.3, 1401.9],
    [2184.4, 1387.8],
  ],
  [
    [2207.2, 1395.6],
    [2189.5, 1381.4],
  ],
  [
    [2212.6, 1389.5],
    [2192.3, 1372.9],
  ],
  [
    [2216.0, 1382.2],
    [2197.0, 1367.3],
  ],
  [
    [2220.0, 1375.5],
    [2202.1, 1361.2],
  ],
  [
    [2224.8, 1369.1],
    [2206.8, 1355.6],
  ],
  [
    [2231.5, 1364.2],
    [2211.7, 1349.5],
  ],
  [
    [2235.1, 1356.8],
    [2217.3, 1342.6],
  ],
  [
    [2238.1, 1350.1],
    [2221.6, 1337.2],
  ],
  [
    [2243.3, 1345.6],
    [2225.3, 1332.6],
  ],
]
/** Boards across the passages beside 17, 23 and 27, where the outlines reach out past the end walls. */
const passages: Vec2[][] = [
  [
    [2207.29, 1408.58],
    [2208.59, 1406.93],
  ],
  [
    [2236.37, 1371.18],
    [2237.9, 1369.13],
  ],
  [
    [2254.33, 1346.73],
    [2255.44, 1345.19],
  ],
]
/** Board fences: name, line and height. */
export const fences: [name: string, line: Vec2[], high: number][] = [
  ['circle', boards, 1.8],
  ...ends.map((line, i): [string, Vec2[], number] => ['end-' + i, line, 1.75]),
  ...passages.map((line, i): [string, Vec2[], number] => ['passage-' + i, line, 1.8]),
  ...between.map((line, i): [string, Vec2[], number] => ['between-' + i, line, 1.65]),
]
/** Grass at the kerb where it is down beside a junction: straight, from and to. */
export const level: [segment: number, from: number, to: number][] = [
  [0, 41.2, 43.4],
  [2, 3.5, 5.8],
]
/** Grass behind the footway on the side of 66 Perne Avenue and 35: straight, from and to. */
export const banks: [segment: number, from: number, to: number][] = [
  [1, 8, 56],
  [1, 73, 85],
  [2, 29, 44],
]

export default {
  bounds: [2104, 1329, 2282, 1509],
  trees: [
    ...rowans.map(([segment, along, height, crown]): NonNullable<PlacePlan['trees']>[number] => [
      ...beside(segment, along, -kerb - 0.85),
      height,
      crown,
      'Sorbus',
    ]),
    // The conifer inside the wall of 28 and the cherry between 25 and 26.
    [...past(7.6, -10.3), 14.5, 8.4, 'Cupressus nootkatensis'],
    [...beside(2, 32, -8.4), 5, 4.4, 'Prunus'],
    // Back gardens, from the survey.
    [2238, 1336, 10.6, 6.4],
    [2139, 1462, 5.2, 5],
    [2154.4, 1429.4, 5.6, 4.6],
    [2158, 1436, 4.6, 4.4],
    [2222, 1349, 4.1, 4],
    [2215, 1362, 3.9, 3.8],
    [2284, 1333.6, 7.9, 3],
  ],
  walls: [
    ...wall.runs.map((line, i): NonNullable<PlacePlan['walls']>[number] => [
      'wall-' + i,
      line,
      wall.depth,
      wall.high,
    ]),
    ...fences.map(([name, line, high]): NonNullable<PlacePlan['walls']>[number] => [name, line, 0.1, high]),
  ],
  solids: [
    ['garage', [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)], garage.ridge],
    [
      'marker',
      [
        [marker[0] - 0.06, marker[1] - 0.06],
        [marker[0] + 0.06, marker[1] - 0.06],
        [marker[0] + 0.06, marker[1] + 0.06],
        [marker[0] - 0.06, marker[1] + 0.06],
      ],
      0.9,
    ],
  ],
} satisfies PlacePlan
