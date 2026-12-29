import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { gaultRange, place } from '../../romseyShopsPlan'
import { gardenRow, guards, merge, offset, parked, type Edge, type Yard } from '../../yardPlan'
import { thick } from './millcroftCourt'

// Romsey Terrace beside its kerbs, the parking strip and court at its south end, and the
// gardens of the houses round Romsey Mews. The homes are in streets/w4196794.ts.
//
// Seen:
// - parking strip with two cars south of 24 and a low clipped bush beside it, yellow lines on
//   both kerbs: https://www.geograph.org.uk/photo/5577978 (24 October 2017)
// - double yellow lines on the east side, blue bins before the garden wall of 3 and the sign for
//   a dead end on the wall of 270 Mill Road:
//   https://www.geograph.org.uk/photo/7640121 (3 March 2023) and
//   https://www.geograph.org.uk/photo/7086332 (3 February 2022)
// - the same sign on the corner of the supermarket:
//   https://www.geograph.org.uk/photo/8391534 (19 August 2026)
// Measured on the Environment Agency 1 m height survey of 11 December 2019: the open ground of
// the court before 32 to 38, and the larger shrubs. Estimates: fences, terraces, paths and beds of
// all gardens, the bays, which of them are taken, and the ends of the yellow lines.

/** Romsey Terrace from its last bend to the turn into the mews. */
const street: Vec2[] = [
  [2008.4, 805.3],
  [1984.2, 873.6],
]
const on = (s: number, r: number) => offset(street, s, r)

/** The fence of the gardens of Greville Road, which ends the gardens here. */
const greville = (x: number) => 888.8 + 0.1975 * (x - 1893.3) - 0.2

/** Gardens behind a row, whose rear walls run from the first point to the second. */
function behind(
  a: Vec2,
  b: Vec2,
  parties: number[],
  rears: number[],
  reach: (p: Vec2, dir: Vec2) => number,
  seed: number
): Yard {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  const map = ([p, q]: Vec2): Vec2 => [a[0] + u * p - v * q, a[1] + v * p + u * q]
  const foot = parties.map((p) => reach(map([p, 0]), [-v, u]))
  const row = gardenRow({ parties, rears, foot, skip: [parties.length - 1], turned: true, seed })
  const last = parties.length - 1
  row.edges!.push({
    kind: 'board',
    line: [
      [parties[last], rears[last - 1]],
      [parties[last], foot[last]],
    ],
    height: 1.7,
    tint: '#7d6c56',
  })
  return {
    paving: row.paving!.map((area) => ({ ...area, ring: area.ring.map(map) })),
    edges: row.edges!.map((edge) => ({ ...edge, line: edge.line.map(map) })),
    shrubs: row.shrubs!.filter((_, i) => i % 2 === 0).map(([p, q, size, tint]) => [...map([p, q]), size, tint]),
  }
}
const toGreville = ([x, z]: Vec2, [i, j]: Vec2) => (greville(x) - z) / (j - 0.1975 * i)

const mews = behind(
  [1916.5, 876.1],
  [1952.5, 890.6],
  [0, 5.28, 10.55, 15.85, 20.2, 24.55, 28.9, 33.3, 37.7],
  [0.05, 0.05, 0.05, -0.45, -0.4, -0.35, -2.2, -2.2],
  toGreville,
  5
)
/** West edge of the lane behind the row south of 27. */
const [laneA, laneB]: Vec2[] = [
  [2006, 880.4],
  [2016.2, 858],
]
const toLane = ([x, z]: Vec2, [i, j]: Vec2) => {
  const [p, q] = [laneB[0] - laneA[0], laneB[1] - laneA[1]]
  return ((laneA[0] - x) * q - (laneA[1] - z) * p) / (i * q - j * p) - 0.05
}
const terrace = behind(
  [1998.2, 878.7],
  [2005.5, 855.6],
  [0, 4.75, 9.5, 14.25, 19, 24.2],
  [0.1, 0.15, 0.2, 0.28, 0.02],
  toLane,
  11
)

/** Before the doors of the mews, and on its path. */
export const slabs = 'flags:#b5b0a6'
const tarmac = 'asphalt:#a5a29d',
  blocks = 'brick:#8a7265',
  boards = ['#8a7558', '#7d6c56', '#96836a', '#6f6351'],
  green = '#4d6b3a'
const board = (line: Vec2[], i: number, height = 1.7): Edge => ({
  kind: 'board',
  line,
  height,
  tint: boards[i % boards.length],
})

