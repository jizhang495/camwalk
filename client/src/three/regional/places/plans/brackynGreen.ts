import type { Vec2 } from '../../../../geo'
import { avenueTree, stem } from '../../avenuePlan'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, type Yard } from '../../yardPlan'

// Trees, fences, lamps and parking of Brackyn Road, the loop of Corrie Road and the
// west part of Davy Road. ../brackynGreen.ts draws what is not a tree and names the
// photographs. The homes are in streets/w1113730549.ts, w1113730546.ts and w3709354.ts.
//
// The double row on the main arm of Brackyn Road is photographed, but bare trees are
// nearly lost in the winter survey, so its spacing of 14 m and the heights are read from
// the pictures. All other stems stand where the 1 m height survey of 11 December 2019 has
// a crown, moved off the paths where that lies over one. Bare twigs read about 1 m too
// low, and the heights allow for that. Crowns are estimates.

/** Middle of the main arm, from Coleridge Road to the turning at its west end. */
export const axis: Vec2[] = [
  [2026.9, 1089.6],
  [1882.1, 1058.9],
]
/** Dead-end sign and name plate at the corner of Coleridge Road, by distance along the arm. */
export const deadEnd = offset(axis, 9.6, -4.2)
export const namePlate = { at: offset(axis, 8.6, 7.16), yaw: Math.atan2(30.7, -144.8) + Math.PI }

// Behind the council flats, and one hedge on the lawns of the estate. The survey of 2019 shows the fence between the two pairs on
// the north side and that east of them, the hedge and the conifers at their ends, and the
// two low buildings. What these are and how they look is an estimate.
export const yard: Yard = {
  edges: [
    {
      kind: 'board',
      line: [
        [1944.4, 1048.4],
        [1948.2, 1029.6],
      ],
      height: 1.6,
      tint: '#94866f',
    },
    {
      kind: 'board',
      line: [
        [1969, 1048.6],
        [1973.2, 1022.6],
      ],
      height: 1.7,
      tint: '#8d7d69',
    },
    {
      kind: 'hedge',
      line: [
        [1971.2, 1032.6],
        [2012.6, 1042],
      ],
      height: 2.1,
      depth: 1.1,
      tint: '#4a6537',
    },
    // West side of the low flats by the path to Corrie Road.
    {
      kind: 'hedge',
      line: [
        [1853, 1045.2],
        [1852.5, 1048],
      ],
      height: 1.25,
      depth: 0.9,
      tint: '#4d6b3a',
    },
    {
      kind: 'leaves',
      line: [
        [1943.6, 1018.4],
        [1942.4, 1026.2],
      ],
      height: 4.4,
      depth: 1.7,
      tint: '#3c5636',
    },
  ],
  sheds: [
    {
      at: [1919.9, 1023.6],
      yaw: 0.21,
      size: [3.4, 4.8, 2.15, 2.8],
      walls: 'brick:#8c6652',
      roof: 'matte:#5f534b',
    },
    {
      at: [1950.7, 1109.4],
      yaw: 3.35,
      size: [3.2, 8.4, 2.2, 2.8],
      walls: 'brick:#8c6652',
      roof: 'matte:#5f534b',
    },
  ],
  // Out for collection on the grass, February 2020.
  bins: [
    [52.2, 4.1, '#33502f'],
    [52.9, 4.1, '#2b3f66'],
    [84.6, 4.2, '#2b3f66'],
    [109.4, 4.1, '#2b3f66'],
    [110.1, 4.1, '#33502f'],
  ].map(([s, r, tint]) => [...offset(axis, s as number, r as number), 0.21, tint as string]),
}

const verge = (sites: Vec2[], sizes: Vec2[]) =>
  sites.map((at, i) => avenueTree(at, ...sizes[i % sizes.length], 'upright'))

/**
 * Whitebeams on both verges of the main arm, north then south side. The new wing of 78 Coleridge
 * Road takes the first place on the north side.
 */
export const whitebeams = [
  ...verge(
    [
      [2002.3, 1080.4],
      [1988.6, 1077.5],
      [1974.9, 1074.6],
      [1962.2, 1071.9],
      [1946.5, 1068.6],
      [1932.8, 1065.7],
      [1917.2, 1062.3],
    ],
    [
      [7.6, 6.2],
      [8.8, 7],
      [6.8, 5.5],
      [8, 6.5],
      [8.4, 6.8],
    ]
  ),
  ...verge(
    [
      [2015.3, 1091.1],
      [2001.6, 1088.2],
      [1987.9, 1085.3],
      [1973.3, 1082.2],
      [1961.5, 1079.7],
      [1943.9, 1076],
      [1937.1, 1074.5],
      [1921.4, 1071.2],
      [1910.7, 1068.9],
    ],
    [
      [8.6, 7],
      [9.4, 7.8],
      [10.2, 8.3],
      [9.2, 7.3],
      [7.4, 5.7],
      [8.2, 6.5],
    ]
  ),
]

