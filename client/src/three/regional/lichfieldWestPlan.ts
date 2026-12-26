import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// The ground round the eight blocks of flats at the west end of the Lichfield Road estate:
// the parking court and lawn at the corner of Neville Road, the garages and paths behind 110
// to 180, trees and shrubs. The models draw them and navigation takes the solids from here,
// so keep drawing code out of this file.
//
// The corner is worked out from four views by John Sutton, matched to the walls in the map.
// Places are good to about 1.5 m, heights to 2 m:
// https://www.geograph.org.uk/photo/6115929 (April 2019)
// https://www.geograph.org.uk/photo/6725403 (January 2021)
// https://www.geograph.org.uk/photo/7370041 (December 2022)
// https://www.geograph.org.uk/photo/7729871 (March 2024)
// A fifth, matched in the same way, has the lawn between No 67 and the flats:
// https://www.geograph.org.uk/photo/8215463 (December 2025)
// The garages, their yard and lane and the paths are on the council's site plan of September
// 2023, and the garages are 2.3 m high in the Environment Agency survey flown on 11 December
// 2019. See estatePlan.ts. On the plan the lane comes from the road through an archway between
// 144 and 152. The models of those flats lack it, so the lane ends at their wall.

const corner = 'w173043293',
  court = 'w173044329',
  garageBlock = 'w173047006'

type Tree = { block: string; at: Vec2; h: number; r: number; clear: number; girth: number }
export const westTrees: Tree[] = [
  // Two large trees in the strip at the footway, cut back to knuckles in January 2021 and grown out since.
  { block: corner, at: [2230.4, 1582.4], h: 11.5, r: 3.7, clear: 3, girth: 0.25 },
  { block: corner, at: [2234.7, 1583.9], h: 10.6, r: 3.1, clear: 3.2, girth: 0.21 },
  // Small spreading tree on the lawn
  { block: corner, at: [2232.1, 1573.6], h: 5.8, r: 2.7, clear: 1.6, girth: 0.12 },
  // Tall tree against the fence of No 67. Its limbs are in the survey of 2019 within a metre of here.
  { block: corner, at: [2207.9, 1572.8], h: 15.2, r: 5, clear: 5.6, girth: 0.3 },
]

/** Loose shrubs along the walls: middle, size and colour. */
export const westShrubs: { block: string; at: Vec2; size: number; tint: string }[] = [
  // Under the windows of the end unit of 69–79 and of 81–91
  { block: corner, at: [2228.6, 1571.4], size: 1.7, tint: '#4e6b3c' },
  { block: corner, at: [2230.5, 1570.3], size: 1.5, tint: '#6a8242' },
  { block: corner, at: [2232.3, 1569.3], size: 1.3, tint: '#5d7a40' },
  { block: corner, at: [2234.2, 1568.4], size: 1.6, tint: '#a3a548' },
  { block: corner, at: [2237.6, 1566.3], size: 1.1, tint: '#b0ac4a' },
  // Low plant at the foot of the gable by the footway
  { block: corner, at: [2219.9, 1579.95], size: 0.5, tint: '#4f7040' },
]

/** Cars in the court beside the stair of 93–103, as examples: middle, turn of the nose and paint. */
const along = Math.atan2(0.495, 0.867)
export const westCars: { block: string; centre: Vec2; yaw: number; paint: number }[] = [
  { block: court, centre: [2239.2, 1579.2], yaw: along, paint: 5 },
  { block: court, centre: [2237, 1580.4], yaw: along + Math.PI, paint: 0 },
]

