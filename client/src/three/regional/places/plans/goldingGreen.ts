import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Trees, lanterns and planting of Golding Road and of the lawns between its council
// houses. ../goldingGreen.ts draws what is not a tree and names the photographs.
//
// Stems stand where the 1 m height survey of 11 December 2019 has a crown, or where the
// photographs of 2009, 2016 and 2017 show one, measured from the kerbs and the house
// corners. Bare branches read too low in winter, so heights are about 1 m more than the
// survey. Crowns are estimates.

/** Black posts with a white drum. The first is in the view of 2016, the others are where the survey has a post. */
export const lanterns: Vec2[] = [
  [2123.4, 1386.1],
  [2058.9, 1402.4],
  [2089.5, 1399.3],
  // Placed from the view of 2024, like the bin and the two big trees near it.
  [2055.9, 1432.2],
]
/** Red bin for dog waste where the paths part. */
export const dogBin: Vec2 = [2067.6, 1427.9]
/** Clipped shrubs and their size. The big ones stand in the front garden of w172659381. */
export const shrubs: [x: number, z: number, size: number][] = [
  [2145.3, 1386.9, 1.7],
  [2146.2, 1385.5, 1.3],
  [2136.6, 1379.3, 0.8],
  [2121.8, 1387.9, 0.75],
  [2120.7, 1387.1, 0.7],
  [2116.6, 1383.9, 0.75],
  // Beds which the survey has at the corners of the flats, 0.6 to 1 m high.
  [2079.6, 1391.3, 1.1],
  [2081.2, 1390.2, 1.3],
  [2082.6, 1388.6, 1.05],
  [2084, 1387.2, 0.9],
  [2082.4, 1391.4, 0.8],
  [2089.3, 1393.6, 1.25],
  [2088.4, 1395.6, 1.5],
  [2087, 1397.4, 1.15],
  [2051.3, 1409.2, 0.95],
  [2050.2, 1410.7, 1.1],
  [2052.4, 1412.6, 0.85],
  // The bed at the corner of the flats in the view of 2024 and the round bush beside the path.
  [2054.8, 1423.9, 1.65],
  [2055.9, 1425.3, 1.75],
  [2056.4, 1426.9, 1.6],
  [2058.2, 1428.9, 1.95],
]
/** The evergreens which hide the garage of No. 2 in the view of 2017. */
export const conifers: [x: number, z: number, size: number][] = [
  [2137.2, 1321.1, 2.5],
  [2138.3, 1319.4, 2.9],
  [2139.4, 1317.9, 2.6],
  [2133.9, 1325.0, 2.1],
]
/**
 * Board fences between the long rear gardens of 1 to 16. The survey has low lines at most of
 * these places. Their height, their kind and the far ends are estimates.
 */
export const gardens: [name: string, from: Vec2, to: Vec2][] = [
  ['2-4', [2123.3, 1320.6], [2100.2, 1302.1]],
  ['4-6', [2119.1, 1325.6], [2096.1, 1307.2]],
  ['6-8', [2107.1, 1326.3], [2090.9, 1313.3]],
  ['8-10', [2109.3, 1337.5], [2086.1, 1319.4]],
  ['10-12', [2100.6, 1341.1], [2080.9, 1324.7]],
  ['12-14', [2098.2, 1348.4], [2076.2, 1330.5]],
  ['14-16', [2093.8, 1353.7], [2073.8, 1337.0]],
  ['1-3', [2174.6, 1317.7], [2191.4, 1330.6]],
  ['3-5', [2169.0, 1322.9], [2186.8, 1336.6]],
  ['5-7', [2166.0, 1330.1], [2181.8, 1342.5]],
  ['7-9', [2159.5, 1334.7], [2177.1, 1348.5]],
  ['9-11', [2154.1, 1340.8], [2171.5, 1355.2]],
  ['11', [2148.9, 1347.1], [2166.4, 1361.4]],
  ['even-end', [2100.2, 1302.1], [2073.8, 1337.0]],
  ['odd-end', [2191.4, 1330.6], [2166.4, 1361.4]],
]
/** Garage yard: between the six doors and the service road. */
export const apron: [Vec2, Vec2] = [
  [2064.7, 1355.8],
  [2052.3, 1345.6],
]
/** Block paving before the yellow screen wall beside No. 2, seen in 2017. */
export const drive: Vec2[] = [
  [2141.5, 1317.7],
  [2144.3, 1314.3],
  [2136.5, 1308.1],
  [2133.8, 1311.5],
]