const ground: Yard = {
  paving: [
    // Court before 32 to 38, with a path of slabs along the fronts.
    {
      ring: [
        [1974, 873.6],
        [1983.6, 876.4],
        [1985.6, 880.6],
        [1983.2, 888.8],
        [1980.8, 898.4],
        [1971.5, 898.4],
      ],
      finish: tarmac,
    },
    {
      ring: [
        [1972.2, 876.6],
        [1973.8, 876.8],
        [1971.5, 898.4],
        [1969.8, 898.4],
      ],
      finish: slabs,
    },
    // Between the kerb and the garden wall of 3, where the bins stand.
    {
      ring: [
        [2014.9, 787.6],
        [2017.7, 788.4],
        [2017.4, 792.4],
        [2013.9, 791.6],
      ],
      finish: tarmac,
    },
    // Strip for three cars beside the wall of 24.
    { ring: [on(54.3, 4), on(62.6, 4), on(62.6, 9.4), on(54.3, 9.4)], finish: tarmac },
    // Before 37, 39 and 41.
    {
      ring: [
        [1986.4, 879.4],
        [2002.9, 885.4],
        [2008.8, 882.4],
        [2012.6, 888.6],
        [2011.6, 890.4],
        [2004.7, 888],
        [2003.8, 887.4],
        [1997.2, 885],
        [1995.8, 885.8],
        [1987.7, 882.7],
      ],
      finish: blocks,
    },
    // Slabs along the stepped row, and from there to the path.
    {
      ring: [
        [1947.7, 876.6],
        [1956, 879.9],
        [1956.4, 878.8],
        [1948.2, 875.5],
      ],
      finish: slabs,
    },
    {
      ring: [
        [1934.9, 873.2],
        [1946.9, 878.4],
        [1947.4, 877.2],
        [1935.4, 872],
      ],
      finish: slabs,
    },
    {
      ring: [
        [1920, 867.8],
        [1934.6, 874],
        [1935.1, 872.8],
        [1920.5, 866.6],
      ],
      finish: slabs,
    },
    // Paths to the bungalows.
    {
      ring: [
        [1957.2, 863.7],
        [1958.3, 864.1],
        [1955.9, 870.6],
        [1954.3, 876.2],
        [1953, 876.2],
        [1954.9, 870.2],
      ],
      finish: slabs,
    },
    {
      ring: [
        [1969.9, 857.1],
        [1971.1, 857.5],
        [1968.6, 864.8],
        [1968, 870],
        [1966.8, 870.4],
        [1967.5, 864.4],
      ],
      finish: slabs,
    },
    {
      ring: [
        [1961.4, 849.1],
        [1962.5, 849.5],
        [1960, 857],
        [1957.1, 857.6],
        [1955.2, 863],
        [1951.9, 874.4],
        [1950.8, 874],
        [1954.2, 862.6],
        [1956.3, 856.6],
        [1959.2, 856],
      ],
      finish: slabs,
    },
  ],
  edges: [
    // Lane behind the row south of 27.
    { ...board([laneA, laneB], 1), kind: 'palings' },
    // West of 32 to 38, whose gardens are only a few metres deep.
    board(
      [
        [1961.4, 878.6],
        [1957.9, 878.2],
        [1955.4, 900.8],
      ],
      0
    ),
    board(
      [
        [1960.9, 882.4],
        [1957.4, 882.1],
      ],
      2
    ),
    board(
      [
        [1960.4, 886.3],
        [1957, 886],
      ],
      3
    ),
    board(
      [
        [1959.9, 891.2],
        [1956.4, 890.9],
      ],
      1
    ),
    board(
      [
        [1959.4, 896.2],
        [1956, 895.9],
      ],
      2
    ),
    // Between the court and 37.
    {
      kind: 'hedge',
      line: [
        [1986.3, 883.4],
        [1983.8, 890.4],
      ],
      height: 1.3,
      tint: green,
    },
    board(
      [
        [1984.9, 889.8],
        [1980.9, 905.4],
      ],
      0
    ),
    // Gates and fences of 37 to 41.
    board(
      [
        [1995.6, 886.6],
        [1997, 886],
      ],
      3,
      1.8
    ),
    board(
      [
        [2003.3, 888],
        [2004.5, 888.5],
      ],
      3,
      1.8
    ),
    board(
      [
        [1994, 892.3],
        [1988.4, 906.7],
      ],
      1
    ),
    board(
      [
        [2001.9, 894.2],
        [1996.6, 908.3],
      ],
      2
    ),
    {
      kind: 'leaves',
      line: [
        [2012.9, 890.8],
        [2009.6, 899.4],
      ],
      height: 2.4,
      tint: '#5a7040',
    },
    // Gates to the yards of 9 and 21, whose rooms at the back are narrower than on the map.
    board(
      [
        [2018.78, 821.8],
        [2019.24, 820.38],
      ],
      1,
      1.8
    ),
    board(
      [
        [2010.9, 841.56],
        [2012.06, 841.95],
        [2012.74, 839.9],
      ],
      2,
      1.8
    ),
    // Behind 105 and 107 Argyle Street.
    {
      ...board(
        [
          [1951.5, 853.8],
          [1954.6, 855],
          [1949.2, 871.4],
          [1944.6, 870.6],
        ],
        0
      ),
      kind: 'palings',
    },
    // Behind the red houses of Argyle Street and beside the pair there.
    board(
      [
        [1890.9, 847.5],
        [1894.6, 838.6],
        [1906, 843.1],
      ],
      1
    ),
    board(
      [
        [1897.7, 850.3],
        [1901.3, 841.3],
      ],
      2
    ),
    board(
      [
        [1904.5, 852.8],
        [1905.4, 850.5],
      ],
      0
    ),
    // Before the bungalows.
    { kind: 'leaves', line: [on(65.4, 5.6), on(67.4, 5.6)], height: 0.8, tint: '#5b7a3f', depth: 0.6 },
  ],
  shrubs: [
    // Clipped bush beside the parking strip.
    [...on(64.4, 7.2), 1.3, '#4a6338'],
    [...on(66.8, 7.6), 1, '#5d7f45'],
    [1948.4, 868.6, 1.2, '#5d7f45'],
    [1950.2, 862.6, 1.1, '#7f9061'],
    [1963.9, 868.9, 0.9, '#6f8a45'],
    [1953.4, 868.4, 0.7, '#b5788c'],
    [1965.7, 852.6, 0.9, '#4f7038'],
    [1959.5, 852.8, 0.8, '#8c9a55'],
    [1972.6, 861.4, 0.7, '#6f8a45'],
    [1946.6, 872.1, 0.7, '#5d7f45'],
    [1940.2, 869.9, 0.6, '#b3ab48'],
    [1929.4, 869.6, 0.6, '#5d7f45'],
    [1973, 880.4, 0.8, '#4f7038'],
    [1972.2, 888.4, 0.7, '#7f9061'],
    [1982.4, 892.6, 0.8, '#5d7f45'],
    [1995, 896.6, 1, '#6f8a45'],
    [2003, 898.4, 0.9, '#5d7f45'],
    [2013.4, 886.2, 1.2, '#5d7f45'],
  ],
  cars: [
    parked(on(55.8, 6.7), on(55.8, 0), 3, 0.94),
    parked(on(58.5, 6.7), on(58.5, 0), 4, 0.95),
    parked([1981.6, 884.6], [1986, 885.2], 2, 0.94),
    parked([1980.8, 890], [1976, 889.4], 5, 0.95),
    parked([1980.1, 895.4], [1984.6, 896], 0, 0.93),
  ],
  // Blue for paper, black for the rest.
  bins: [
    [2016.95, 789.4, -1.6, '#2d5f9a'],
    [2016.9, 790.1, -1.55, '#2d5f9a'],
    [1984.6, 886.2, 1.4, '#33373a'],
    [2012.5, 892.6, -1.1, '#33373a'],
  ],
}
export const yard = merge(ground, mews, terrace)
/** Double yellow lines of Romsey Terrace: -1 is the east kerb. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 5, 120],
  [1, 5, 27],
  [1, 98, 119],
]
/** Signs for a dead end on the two corner houses, facing Mill Road.
 * At 268 the plate stands just behind the pipe, on a short wall bracket.
 * Estimate the centre from Geograph 8391534, 290 mm out from the gable. */
export const signs: [at: Vec2, yaw: number, bracket?: number][] = [
  [[2017.1, 766.4], Math.PI],
  [place(gaultRange, [-0.29, 0.36]), gaultRange.yaw, 0.29],
]
const plan = guards(yard)

export default {
  bounds: [1890, 762, 2020, 909],
  ways: ['w4196795'],
  trees: [
    [2019.4, 854.8, 8.6, 4.6],
    [1950.6, 866.6, 4.5, 3.6],
    [2013.8, 895.6, 4, 3.4],
  ],
  walls: plan.walls,
  solids: [...plan.solids, ...thick(yard)],
} satisfies PlacePlan
