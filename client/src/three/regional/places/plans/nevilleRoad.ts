import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The larger trees in the gardens of Neville Road and beside its houses. The map
// has none of them. Places, heights and crowns are from the Environment Agency
// 1 m survey of 11 December 2019. No source names the species. The trees at the
// kerb are in the street file and those round the flats belong to the flats.
//
// The rest of this plan is the ground ../nevilleRoad.ts draws: the ends of the long
// gardens on the east side, big shrubs, cars on the forecourts and the garages behind
// 51 to 61.

type Outline = [Vec2, Vec2, Vec2, Vec2]
type Wall = NonNullable<PlacePlan['walls']>[number]
/** Boards round the far half of the gardens of 2 to 26, whose near half is in the street file. */
export const fences: [name: string, line: Vec2[]][] = [
  // 26 along the footpath
  [
    '26',
    [
      [2228.5, 1696.3],
      [2267.9, 1705.7],
      [2266.6, 1711.2],
      [2227.1, 1702.4],
    ],
  ],
  [
    '24',
    [
      [2238.1, 1717.4],
      [2263.9, 1724],
    ],
  ],
  [
    '22',
    [
      [2224, 1725.3],
      [2261.7, 1734.2],
    ],
  ],
  [
    '18',
    [
      [2246.9, 1738.8],
      [2260.2, 1742.1],
    ],
  ],
  [
    '16',
    [
      [2245.3, 1746.7],
      [2258.1, 1749.6],
    ],
  ],
  [
    '14',
    [
      [2243.3, 1755.5],
      [2256.2, 1758.4],
    ],
  ],
  [
    '12',
    [
      [2227.2, 1761.3],
      [2254.5, 1768.3],
    ],
  ],
  [
    '10',
    [
      [2239.9, 1772.1],
      [2252.8, 1775.2],
    ],
  ],
  [
    '8',
    [
      [2232, 1779.1],
      [2250.7, 1783.3],
    ],
  ],
  [
    '6',
    [
      [2233.8, 1788.6],
      [2248.6, 1792.2],
    ],
  ],
  [
    '4',
    [
      [2234.2, 1796.4],
      [2240.5, 1797.7],
      [2247.1, 1799.2],
    ],
  ],
  [
    '2',
    [
      [2238.1, 1797.4],
      [2236, 1805.6],
      [2233.6, 1815.6],
    ],
  ],
  [
    'east',
    [
      [2266.6, 1711.2],
      [2266.2, 1713.8],
      [2258.1, 1749.6],
      [2247.1, 1799.2],
    ],
  ],
]
/** Loose shrubs in front gardens: middle, size and colour. */
export const shrubs: [at: Vec2, size: number, tint: string][] = [
  // 8 and 6
  [[2196.7, 1777.3], 2.55, '#96a052'],
  [[2197, 1782.1], 1.35, '#8b9a4e'],
  // 44, before the hedge of its yard
  [[2232.7, 1635.7], 2.2, '#5f7d42'],
]
/** Cars off the road: middle, the way the nose points in degrees from south to east, and paint. */
export const cars: [at: Vec2, turn: number, paint: number][] = [
  // 34 and 10, where their photographs show one
  [[2223.4, 1667.3], 166, 2],
  [[2199, 1770.1], 78, 4],
  // 3 and 23
  [[2180, 1786.2], -104, 5],
  [[2198.9, 1705.5], -102, 6],
  // 9, 18 and 20, and before the garages of 38, 40 and 42, where the survey has something
  // as high as a car
  [[2184.6, 1766.6], -103, 0],
  [[2206.9, 1736.2], 76, 1],
  [[2210.5, 1721.0], 76, 7],
  [[2226.8, 1653.9], 77, 6],
  [[2227.2, 1651.2], 76, 0],
  [[2229.7, 1641.4], -104, 4],
]
const radians = (degrees: number) => (degrees * Math.PI) / 180
export const heading = radians
const body = ([x, z]: Vec2, turn: number): Outline => {
  const u = Math.sin(heading(turn)),
    v = Math.cos(heading(turn))
  const at = (along: number, across: number): Vec2 => [x + u * along + v * across, z + v * along - u * across]
  return [at(-2.15, -0.9), at(2.15, -0.9), at(2.15, 0.9), at(-2.15, 0.9)]
}
/** Bins in front of 6: middle, then the colours of the body and the lid. */
export const bins: [at: Vec2, body: string, lid: string][] = [
  [[2193.7, 1785.3], '#27498f', '#2b52a3'],
  [[2194.4, 1785.5], '#2b2d2f', '#34373a'],
]
/** Garages behind 51 to 61: corners from the north end of the side towards the flats, eaves and ridge. */
export const garages: { corners: Outline; eaves: number; ridge: number }[] = [
  {
    corners: [
      [2176.7, 1627.9],
      [2175.3, 1633.9],
      [2171.6, 1633.1],
      [2173, 1627],
    ],
    eaves: 2.8,
    ridge: 3.5,
  },
  {
    corners: [
      [2175, 1635.3],
      [2173.5, 1641.5],
      [2169.6, 1640.6],
      [2171.1, 1634.4],
    ],
    eaves: 2.8,
    ridge: 3.5,
  },
  {
    corners: [
      [2173.4, 1641.9],
      [2172, 1647.8],
      [2167.6, 1646.7],
      [2169, 1640.9],
    ],
    eaves: 2.35,
    ridge: 2.35,
  },
]
const square = ([x, z]: Vec2, half: number): Outline => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]