/** Tarmac of the court and of the garage yard, in pieces which share their edges. */
export const westTarmac: { block: string; ring: Vec2[] }[] = [
  {
    block: corner,
    ring: [
      [2224.8, 1582.3],
      [2228.8, 1583.8],
      [2229.9, 1580.8],
      [2228.1, 1577.3],
    ],
  },
  {
    block: corner,
    ring: [
      [2228.1, 1577.3],
      [2229.9, 1580.8],
      [2234.7, 1582.6],
      [2232.6, 1579],
    ],
  },
  {
    block: corner,
    ring: [
      [2238.6, 1575.6],
      [2232.6, 1579],
      [2234.7, 1582.6],
      [2236, 1584.9],
      [2241.9, 1581.5],
    ],
  },
  // The yard west of the garages, up to the path at 132 and nearly to the back fence
  {
    block: garageBlock,
    ring: [
      [2257.3, 1772],
      [2260.8, 1757.8],
      [2264.5, 1758.8],
      [2265.7, 1754.5],
      [2271.75, 1755.9],
      [2271.6, 1756.55],
      [2274, 1757.15],
      [2274, 1757.9],
      [2270.5, 1769.9],
      [2267.9, 1772.3],
      [2261.8, 1773.1],
    ],
  },
  // The lane past the south end of the garages to the flats over the archway
  {
    block: garageBlock,
    ring: [
      [2267.9, 1772.3],
      [2270.5, 1769.9],
      [2275.2, 1771.2],
      [2277.7, 1771.4],
      [2278.4, 1774.75],
    ],
  },
  {
    block: garageBlock,
    ring: [
      [2278.4, 1774.75],
      [2277.7, 1771.4],
      [2288.3, 1773.8],
      [2291.7, 1774.7],
      [2295.35, 1775.9],
      [2294.72, 1778.4],
      [2290.8, 1777.9],
      [2285.5, 1776.5],
    ],
  },
]
/** Low concrete edge between the court and the lawn behind it. */
export const westKerb: { block: string; line: Vec2[] } = {
  block: corner,
  line: [
    [2228.1, 1577.3],
    [2232.6, 1579],
    [2238.6, 1575.6],
  ],
}
/** Tarmac paths which the map leaves out: middle line and width. */
export const westPaths: { block: string; line: Vec2[]; wide: number }[] = [
  // From the footway to the stair of 93–103. Grass runs up to the wall of 69–79 without a path.
  {
    block: court,
    line: [
      [2243.7, 1582],
      [2236.1, 1586.3],
    ],
    wide: 1.6,
  },
  // Along both sides of 110 to 132 and round the south gable
  {
    block: 'w173047004',
    line: [
      [2283.8, 1711.2],
      [2278.4, 1732.6],
      [2275.9, 1742.2],
    ],
    wide: 1.5,
  },
  {
    block: garageBlock,
    line: [
      [2275, 1745.9],
      [2272.5, 1756],
      [2281.7, 1758.3],
      [2287.6, 1735],
      [2289.4, 1728],
    ],
    wide: 1.5,
  },
  // On past the end unit of 134–144 to the footway of the road, and to the path at 98
  {
    block: garageBlock,
    line: [
      [2281.7, 1758.3],
      [2287.9, 1758.8],
      [2296.6, 1759.6],
      [2298.2, 1754.8],
      [2309.3, 1757.5],
      [2317.6, 1759.5],
    ],
    wide: 1.8,
  },
  {
    block: garageBlock,
    line: [
      [2298.2, 1754.8],
      [2297.4, 1747.6],
      [2297.2, 1742.1],
    ],
    wide: 1.6,
  },
  // From the lane to the passages beside the archway
  {
    block: garageBlock,
    line: [
      [2292, 1774.9],
      [2292.7, 1773.3],
      [2294.6, 1772.3],
      [2296, 1769.7],
    ],
    wide: 1.3,
  },
  {
    block: garageBlock,
    line: [
      [2290.9, 1777.8],
      [2291.9, 1780.2],
      [2292.6, 1782],
      [2291.6, 1786.5],
    ],
    wide: 1.4,
  },
  {
    block: garageBlock,
    line: [
      [2291.6, 1786.5],
      [2275.8, 1782.6],
    ],
    wide: 1.4,
  },
  // Round 158 to 168 and along the gardens to the end unit of 170–180
  {
    block: 'w173047003',
    line: [
      [2261, 1800.8],
      [2262.4, 1795.2],
      [2267.7, 1772.8],
      [2277.7, 1775.1],
      [2275.4, 1784.2],
    ],
    wide: 1.5,
  },
  // Along the inner court from 170 to 158, and across it to 146
  {
    block: 'w173047005',
    line: [
      [2268.4, 1812.2],
      [2272, 1797.7],
      [2273.7, 1790.8],
    ],
    wide: 1.5,
  },
  {
    block: 'w173047005',
    line: [
      [2269.6, 1809.3],
      [2282.6, 1810.6],
      [2285.6, 1804.2],
      [2292.2, 1800.2],
      [2293.4, 1797.9],
    ],
    wide: 1.6,
  },
]
/** Six posts beside the path to the road, dots on the site plan. Timber is an estimate. */
export const westPosts: Vec2[] = [
  [2301.5, 1754.2],
  [2304.1, 1754.7],
  [2306.6, 1755.2],
  [2309, 1755.8],
  [2311.2, 1756.3],
  [2313.2, 1756.9],
]