/** Lawn before the flats at the end of the road, in leaf up to the eaves on a picture of 2023. */
export const roadside = [
  avenueTree([1870.6, 1085.2], 7.2, 5.4, 'forked'),
  avenueTree([1873.1, 1074.8], 7, 4.8, 'upright'),
  avenueTree([1876.1, 1061.2], 6.4, 3.8, 'upright'),
]

/** Lamp columns and the point over which each head reaches. */
export const lamps: [at: Vec2, over: Vec2][] = [
  [
    [1884.6, 1027.6],
    [1888.7, 1027.6],
  ],
  [
    [1873.7, 1078.6],
    [1876.6, 1079.3],
  ],
  [
    [1839.9, 1046.6],
    [1835.6, 1046.6],
  ],
  [
    [1799.5, 1081.4],
    [1795.3, 1081.4],
  ],
  [
    [1811.3, 1038.6],
    [1812.2, 1030.9],
  ],
]
/** Red block paving before the houses, and the cars which stand on it. */
export const bays: Vec2[][] = [
  // Court south of the turning arm, seen from the air beside the end wall of 29.
  [
    [1868.1, 1097.5],
    [1866, 1106.6],
    [1859, 1105],
    [1861.1, 1095.9],
  ],
  // One space before 46, photographed in July 2023.
  [
    [1883.3, 1032.3],
    [1882.3, 1036.5],
    [1878, 1035.5],
    [1879, 1031.3],
  ],
]
export const cars: { at: Vec2; yaw: number; paint: number }[] = [
  { at: [1865.6, 1100.1], yaw: -0.226, paint: 4 },
  { at: [1862.9, 1100.4], yaw: 2.915, paint: 1 },
  { at: [1880.6, 1034.9], yaw: 1.349, paint: 2 },
]
/** Worn concrete and tarmac of the garage yard and before the other garages. */
export const aprons: Vec2[][] = [
  [
    [1769.2, 1099.6],
    [1777, 1100.4],
    [1774.3, 1112.5],
    [1767, 1111.8],
  ],
  [
    [1786.9, 1102.7],
    [1793, 1104.1],
    [1791.1, 1116.2],
    [1784.2, 1114.7],
  ],
  [
    [1763.4, 1111.4],
    [1774.3, 1112.5],
    [1791.1, 1116.2],
    [1796, 1117.1],
    [1794, 1125.2],
    [1788.8, 1123.6],
    [1761.4, 1117.6],
  ],
  // Drive of the pair between 94 and 96.
  [
    [1788.1, 1070.4],
    [1792.7, 1071.4],
    [1791.4, 1077.1],
    [1786.8, 1076],
  ],
  [
    [1840.4, 1079.8],
    [1843.7, 1080.6],
    [1841.8, 1090.9],
    [1838.3, 1090],
  ],
]
/** Evergreen shrubs beside the doors, with their size. */
export const shrubs: [x: number, z: number, size: number][] = [
  [1872.2, 1029.2, 1.5],
  [1877.3, 1030.4, 1.35],
  [1895.2, 1020.3, 1.1],
  [1894.4, 1028.6, 1.2],
  [1903.9, 1036.3, 1.5],
  [1869.6, 1107.9, 1.2],
  [1854.8, 1108.5, 1.3],
  [1788.7, 1080.8, 0.9],
  [1792.7, 1066, 0.9],
  [1773.3, 1013.5, 1.2],
]

