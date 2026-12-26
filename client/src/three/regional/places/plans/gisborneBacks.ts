import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, type Edge, type Shed, type Yard } from '../../yardPlan'

// Back gardens of Perne Avenue from 38 to 69 and of Langham Road from 44 to 61.
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019: the line where
// the gardens of two streets meet, six of the hedges between them, the trees with their
// heights, and the sheds and garden rooms. The survey lies about 2 m east and 3 m south of
// the mapped houses and is moved by that here.
// Estimates: the other fences, which carry on the party walls and the middle of each gap
// between two pairs, their boards, all paving, beds and doors of sheds.
type Row = {
  /** A point on the road axis, and the direction in which `along` counts. */
  from: Vec2
  to: Vec2
  /** Gardens lie to the right (1) or left (-1) of that direction. */
  side: 1 | -1
  /** Homes: both ends of the house along the road and the back of its deepest room from the axis. */
  homes: [left: number, right: number, back: number][]
  /** Lines between two gardens: along the road, and where they leave the houses. */
  between: [along: number, start: number, hedge?: number][]
  /** Where the gardens end, on the map. */
  end: Vec2[]
}
const gisborne: Vec2 = [2174, 1467.3],
  langham: Vec2 = [2241.4, 1391.3]
/** The gardens of the two streets meet here, from the bungalow at 35 Gisborne Road eastwards. */
const meeting: Vec2[] = [
  [2234.6, 1439.4],
  [2243.5, 1441.6],
  [2257, 1449.3],
  [2271, 1455.2],
  [2285, 1459],
  [2297, 1462],
  [2310, 1466.8],
]
export const rows: Record<'perneNorth' | 'perneSouth' | 'langhamSouth' | 'langhamNorth', Row> = {
  perneNorth: {
    from: gisborne,
    to: [2375.1, 1541.7],
    side: -1,
    homes: [
      [25.9, 31.4, 18.1],
      [31.4, 37.6, 22.1],
      [41.5, 47.1, 16.4],
      [47.1, 53.4, 18],
      [55.9, 61.6, 22.1],
      [61.6, 67.8, 22.3],
      [70.5, 75.8, 20.1],
      [75.8, 82.3, 20.2],
      [83.6, 89.4, 19.3],
      [89.4, 95.5, 16.5],
      [97.9, 103.5, 16.5],
      [103.5, 109.4, 19.3],
      [112.9, 119, 15.9],
      [119, 125.2, 16.2],
    ],
    between: [
      [24.3, 15.6],
      [31.4, 21.7],
      [39.6, 15.4],
      [47.1, 16.5],
      [54, 15.3, 1.9],
      [61.6, 22.2],
      [69.1, 14.6],
      [75.8, 20],
      [82.9, 15.3],
      [89.4, 19.2],
      [96.7, 15.5, 1.8],
      [103.5, 16.6],
      [111.2, 14.9, 1.9],
      [119, 16.1],
      [126.8, 15.2],
    ],
    // Boards along Gisborne Road and beside 35 close the first gardens.
    end: [[2208.5, 1437.6], [2215.3, 1429.8], [2222.6, 1433.9], ...meeting],
  },
  perneSouth: {
    from: gisborne,
    to: [2375.1, 1541.7],
    side: 1,
    homes: [
      [-1.8, 8.4, 19.5],
      [8.4, 14.4, 20],
      [18.2, 23.8, 21.7],
      [23.8, 31.3, 21.8],
      [34.4, 39.9, 19.6],
      [39.9, 46.2, 22.2],
      [50.3, 55.8, 20.5],
      [55.8, 62.8, 21.5],
      [65.7, 71.2, 23.6],
      [71.2, 77.5, 20.9],
      [81.5, 87.4, 23.1],
      [87.4, 93.7, 23.2],
      [97.5, 103.2, 21.1],
      [103.2, 109.1, 18.6],
      [113.5, 119.1, 21],
      [119.1, 125.2, 21.1],
    ],
    between: [
      [8.4, 19.9],
      [16.3, 17],
      [23.8, 21.7, 1.8],
      [32.9, 14.6],
      [39.9, 18],
      [48.2, 17.1],
      [55.8, 21.1],
      [64.3, 17.2],
      [71.2, 20.9],
      [79.5, 17.2],
      [87.4, 23.1],
      [95.6, 17.5],
      [103.2, 20.8, 1.9],
      [111.3, 17.6],
      [119.1, 21],
      [127.1, 17.9],
    ],
    // The fence of Hawkes House closes the first three gardens.
    end: [
      [2159.6, 1502.6],
      [2179.7, 1509.9],
      [2178.3, 1517.2],
      [2190.5, 1525],
      [2205, 1531.2],
      [2222, 1537.5],
      [2236, 1543.8],
      [2250, 1548.2],
      [2262, 1553.5],
      [2276, 1558.6],
      [2282.2, 1561.2],
    ],
  },
  langhamSouth: {
    from: langham,
    to: [2346.1, 1430.8],
    side: 1,
    homes: [
      [1.6, 6.7, 17.5],
      [6.7, 13.2, 17.4],
      [15.9, 21.5, 18],
      [21.5, 27.6, 17.9],
      [29.7, 35.5, 20.1],
      [35.5, 41.6, 23.2],
      [43.4, 49.3, 21.4],
      [49.3, 55.1, 17.4],
    ],
    between: [
      [6.7, 17.4],
      [14.5, 14.9, 1.9],
      [21.5, 17.9],
      [28.7, 14.8],
      [35.5, 20],
      [42.5, 14.6],
      [49.3, 21.3],
      [57.2, 14.7],
    ],
    // The bungalow at 35 Gisborne Road takes the end of the first two gardens.
    end: [[2228.6, 1414.4], [2232.9, 1416.2], [2241.2, 1419.5], ...meeting],
  },
  langhamNorth: {
    from: langham,
    to: [2346.1, 1430.8],
    side: -1,
    homes: [
      // The fence along the road cuts the garden of 56 off at 13.4 m.
      [13.5, 15.7, 22],
      [15.7, 21.6, 23.4],
      [22.8, 30.1, 22.4],
      [32.2, 38.8, 20.2],
      [38.8, 44.8, 19.1],
    ],
    between: [
      [15.7, 23.3],
      [22.4, 22.5],
      [31.2, 17.9],
      [38.8, 19],
    ],
    // Boards along Gisborne Road, then from the back of the garage beside 31.
    end: [
      [2262, 1374.8],
      [2269.6, 1363.6],
      [2274.6, 1366.3],
      [2291.5, 1369.2],
      [2297.8, 1371.4],
    ],
  },
}

