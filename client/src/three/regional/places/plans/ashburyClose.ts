import type { Vec2 } from '../../../../geo'
import { solids, type ParkedCar } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Trees, lanterns and planting between the homes of Ashbury Close. ../ashburyClose.ts draws
// what is not a tree and names the photographs.
//
// The tall trees at the garages stand where the 1 m height survey of 11 December 2019 has
// their crowns. The survey misses the bare trees of the lawns, so those are placed from the
// photographs of 2014, 2019 and 2022, measured from house corners and paths, to a few metres.
// Heights and crowns are estimates.

/** Black posts with a white drum, from the views of 2014 and 2019. */
export const lanterns: Vec2[] = [
  [2044.9, 1472.3],
  [2032.2, 1469.8],
  [2044.6, 1449.4],
]
/** Low shrubs at the foot of the gable of 21 to 24 and in the bed between 48 and 49 to 52. */
export const shrubs: [x: number, z: number, size: number][] = [
  [2045.4, 1478.3, 0.8],
  [2046.2, 1479.4, 0.9],
  [2042.7, 1435.2, 1.1],
  [2043.8, 1433.9, 1.35],
  [2033.4, 1479.0, 0.9],
  [2034.6, 1478.1, 1],
]
/** Tarmac before the garage doors, from the walls to the service road or the path. */
export const aprons: Vec2[][] = [
  [
    [2043.7, 1518],
    [2050.6, 1512.6],
    [2053.8, 1516.7],
    [2046.9, 1522.6],
  ],
  [
    [2026.2, 1530],
    [2034.8, 1523],
    [2039.2, 1528.6],
    [2030.6, 1535.9],
  ],
  [
    [2056.3, 1517.5],
    [2033, 1536.6],
    [2031.9, 1535.2],
    [2055.2, 1516],
  ],
  [
    [1979.8, 1549.9],
    [1989.2, 1542.1],
    [1991.4, 1544.8],
    [1982.2, 1551.7],
  ],
]
/**
 * Before the fronts of Ashbury Terrace: tarmac from the doors to the drive. The view of 2 February
 * 2019 (6042063) has a row of cars there, seen from the lawns, and timber posts beside the grass.
 * The outline and the places of cars and posts are estimates.
 */
export const forecourt: Vec2[] = [
  [1998.8, 1491.4],
  [1999.9, 1486.3],
  [2000.6, 1486.5],
  [2001.1, 1484.3],
  [2001.8, 1484.5],
  [2002.9, 1479.5],
  [2005.5, 1480.0],
  [2006.5, 1475.4],
  [2005.3, 1475.2],
  [2006.0, 1472.2],
  [2007.1, 1472.4],
  [2008.5, 1465.9],
  [2012.6, 1466.8],
  [2014.3, 1458.5],
  [2015.9, 1458.9],
  [2014.8, 1466.0],
  [2022.5, 1469.1],
  [2019.7, 1475.5],
  [2013.3, 1483.0],
  [2002.3, 1492.2],
]
export const cars: ParkedCar[] = [
  { at: [2011.2, 1479.9], yaw: -0.214, paint: 3 },
  { at: [2012.0, 1477.4], yaw: 2.928, paint: 0 },
  { at: [2012.2, 1474.8], yaw: -0.214, paint: 6 },
  { at: [2013.5, 1470.1], yaw: 2.928, paint: 2 },
]
export const posts: Vec2[] = [
  [2022.9, 1485.6],
  [2025, 1483.1],
  [2027.1, 1480.6],
  [2029, 1477.6],
]

const square = ([x, z]: Vec2, half: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]

export default {
  bounds: [1962, 1432, 2082, 1553],
  trees: [
    // Verge on the north-west side of the road and the trees before 9 to 12, seen in 2022.
    [1957.1, 1525.4, 8, 7, 'Prunus'],
    [1968, 1516.6, 7, 5.6, 'Prunus'],
    [1979, 1508, 7.6, 5.6],
    [1986.4, 1518.6, 8.8, 6.4],
    [1991.2, 1521.6, 8.4, 5.8],
    // Tall group beside the long garage block, and the trees at the end of the short one.
    [2030.6, 1543.8, 14.8, 8.6],
    [2033.4, 1546.8, 11, 6.4],
    [1976.4, 1550.4, 9.4, 4.8],
    // Lawns: before 21 to 24, the big one beside 35 to 38, the blossom near the road.
    [2037.6, 1474.4, 9.6, 6.6],
    [2047.9, 1472.3, 12.4, 9.4],
    [2032.4, 1473.8, 8.4, 6, 'Prunus'],
    // Between the path and 47, seen in 2019.
    [2047.3, 1444.6, 8.8, 7],
    [2037.6, 1453.2, 10.4, 7],
    [2031.4, 1455.4, 9.8, 6.6],
  ],
  walls: [
    // Clipped hedges before 9 to 12 and on its side with the stairs, and beside 35 to 38.
    [
      'hedge-front',
      [
        [2002.4, 1504],
        [1994.2, 1510.4],
      ],
      0.8,
      1.05,
    ],
    [
      'hedge-side',
      [
        [1993.8, 1514.2],
        [1996.9, 1518.2],
      ],
      0.7,
      1.05,
    ],
    [
      'hedge-lawn',
      [
        [2048.1, 1469.5],
        [2051.7, 1472.3],
      ],
      0.9,
      1.15,
    ],
  ],
  solids: [
    ...solids.cars(cars),
    ...solids.posts('post', posts, 0.16, 1),
    ...lanterns.map((at, i): NonNullable<PlacePlan['solids']>[number] => [
      'lantern-' + i,
      square(at, 0.08),
      4.8,
    ]),
    ...shrubs
      .filter(([, , size]) => size > 1)
      .map(([x, z, size], i): NonNullable<PlacePlan['solids']>[number] => [
        'shrub-' + i,
        square([x, z], size * 0.42),
        size,
      ]),
  ],
} satisfies PlacePlan
