import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Rear gardens, trees and parked cars of Cherry Hinton Road between Neville Road and
// Lichfield Road, with 265 and the terrace on the south side. ../cherryHinton.ts names
// the sources and draws what stands here.

type Outline = [Vec2, Vec2, Vec2, Vec2]
/** Cars on the forecourts: middle, the way the nose points in degrees from south to east, and paint. */
export const cars: [at: Vec2, turn: number, paint: number][] = [
  // 285, where the photograph of 287 shows a red one
  [[2256.6, 1865.2], 166, 0],
  // 267, 271, 273 and 293. They stand clear of the bay windows.
  [[2186, 1847.1], -13, 6],
  [[2202.5, 1850.3], 167, 4],
  [[2207.2, 1852.2], 168, 3],
  [[2284.1, 1871.1], -14, 1],
]
const radians = (degrees: number) => (degrees * Math.PI) / 180
export const heading = radians
const body = ([x, z]: Vec2, turn: number): Outline => {
  const u = Math.sin(heading(turn)),
    v = Math.cos(heading(turn))
  const at = (along: number, across: number): Vec2 => [x + u * along + v * across, z + v * along - u * across]
  return [at(-2.15, -0.9), at(2.15, -0.9), at(2.15, 0.9), at(-2.15, 0.9)]
}
const square = ([x, z]: Vec2, half: number): Outline => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
/** Red shrub in a big pot at the front of 287. */
export const potted: Vec2 = [2263.9, 1867.9]

type Wall = NonNullable<PlacePlan['walls']>[number]
/** Boards of the rear gardens. */
export const fences: [name: string, line: Vec2[]][] = [
  // North side from the west. The first two follow the footway of Neville Road.
  [
    '265',
    [
      [2169, 1840.2],
      [2175.1, 1814.6],
      [2168.1, 1812.7],
      [2164.3, 1826.9],
    ],
  ],
  [
    '267',
    [
      [2180.1, 1841.3],
      [2187.5, 1809.8],
      [2196.6, 1811.9],
    ],
  ],
  [
    '269',
    [
      [2190.9, 1835.4],
      [2196.6, 1812],
      [2202.8, 1813.4],
    ],
  ],
  [
    '271',
    [
      [2197.9, 1842],
      [2206.3, 1813],
    ],
  ],
  [
    '273',
    [
      [2207.4, 1839.9],
      [2210.8, 1826.2],
    ],
  ],
  [
    '273-end',
    [
      [2213, 1817.4],
      [2214.8, 1809.4],
    ],
  ],
  [
    '275',
    [
      [2212.8, 1848.1],
      [2221.4, 1812.8],
    ],
  ],
  [
    '277',
    [
      [2224.4, 1839.4],
      [2230.3, 1815.1],
    ],
  ],
  [
    '279',
    [
      [2229.6, 1853],
      [2236.2, 1825.5],
    ],
  ],
  [
    '279-end',
    [
      [2237.8, 1819.2],
      [2238.3, 1817.1],
    ],
  ],
  [
    '281',
    [
      [2239.9, 1843],
      [2245.8, 1818.9],
    ],
  ],
  // The shed w1319843857 stands in this line.
  [
    '283',
    [
      [2244.2, 1856.2],
      [2246.5, 1846.3],
    ],
  ],
  [
    '283-end',
    [
      [2247.8, 1840.4],
      [2252.8, 1820.7],
    ],
  ],
  [
    '285',
    [
      [2253.5, 1851.1],
      [2260.4, 1822.5],
    ],
  ],
  [
    '291-end',
    [
      [2281.4, 1838.6],
      [2282.7, 1838.9],
    ],
  ],
  [
    '293',
    [
      [2286, 1855],
      [2289.4, 1840.6],
    ],
  ],
  [
    'north',
    [
      [2221.9, 1811.1],
      [2221.2, 1812.8],
      [2239.2, 1817.3],
      [2267.7, 1824.4],
      [2283.8, 1828.4],
    ],
  ],
  // Along Lichfield Road, and beside the way in to the house behind 293.
  [
    'lichfield',
    [
      [2295.8, 1854.4],
      [2298.6, 1842.5],
      [2292.8, 1840.9],
    ],
  ],
  [
    'way-in',
    [
      [2301.3, 1830.5],
      [2284.3, 1826.5],
      [2283.8, 1828.4],
    ],
  ],
  // South side from the east.
  [
    '276',
    [
      [2204.1, 1909.5],
      [2198.8, 1908.3],
      [2201.8, 1895.4],
    ],
  ],
  [
    '274',
    [
      [2198.9, 1908.3],
      [2193.6, 1907.1],
      [2197.1, 1892],
    ],
  ],
  [
    '272',
    [
      [2193.6, 1907.1],
      [2188.4, 1905.9],
    ],
  ],
  [
    '272-side',
    [
      [2184.9, 1921],
      [2191.9, 1890.8],
    ],
  ],
  [
    '270',
    [
      [2186.9, 1888.3],
      [2179.7, 1919.8],
    ],
  ],
  [
    '268',
    [
      [2181.4, 1888.2],
      [2174.5, 1918.6],
    ],
  ],
  [
    '266',
    [
      [2176.9, 1880.9],
      [2168.5, 1917.3],
    ],
  ],
  [
    '264',
    [
      [2169.1, 1887.3],
      [2162.5, 1916.1],
    ],
  ],
  [
    '262',
    [
      [2165, 1877.7],
      [2162.1, 1890.3],
    ],
  ],
  [
    '260',
    [
      [2157.2, 1885.2],
      [2151, 1913.3],
    ],
  ],
  [
    'south',
    [
      [2184.9, 1921],
      [2171.5, 1918],
      [2159.3, 1915.4],
      [2151, 1913.3],
    ],
  ],
]
/** The newer panels on both sides of 287, and the same along 291. */
export const panels: [name: string, line: Vec2[]][] = [
  [
    '287',
    [
      [2261.2, 1851.1],
      [2267.7, 1824.5],
    ],
  ],
  [
    '289',
    [
      [2270, 1850.3],
      [2275.8, 1826.4],
    ],
  ],
  [
    '291',
    [
      [2275.2, 1863.7],
      [2281.4, 1838.6],
      [2283.8, 1828.4],
    ],
  ],
]
/** Where the survey has something of 2 to 3 m along the line between two gardens. */
export const hedges: [name: string, line: Vec2[], height: number][] = [
  [
    '267-hedge',
    [
      [2186.6, 1824.5],
      [2188.2, 1816.3],
    ],
    2.4,
  ],
  [
    '273-hedge',
    [
      [2210.8, 1826.2],
      [2213, 1817.4],
    ],
    2.3,
  ],
  [
    '279-hedge',
    [
      [2236.2, 1825.5],
      [2237.8, 1819.2],
    ],
    2.2,
  ],
  [
    '262-hedge',
    [
      [2162.1, 1890.3],
      [2156.3, 1914.7],
    ],
    2.8,
  ],
]