/** Metres along the road of a row and into its gardens, as a place on the map. */
export function spot({ from: [x, z], to: [p, q], side }: Row, along: number, deep: number): Vec2 {
  const d = Math.hypot(p - x, q - z),
    [u, v] = [(p - x) / d, (q - z) / d]
  return [x + u * along - side * v * deep, z + v * along + side * u * deep]
}
/** Distance from the road axis to the end of the garden. */
export function depthAt(row: Row, along: number) {
  const [x, z] = spot(row, along, 0),
    [p, q] = spot(row, along, 1)
  const [u, v] = [p - x, q - z]
  for (const [i, [c, d]] of row.end.slice(1).entries()) {
    const [a, b] = row.end[i],
      k = u * (d - b) - v * (c - a)
    const t = ((a - x) * (d - b) - (b - z) * (c - a)) / k,
      share = ((a - x) * v - (b - z) * u) / k
    if (t > 12 && share > -0.02 && share < 1.02) return t
  }
  return undefined
}

const timber = ['#7d7160', '#71675a', '#857968', '#675e50', '#80735f', '#787062'],
  privet = ['#55713f', '#4c6a3c', '#5f7a45'],
  slabs = ['flags:#b9b1a1', 'brick:#8d6c5b', 'flags:#a8a59c', 'flags:#c2b59d', 'aggregate:#b9ab92']