const square = ([x, z]: Vec2, half: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]

export default {
  bounds: [2043, 1300, 2193, 1440],
  ways: ['w458722200'],
  trees: [
    // Verges, from the north end.
    [2168, 1286.8, 4.8, 3.2],
    [2171, 1296, 11.5, 7.5],
    [2152.4, 1319.4, 5.6, 3.8],
    [2143, 1319, 7.8, 5.6, 'Sorbus'],
    [2135.2, 1329, 7, 5.6],
    [2104.4, 1379.4, 5.4, 3.8],
    // Rear gardens, seen over the roofs and between the pairs.
    [2071.5, 1296, 9.5, 6],
    [2084, 1311.5, 13, 7],
    [2063.5, 1323.5, 14, 8.5],
    [2094.8, 1301.2, 8, 5],
    [2118.2, 1307.6, 7.8, 4.6],
    [2077, 1336.3, 11, 4.6],
    [2034, 1380.4, 10.5, 6],
    [2176.8, 1323.2, 7, 4.4],
    // Service road to the garages.
    [2091.7, 1370.7, 9.8, 5],
    [2086.2, 1366.2, 6.4, 3.6],
    [2078, 1358.1, 16.2, 9],
    // Green west of the flats.
    [2090.5, 1381.5, 5, 3.4],
    [2091.5, 1391, 6.8, 4],
    [2062.3, 1389.8, 8, 4.8],
    [2061.5, 1421.3, 8, 4.6],
    // Two big crowns before Ashbury Close in the view of 2024. Their height is scaled from the flats.
    [2054.2, 1430.2, 14.5, 10.5],
    [2052.4, 1439.4, 8.7, 8.6],
    [2069.5, 1428.7, 6.8, 3.6],
    [2079.5, 1423, 6.8, 4],
    [2079.3, 1433.8, 8.2, 4.8],
    [2088.5, 1428, 8, 4.8],
    [2092.5, 1426, 7, 4],
    [2093.3, 1421.3, 9.2, 4.8],
    // The false acacia before 35 to 41, and the court behind 29 to 33.
    [2133.3, 1391.1, 14, 10.5, 'Robinia'],
    [2144.7, 1357, 9.2, 5.4],
    [2160.8, 1389.6, 10.2, 5.6],
    [2165.5, 1390.4, 10.2, 5],
    [2168.3, 1379, 6.8, 3.6],
    [2163.7, 1411, 12, 7.5],
    // Lawn south of 43 to 47.
    [2118, 1431.8, 9.6, 5.4],
    [2140, 1430.5, 10, 5.4],
    [2145, 1433, 9, 5],
    [2135.5, 1446.5, 16.5, 9],
    [2131.5, 1453.5, 15.5, 8],
    [2125, 1456, 16.5, 8.5],
    [2117, 1467.5, 9.4, 5.4],
  ],
  walls: [
    ...gardens.map(([name, a, b]): NonNullable<PlacePlan['walls']>[number] => [
      'rear-' + name,
      [a, b],
      0.1,
      1.7,
    ]),
    // Hedge of 16 along the service road.
    [
      'hedge',
      [
        [2073.7, 1353.6],
        [2057.6, 1340.4],
      ],
      0.8,
      1.15,
    ],
  ],
  solids: [
    ...lanterns.map((at, i): NonNullable<PlacePlan['solids']>[number] => [
      'lantern-' + i,
      square(at, 0.08),
      4.8,
    ]),
    ['dog-bin', square(dogBin, 0.17), 1.1],
    ...conifers.map(([x, z, size], i): NonNullable<PlacePlan['solids']>[number] => [
      'conifer-' + i,
      square([x, z], size * 0.3),
      size,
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