/**
 * Dark upright boards between the lawn and No 67, low beside the house. The rear part is an
 * estimate, up to the fence across the end of that garden.
 */
export const westFences: { block: string; line: Vec2[]; high: number }[] = [
  {
    block: corner,
    line: [
      [2206.4, 1575.5],
      [2210.55, 1564.15],
    ],
    high: 0.92,
  },
  {
    block: corner,
    line: [
      [2210.55, 1564.15],
      [2213.9, 1552.7],
    ],
    high: 1.75,
  },
]
/** Short timber post at the edge of that lawn. */
export const westStub = { block: corner, at: [2218, 1578.6] as Vec2, high: 0.45 }
/**
 * Kerb at the west corner of Neville Road, from that road to Lichfield Road, with double yellow
 * lines. The photograph has their end in Lichfield Road. Their length in Neville Road is an estimate.
 */
export const westLines: { block: string; kerb: Vec2[] } = {
  block: corner,
  kerb: [
    [2227.27, 1602.54],
    [2229.16, 1593.74],
    [2220.7, 1590.66],
  ],
}

/** The row of five garages between 132 and 158. Their doors look west to the yard. The paints are estimates. */
export const westGarages = {
  block: garageBlock,
  /** Corners in order: north-west, north-east, south-east and south-west. */
  ring: [
    [2274, 1757.9],
    [2278.6, 1759.2],
    [2275.2, 1771.2],
    [2270.5, 1769.9],
  ] as [Vec2, Vec2, Vec2, Vec2],
  high: 2.3,
  doors: ['#e4e4de', '#e4e4de', '#2f5c86', '#e4e4de', '#8b8f8f'],
}

/** What a walker cannot pass. */
export const lichfieldWestEdges = [
  ...westTrees.map(({ block, at: [x, z], girth }, i) => ({
    ...boundarySpan([x - girth * 0.9, z], [x + girth * 0.9, z], 'square'),
    id: block + '-tree-' + i,
    height: 3,
  })),
  ...westShrubs.map(({ block, at: [x, z], size }, i) => ({
    ...boundarySpan([x - size * 0.4, z], [x + size * 0.4, z], 'square'),
    id: block + '-shrub-' + i,
    height: size * 0.9,
  })),
  ...westCars.map(({ block, centre: [x, z], yaw }, i) => ({
    ...boundarySpan(
      [x - 2.2 * Math.sin(yaw), z - 2.2 * Math.cos(yaw)],
      [x + 2.2 * Math.sin(yaw), z + 2.2 * Math.cos(yaw)],
      1.72
    ),
    id: block + '-car-' + i,
    height: 1.45,
  })),
  ...westPosts.map(([x, z], i) => ({
    ...boundarySpan([x - 0.07, z], [x + 0.07, z], 'square'),
    id: garageBlock + '-post-' + i,
    height: 0.95,
  })),
  ...westFences.map(({ block, line: [a, b], high }, i) => ({
    ...boundarySpan(a, b, 0.1),
    id: block + '-fence-' + i,
    height: high,
  })),
  {
    ...boundarySpan([westStub.at[0] - 0.05, westStub.at[1]], [westStub.at[0] + 0.05, westStub.at[1]], 'square'),
    id: westStub.block + '-stub',
    height: westStub.high,
  },
  { ...garageSpan(), id: garageBlock + '-garages', height: westGarages.high },
]
function garageSpan() {
  const [a, b, c, d] = westGarages.ring
  const middle = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  return boundarySpan(middle(a, b), middle(d, c), Math.hypot(b[0] - a[0], b[1] - a[1]))
}