function gardens(row: Row, seed: number): Yard {
  const edges: Edge[] = row.between.map(([along, start, hedge], i) => {
    const n = seed + i * 5,
      line = [spot(row, along, start), spot(row, along, (depthAt(row, along) ?? 36) - 0.06)]
    return hedge
      ? { kind: 'hedge', line, height: hedge, tint: privet[n % 3], depth: 0.8 }
      : { kind: 'board', line, height: 1.55 + (n % 4) * 0.1, tint: timber[n % 6] }
  })
  const paving = row.homes.map(([l, r, back], i) => {
    const n = seed + i * 7,
      out = Math.min(back + 1.6 + (n % 4) * 0.5, (depthAt(row, (l + r) / 2) ?? 36) - 1.5)
    return {
      ring: [
        [l + 0.1, back - 3],
        [r - 0.1, back - 3],
        [r - 0.1, out],
        [l + 0.1, out],
      ].map(([s, deep]) => spot(row, s, deep)),
      finish: slabs[n % slabs.length],
      y: -0.03,
    }
  })
  return { edges, paving }
}

/** Shed on the ground of one garden. Its door looks back at the house. */
const shed = (
  row: Row,
  along: number,
  deep: number,
  size: Shed['size'],
  walls = 'matte:#8d7a5f',
  roof = 'matte:#6b6a66'
): Shed => {
  const at = spot(row, along, deep),
    [x, z] = spot(row, along, deep - 1)
  return { at, yaw: Math.atan2(x - at[0], z - at[1]), size, walls, roof }
}
const { perneNorth, perneSouth, langhamSouth, langhamNorth } = rows
const parts = [
  gardens(perneNorth, 1),
  gardens(perneSouth, 4),
  gardens(langhamSouth, 2),
  gardens(langhamNorth, 3),
]
const overgrown = (line: Vec2[], height: number, depth: number, tint = '#5c7a44'): Edge => ({
  kind: 'leaves',
  line,
  height,
  depth,
  tint,
})
const board = (line: Vec2[], tint: string, height = 1.75): Edge => ({ kind: 'board', line, height, tint })