export default {
  bounds: [2166, 1625, 2270, 1817],
  trees: [
    // Behind 14 and 10, and beside 14
    [2250.8, 1748.9, 17.4, 10],
    [2249.6, 1768.6, 21, 11.4],
    [2246.4, 1773.2, 18.4, 8.6],
    [2231.2, 1762.9, 6.9, 6],
    [2221.5, 1752.3, 4.6, 3.2],
    // In the garden of 18
    [2235.5, 1737, 5.4, 4.2],
    // Behind 21, and at the ends of the gardens of 9 to 19
    [2182.8, 1711.6, 13.9, 7],
    [2149.5, 1748.8, 16.2, 8.2],
    [2154.3, 1743.7, 12, 3.9],
    [2162.8, 1712.5, 16, 4.3],
    [2161.8, 1717.2, 7.2, 3.6],
    [2166, 1707.6, 9.7, 2.8],
    // The feathery shrub between 6 and 8 has grown since then. It is in the photograph
    // of a listing changed on 26 November 2025, its place and height are estimates.
    // https://www.rightmove.co.uk/properties/168102332
    [2215.2, 1784.6, 4.2, 4],
    // Slim ones between 25 and the lawn. The nearer one stood a metre closer to the road.
    [2203.3, 1686.5, 10, 2.8],
    [2205.7, 1688.4, 8, 2.8],
    // In front of 38, and the dark evergreen between the fronts of 34 and 32, which
    // is in the photograph of 34 (24 February 2025)
    // https://www.rightmove.co.uk/properties/158636132
    [2223, 1658.5, 6.1, 3.2],
    [2223.3, 1671, 6.4, 4.2, 'Taxus'],
    [2224.9, 1671.6, 5.6, 3.6, 'Taxus'],
    // West of the garages behind 39 to 61
    [2153.6, 1650, 15.2, 8.4],
    [2167.8, 1664.6, 11.8, 6],
    // Beside the drive of 1
    [2175.9, 1809.2, 9.1, 4.5],
    // Behind 287 Cherry Hinton Road and at Lichfield Road
    [2265.6, 1827, 14, 3.5],
    [2300, 1828.5, 9.6, 3],
  ],
  walls: fences.map(([name, line]): Wall => [name, line, 0.12, 1.7]),
  solids: [
    ...shrubs.map(([at, size], i): [string, Outline, number] => ['shrub-' + i, square(at, size * 0.36), size]),
    ...cars.map(([at, turn], i): [string, Outline, number] => ['car-' + i, body(at, turn), 1.4]),
    ...bins.map(([at], i): [string, Outline, number] => ['bin-' + i, square(at, 0.3), 1.1]),
    ...garages.map(({ corners, eaves }, i): [string, Outline, number] => ['garage-' + i, corners, eaves]),
  ],
} satisfies PlacePlan
