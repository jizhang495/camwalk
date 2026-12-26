import type { Vec2 } from '../../../../geo'
import { solids, type ParkedCar, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Ground of the estate at the east end of Sleaford Street and of Ivy Court. Figures only,
// because the route planner loads this file. places/sleafordEstate.ts draws it.
//
// Seen in undated photographs from above and from the lawn with an offer of 112 Sleaford
// Street, https://street.co.uk, online on 25 December 2026: the end of the road with its kerbs and
// lines, the car park, slabs, lawn, shelter, bed, bins, both hedges and the paved mouth of
// Ivy Court. They are placed from the outlines of the blocks, give or take a metre.
// Seen in the Environment Agency 1 m height survey, flown on 11 December 2019: the other
// hedges, the trees and the rows of cars north of 50 to 70.
// Estimated: the surface of that northern car park, the ground of Ivy Court, and all planting.

/** Kerb of the arm from its end, along its west side to the corner of the older road. */
export const westKerb: Vec2[] = [
  [1799.3, 60.1],
  [1795.6, 60.1],
  [1795.8, 45],
  [1796.1, 30],
  [1795.9, 21.6],
  [1795.2, 19.4],
  [1794.5, 18.35],
  [1793.3, 17.92],
]
export const westBack: Vec2[] = [
  [1799.3, 62.45],
  [1794.1, 62.45],
  [1794.15, 45],
  [1794.15, 30],
  [1794.15, 22],
  [1794.1, 20.6],
  [1793.9, 19.6],
  [1793.4, 19.4],
]
/** The other side, from the corner to the car park. Parking bays lie flush behind it. */
export const eastKerb: Vec2[] = [
  [1803.2, 14.9],
  [1801, 16.8],
  [1800.4, 19.4],
  [1800.3, 45.5],
  [1800, 48.6],
]
export const road: Vec2[] = [
  ...westKerb,
  [1794.6, 16.4],
  [1802.4, 13.6],
  ...eastKerb,
  [1804.6, 48.6],
  [1804.6, 53.4],
  [1799.3, 53.4],
]
/** Concrete of the car park in front of 94 to 102, and of the bays beside the arm. */
export const yard: Vec2[] = [
  [1804.6, 58.2],
  [1804.6, 53.4],
  [1804.6, 48.6],
  [1806.4, 47.5],
  [1806.4, 43.6],
  [1826.8, 43.6],
  [1822.2, 58.2],
]
export const bays: Vec2[] = [
  [1800.3, 22],
  [1806.2, 22],
  [1806.2, 41],
  [1800.3, 41],
]
/** Car park between Sleaford Street and 50 to 70, and the bay behind the hedge at its east end. */
export const north: Vec2[] = [
  [1745, 18.6],
  [1757.5, 20.3],
  [1767.6, 23.1],
  [1778.4, 22.7],
  [1787.4, 21.2],
  [1787.4, 30.9],
  [1745, 30.9],
]
export const northBay: Vec2[] = [
  [1789.8, 27.4],
  [1794.15, 27.4],
  [1794.15, 30.9],
  [1789.8, 30.9],
]

/** Slabs along the fronts, as [outline]. */
export const slabs: Vec2[][] = [
  // 50 to 70, and through the gap beside 82
  [[1741, 31], [1794, 31], [1794, 34], [1789.6, 33.9], [1775.5, 34.6], [1770.1, 34.5], [1767.9, 34.8], [1763.4, 34.6], [1741.1, 32.7]], // prettier-ignore
  [[1767.9, 34.8], [1770.1, 34.5], [1769.9, 43.9], [1767.5, 44.3]], // prettier-ignore
  // 72 to 92
  [[1740.6, 42.1], [1753.8, 42.7], [1767.5, 44.3], [1769.9, 43.9], [1775.3, 44], [1789.4, 43.4], [1794, 43.5], [1794, 46.6], [1767, 47.1], [1753.6, 45.8], [1740.6, 45]], // prettier-ignore
  // 94 to 102
  [[1799.3, 60.15], [1804.6, 60.15], [1804.6, 58.2], [1822.2, 58.2], [1820.9, 62.5], [1799.3, 62.55]], // prettier-ignore
  // 104 to 112, and the path to the shelter
  [[1796, 72.9], [1819.9, 72.8], [1818.9, 74.7], [1802.6, 74.7], [1802.2, 83.2], [1800.8, 83.2], [1801.1, 74.7], [1796, 74.7]], // prettier-ignore
  // 114 to 124, and round the north end to 126 to 136
  [[1812, 20.2], [1828.5, 36.6], [1826.9, 38.1], [1810.4, 21.7], [1810.4, 17.9], [1816.4, 11.4], [1816.4, 15.8]], // prettier-ignore
  [[1820.9, 11.3], [1816.4, 15.8], [1816.4, 11.4], [1818.4, 10.5], [1822.9, 7.3], [1823.6, 10.6], [1839.1, 26], [1837.4, 27.7]], // prettier-ignore
  // Round 51 to 61, down to the pavement
  [[1772.3, -0.3], [1775.9, 12.2], [1776.3, 13.65], [1774.6, 14.1], [1770.6, 0.2], [1771.9, -1.65]], // prettier-ignore
  [
    [1775.9, 12.2],
    [1783.6, 10.05],
    [1784, 11.5],
    [1776.3, 13.65],
  ],
  [[1780.15, -2.5], [1781.9, -3], [1785.45, 9.9], [1784, 11.5], [1783.6, 10.05]], // prettier-ignore
  [[1772.3, -0.3], [1771.9, -1.65], [1779.8, -3.9], [1781.9, -3], [1780.15, -2.5]], // prettier-ignore
  // Round 63 to 77
  [[1805.2, 1.7], [1807.6, 5.9], [1806.2, 8.1], [1803.6, 2.6]], // prettier-ignore
  [[1798.6, -9.5], [1805.2, 1.7], [1803.6, 2.6], [1796.9, -8.5]], // prettier-ignore
  [[1806.7, -14.6], [1808.2, -15.5], [1818, -0.1], [1816.2, 0.3]], // prettier-ignore
  [[1798.6, -9.5], [1796.9, -8.5], [1796.4, -10], [1805.9, -16.2], [1808.2, -15.5], [1806.7, -14.6]], // prettier-ignore
]

/** Blocks of Ivy Court, from the pavement of the arm to the walls. The drives of the kit lie on them. */
export const court: Vec2[] = [
  [1794.1, 57.6],
  [1794.1, 61.7],
  [1772.8, 61.7],
  [1772.55, 78.4],
  [1759.9, 78.4],
  [1759.9, 72.35],
  [1755.35, 72.35],
  [1755.55, 57.6],
]

type Hedge = [name: string, line: Vec2[], depth: number, height: number]
export const hedges: Hedge[] = [
  // Round the lawn before 114 to 124
  ['lawn', [[1807.6, 18.4], [1807.4, 42.4], [1828.4, 42.4], [1828.6, 39.4]], 1.1, 1.5], // prettier-ignore
  // Between the lawn of 72 to 92 and Ivy Court
  [
    'court-west',
    [
      [1741.5, 51.6],
      [1752, 51.8],
    ],
    1.8,
    1.9,
  ],
  [
    'court-middle',
    [
      [1752.6, 53.2],
      [1776, 53.4],
    ],
    1.5,
    1.3,
  ],
  [
    'court-east',
    [
      [1776.6, 54.4],
      [1792.4, 54.6],
    ],
    2,
    1.7,
  ],
  [
    'north',
    [
      [1788.5, 21.6],
      [1788.5, 30.7],
    ],
    1,
    1,
  ],
  // Clipped block with the bins round it
  [
    'bed',
    [
      [1800.1, 56.9],
      [1803.9, 56.9],
    ],
    5.6,
    1.35,
  ],
  // Behind the shelter and the lawn of 104 to 112
  [
    'shelter',
    [
      [1797.6, 75.6],
      [1799.4, 78.4],
    ],
    2,
    1.3,
  ],
  // Along Vera's Way and round the lawn west of 51 to 55
  ['vera', [[1756, 0], [1777, -8.1], [1799, -16.6]], 1.1, 1.9], // prettier-ignore
  ['lawn-west', [[1754.6, 1.6], [1752.6, 8.4], [1760.6, 10.9], [1768.6, 13]], 0.8, 1], // prettier-ignore
  // Along the railway
  [
    'railway-north',
    [
      [1846.6, 9.5],
      [1843.4, 20],
      [1841, 27],
    ],
    1.6,
    3,
  ],
  [
    'railway-middle',
    [
      [1839.2, 31],
      [1833.6, 44],
      [1830.2, 53],
      [1826.7, 62],
    ],
    1.4,
    2.6,
  ],
  [
    'railway-south',
    [
      [1826.2, 63.4],
      [1822.4, 72.2],
      [1817.6, 83],
      [1811, 98.5],
    ],
    2.2,
    2.4,
  ],
]

const turned = Math.PI / 2
export const cars: ParkedCar[] = [
  // Before 94 to 102 on both sides of the lane, and beside the arm
  { at: [1810.6, 55.8], yaw: turned, paint: 2 },
  { at: [1815.3, 55.8], yaw: -turned, paint: 0 },
  { at: [1817.7, 55.8], yaw: turned, paint: 5 },
  { at: [1812.8, 45.7], yaw: turned, paint: 1 },
  { at: [1803.4, 25.4], yaw: 0, paint: 3 },
  { at: [1803.5, 33.6], yaw: Math.PI, paint: 6 },
  { at: [1803.4, 38.2], yaw: 0, paint: 4 },
  // North of 50 to 70
  { at: [1747.6, 21.6], yaw: 0, paint: 4 },
  { at: [1747.5, 26.7], yaw: Math.PI, paint: 1 },
  { at: [1757.4, 23], yaw: turned, paint: 0 },
  { at: [1762.3, 24.4], yaw: -turned, paint: 2 },
  { at: [1771.3, 25.8], yaw: turned, paint: 6 },
  { at: [1784.9, 27.2], yaw: 0, paint: 5 },
  // Ivy Court
  { at: [1769.8, 66.9], yaw: 0, paint: 1 },
  { at: [1769.9, 71.8], yaw: Math.PI, paint: 3 },
  { at: [1758.3, 65.4], yaw: 0, paint: 0 },
]
export const bins: Thing[] = [
  // Along the end wall of 70 and 72
  ...[1, 2, 2, 0, 1, 2, 1, 1, 0, 1, 1, 2, 0, 1].map(
    (kind, i): Thing => ({ at: [1794.42, 34.7 + i * 0.63], yaw: turned + 0.03 * ((i % 3) - 1), kind })
  ),
  // Round the clipped bed
  ...[2, 2, 2, 1, 0, 2, 1].map((kind, i): Thing => {
    const a = -0.25 + i * 0.27
    return { at: [1800.4 + 5.1 * Math.cos(a), 57.2 - 4 * Math.sin(a)], yaw: turned + a, kind }
  }),
]
export const lamps: [at: Vec2, yaw: number][] = [
  [[1793.6, 51.4], 0],
  [[1794.4, 25.6], 0],
  [[1807.1, 16.3], turned],
]
/** Middle of the cycle shelters, then the direction in which they open. */
export const shelters: [at: Vec2, yaw: number][] = [[[1799.6, 81.6], -turned]]
/** Those below it stand across the path. */
export const cycles: Thing[] = [80.8, 81.5, 82.2].map((z, i) => ({
  at: [1799.85, z],
  yaw: i % 2 ? Math.PI : 0,
  kind: 2 * i + 1,
}))
/** Shrubs at the walls between the porches: place and size. */
export const shrubs: [x: number, z: number, size: number][] = [
  [1799.4, 73.5, 0.75],
  [1801.35, 73.55, 1.05],
  [1801.8, 73.6, 0.8],
  [1808.6, 73.4, 0.6],
  [1744.2, 42.9, 0.7],
  [1757.6, 43.6, 0.65],
  [1766.8, 44.9, 0.7],
  [1772, 44.5, 0.6],
  [1777.8, 44.5, 0.8],
  [1786.6, 44.1, 0.6],
  [1758.6, 33.7, 0.6],
  [1784.6, 33.4, 0.6],
  [1802.6, 44.6, 1.3],
  [1804.8, 45.6, 1.2],
  [1803.2, 47, 1.1],
  [1802.3, 42.3, 1.1],
  [1791.4, 52, 0.9],
  // Beside the end wall of 63
  [1809.8, 3.7, 0.9],
  [1811, 3.1, 0.8],
]

export default {
  bounds: [1740, -18, 1850, 101],
  ways: ['w3987015', 'w48468230'],
  unraised: ['w3987015', 'w48468230'],
  kerbs: {
    w3987015: {
      1: [
        [6, 1.6, 3.2],
        [8.6, 1.8, 3.6],
        [45.2, 0.6, 2.1],
      ],
      [-1]: [
        [6, 3.4, 5],
        [8.6, 2.5, 4],
        [45.2, 3.8, 5.4],
      ],
    },
  },
  trees: [
    [1803.4, 45.2, 8, 7],
    [1818.6, 41.7, 7, 5],
    [1806.2, 29.4, 7, 3.4],
    [1827.6, 5.8, 9, 5],
    [1789.4, 8.4, 5, 3],
    [1743.3, 19, 8, 3.4],
  ],
  walls: hedges,
  solids: [
    ...solids.cars(cars),
    ...solids.bins(bins),
    ...shelters.map(([[x, z]], i): NonNullable<PlacePlan['solids']>[number] => [
      'shelter-' + i,
      [
        [x - 0.95, z - 1.3],
        [x + 0.95, z - 1.3],
        [x + 0.95, z + 1.3],
        [x - 0.95, z + 1.3],
      ],
      2,
    ]),
  ],
} satisfies PlacePlan