export const yard: Yard = {
  paving: parts.flatMap(({ paving = [] }) => paving),
  edges: [
    ...parts.flatMap(({ edges = [] }) => edges),
    board(meeting, '#7d7060'),
    board([[2222.6, 1433.9], meeting[0]], '#7b6f5e'),
    board([...langhamSouth.end.slice(0, 3), meeting[0]], '#7f7462'),
    board(perneSouth.end.slice(1), '#776c55'),
    // Beside Gisborne Road, from the back of 56 to the garage, as in the view of 2009.
    {
      kind: 'palings',
      line: langhamNorth.end.slice(0, 2),
      height: 1.7,
      tint: '#857766',
    },
    // Behind 31 the survey has a hedge. The boards of 46 and 44 follow.
    { kind: 'hedge', line: langhamNorth.end.slice(2, 4), height: 1.9, tint: '#4f6b3c', depth: 0.8 },
    board(langhamNorth.end.slice(3), '#7b705f'),
    board([spot(langhamNorth, 45.6, 18), spot(langhamNorth, 45.6, 54.6)], '#81745f'),
    // Between the yard of 30 and 31 and the garden of 29.
    board([[2294, 1350.2], spot(langhamNorth, 45.6, 54.6)], '#7d7263'),
    // Shrubs grown together at the ends of gardens.
    overgrown(
      [
        [2238.6, 1438.6],
        [2246, 1441.2],
      ],
      2.3,
      1.8
    ),
    overgrown(
      [
        [2284.8, 1457.4],
        [2297.4, 1460.4],
      ],
      2.6,
      1.7,
      '#557341'
    ),
    overgrown(
      [
        [2219.6, 1436.6],
        [2225.2, 1438.4],
      ],
      2.2,
      1.7,
      '#66804a'
    ),
    overgrown(
      [
        [2269.4, 1528.4],
        [2269.2, 1535.6],
      ],
      2.2,
      1.6,
      '#60804a'
    ),
  ],
  sheds: [
    shed(perneNorth, 66, 27, [4.4, 6, 2.4, 2.4], 'matte:#9a8a70'),
    shed(perneNorth, 85.2, 23.8, [2.6, 3.4, 1.9, 2.3]),
    shed(perneNorth, 94.4, 21.2, [2.6, 3, 1.95, 2.4], 'matte:#7b6a52'),
    // A garden room as wide as its garden, and a brick store with a tiled roof.
    shed(perneSouth, 91.4, 44.3, [6.2, 6.2, 3.3, 3.3], 'render:#d8d2c3', 'matte:#5d5c59'),
    shed(perneSouth, 36.4, 27, [3.2, 6.2, 2.3, 3.1], 'gault:#ab9e7a', 'plain:#5a4b3d'),
    shed(perneSouth, 45, 25.6, [3.4, 3.8, 2, 2.5]),
    shed(perneSouth, 36.4, 45.2, [4.6, 3, 2, 2.5], 'matte:#84755b'),
    shed(perneSouth, 124.9, 31, [2.8, 3.4, 1.95, 2.35], 'matte:#7f7259'),
    shed(langhamNorth, 28.6, 31, [2.2, 4.4, 1.95, 2.5], 'matte:#857357'),
    // Three flat roofs in a cross at the end of the gardens of 44 and its neighbour.
    shed(langhamNorth, 51.6, 47.4, [11, 5.4, 2.4, 2.4], 'matte:#94866f', 'matte:#66655f'),
    shed(langhamNorth, 53.6, 42.2, [5, 4.8, 2.3, 2.3], 'matte:#94866f', 'matte:#66655f'),
    shed(langhamNorth, 53.4, 52, [5, 3.6, 2.3, 2.3], 'matte:#94866f', 'matte:#66655f'),
  ],
  shrubs: [
    [2224.5, 1447.5, 1.1, '#6f8a45'],
    [2232.6, 1457.4, 1.5, '#5d7f45'],
    [2242.4, 1431.4, 1.2, '#7f9061'],
    [2284.6, 1432.6, 2, '#5d7f45'],
    [2251.4, 1424.8, 1.1, '#8c9a55'],
    [2276, 1444.6, 1.4, '#5d7f45'],
    [2210.4, 1513.4, 1.3, '#6f8a45'],
    [2221.6, 1523.2, 1.2, '#7f9061'],
    [2202.4, 1526.8, 1.5, '#5d7f45'],
    [2252.6, 1531.4, 2.2, '#557341'],
    [2249.4, 1536.4, 1.7, '#66804a'],
    [2280.8, 1552.6, 1.2, '#8c9a55'],
    [2282.2, 1381.4, 1.2, '#6f8a45'],
    [2294, 1381.6, 1.4, '#5d7f45'],
  ],
}
const { walls, solids } = guards(yard)

export default {
  bounds: [2163, 1348, 2315, 1563],
  // Heights and crowns from the survey. Their kinds are not known.
  trees: [
    [2256, 1445.4, 14.2, 13],
    [2261, 1432.4, 5.9, 4.4],
    [2277, 1452.6, 7.3, 5.4],
    [2285.6, 1468.6, 4.6, 5.4],
    [2302.4, 1457.6, 4.2, 2.6],
    [2230.2, 1533, 13.7, 12],
    [2236.4, 1531.4, 8.6, 5.6],
    [2262.4, 1551.6, 10.7, 11],
    [2241.4, 1544.2, 5.8, 4],
    [2247.6, 1546, 5.4, 4],
    [2278.4, 1557.4, 6.4, 4.4],
    [2257.4, 1534.6, 5.6, 2.8],
    [2184.4, 1508.4, 4.6, 3.2],
    [2197.8, 1519.2, 5.2, 2.6],
    [2186.4, 1519.6, 4.8, 3.6],
    [2231.8, 1518, 4.8, 3],
    [2278.2, 1377.4, 3.9, 2.8],
    [2302.4, 1345, 7.3, 3.6],
    [2318.4, 1341.4, 8, 5],
    [2319, 1350, 9.2, 6],
  ],
  // The leaves reach round the end of the shrubs behind 35 Gisborne Road, beside its garden path.
  walls: [
    ...walls,
    [
      'leaves-end',
      [
        [2237.9, 1438.4],
        [2238.6, 1438.6],
      ],
      1.5,
      2.3,
    ],
  ],
  solids,
} satisfies PlacePlan