/** Posts of 60 mm around which a walker has to go. */
const square = ([x, z]: Vec2, half: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
type Solid = NonNullable<PlacePlan['solids']>[number]
const car = ({ at: [x, z], yaw }: (typeof cars)[number], i: number): Solid => {
  const [s, c] = [Math.sin(yaw), Math.cos(yaw)]
  const corner = (u: number, v: number): Vec2 => [x + u * c + v * s, z - u * s + v * c]
  return ['car-' + i, [corner(-0.9, -2.1), corner(0.9, -2.1), corner(0.9, 2.1), corner(-0.9, 2.1)], 1.45]
}

const behind = guards(yard)
export default {
  bounds: [1760, 1011, 2026, 1127],
  ways: ['w3987152', 'w13870759'],
  trees: [
    // Rowans before 22 and beside the garage of 20.
    [1896.1, 1024.8, 5, 3.4, 'Sorbus'],
    [1897.6, 1034.6, 4.8, 3.4, 'Sorbus'],
    // Lawns of the estate.
    [1926, 1015, 8.6, 4.8],
    [1893, 1071.4, 8.4, 3.4],
    [1891.6, 1066.7, 5.2, 3],
    [1887, 1073.4, 4.8, 2.6],
    [1857.4, 1108.6, 6.2, 4],
    [1826.4, 1053.6, 8.6, 4.4],
    [1840, 1060.2, 9.6, 7],
    [1845.8, 1057.6, 6.8, 4.6],
    // Two crowns which hang over the row of garages, beside the path to Corrie Road, and the birch
    // near them. The survey has only its twigs, so its place is an estimate.
    [1854.4, 1041.6, 8.8, 5, 'Betula'],
    [1856.2, 1031.4, 9, 7.6],
    [1863.6, 1032.5, 8.8, 6.8],
    // Dark crown east of the south block on Corrie Road. It is dense in the winter survey, so it
    // is an evergreen or wrapped in ivy. The kind is not known.
    [1821.6, 1097.8, 12.2, 11.4, 'Taxus'],
    [1830.8, 1121.9, 6.8, 5],
    // Gardens beside the main arm. The two behind the boards flowered in February 2020.
    [1987.6, 1065.2, 6, 4.8, 'Prunus'],
    [1992.4, 1066.2, 6.3, 5, 'Prunus'],
    [2008.2, 1100.4, 8.6, 7],
    [2000.4, 1098.4, 6.6, 5.4],
    [1986.6, 1121.8, 6.2, 4.4],
    // Behind the council flats, north and then south side.
    [1931, 1023, 6.2, 3.4],
    [1936.2, 1020.2, 6.8, 4.4],
    [1931.6, 1033.4, 4.6, 3.6],
    [1911, 1099, 8.2, 5.6],
    [1921, 1108, 10.8, 5.6],
    [1911.6, 1110.4, 9, 7],
    [1913, 1117.4, 7, 5],
    // Corrie Road.
    [1762.4, 1015.4, 5.6, 3.8, 'Prunus'],
    [1779.9, 1019.6, 5.2, 3.6, 'Prunus'],
    [1756.9, 1021.5, 5, 3.4, 'Prunus'],
    [1770.5, 1024.7, 5.8, 4, 'Prunus'],
    [1773.4, 1017.7, 6.2, 2.6],
    [1800.8, 1021.6, 4.8, 2.4],
    // By the garages.
    [1757.6, 1121.4, 11.4, 8],
    [1756.8, 1130, 6.6, 4],
    [1796.2, 1129.2, 5.6, 3.4],
  ],
  walls: [
    // Along the footway of the main arm: brown pales and new boards north, white panels south.
    // The pales begin behind the south part of 68, which was built in 2019.
    [
      'pales',
      [
        [2009.2, 1078.5],
        [2007.2, 1078.1],
      ],
      0.08,
      1.05,
    ],
    [
      'boards',
      [
        [2006.9, 1078],
        [1965.8, 1069.3],
      ],
      0.1,
      1.8,
    ],
    [
      'panels',
      [
        [2014.7, 1094.3],
        [1988.2, 1088.7],
      ],
      0.12,
      1.5,
    ],
    // Tall hedge between the path and the north block of flats.
    [
      'hedge',
      [
        [1805, 1036.6],
        [1801.3, 1053.6],
      ],
      1.1,
      2.7,
    ],
    ...behind.walls,
  ],
  solids: [
    ...behind.solids,
    ...[...whitebeams, ...roadside].map((tree, i): Solid => ['tree-' + i, stem(tree), 3]),
    ['dead-end', square(deadEnd, 0.06), 2.4],
    ['name', plot(namePlate.at, namePlate.yaw, 1.15, 0.1), 0.72],
    ...lamps.map(([at], i): Solid => ['lamp-' + i, square(at, 0.09), 6]),
    ...shrubs.map(([x, z, size], i): Solid => ['shrub-' + i, square([x, z], size * 0.42), size]),
    ...cars.map(car),
  ],
} satisfies PlacePlan