/** Short piece at the pavement in front of 287, beside the way to its door. */
export const stub: Vec2[] = [
  [2262.5, 1869.3],
  [2264.0, 1869.7],
]

/** Slabs in the garden of 287: beside the fence, before the deck and before the garden room. */
export const paths: Vec2[][] = [
  [
    [2261.6, 1853.4],
    [2262.4, 1853.5],
    [2267.2, 1832.2],
    [2266.3, 1832.0],
  ],
  [
    [2264.2, 1845.5],
    [2270.5, 1846.9],
    [2270.6, 1846.2],
    [2264.4, 1844.9],
  ],
  [
    [2266.9, 1833.3],
    [2273.3, 1834.7],
    [2273.6, 1833.4],
    [2267.2, 1832.0],
  ],
]
/** Rails of its deck, from the middle of the rear wall for somebody in the garden. */
export const rails: Vec2[] = [
  [-3.1, -0.75],
  [1.15, 3.1],
]

export default {
  bounds: [2150, 1809, 2381, 1922],
  trees: [
    // Behind 277 and 279, then the row at the end of the gardens of 283 to 291
    [2227.6, 1825.2, 6.9, 4.6],
    [2230.2, 1820, 6.2, 4],
    [2248.6, 1817.2, 10, 2.8],
    [2262.8, 1821.4, 9.4, 3.3],
    [2274.5, 1823.4, 7, 2.6],
    [2279.7, 1824.8, 7.8, 2.6],
    // The birch at the path in the garden of 287, and a round shrub behind the house
    [2265.6, 1834.4, 10, 3.4, 'Betula'],
    // Beside the fence of 269 and 271, and in the gardens of 285 and 289
    [2202.6, 1826.6, 3.6, 4],
    [2256, 1847.6, 3.6, 2.6],
    [2263.9, 1841.4, 3.8, 2.4],
    // South side: behind 260, 262 and 274
    [2158, 1910.4, 7.6, 2.8],
    [2160, 1902.4, 6.2, 3],
    [2163.6, 1912.2, 6.2, 4.4],
    [2167, 1909.6, 8.8, 2.8],
    [2195.8, 1897.6, 4.6, 2.6],
  ],
  walls: [
    ...[...fences, ...panels].map(([name, line]): Wall => [name, line, 0.12, 1.8]),
    ['stub', stub, 0.12, 1.25],
    [
      'rail-east',
      [
        [2270.5, 1847.3],
        [2268.2, 1846.8],
      ],
      0.12,
      0.9,
    ],
    [
      'rail-west',
      [
        [2266.3, 1846.4],
        [2264.4, 1846.0],
      ],
      0.12,
      0.9,
    ],
    ...hedges.map(([name, line, height]): Wall => [name, line, 0.8, height]),
  ],
  solids: [
    ...cars.map(([at, turn], i): [string, Outline, number] => ['car-' + i, body(at, turn), 1.4]),
    ['pot', square(potted, 0.4), 1.6],
  ],
} satisfies PlacePlan
