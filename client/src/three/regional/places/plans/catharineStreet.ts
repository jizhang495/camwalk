import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Catharine Street from St Philip's Road to its bend in the north: kerbs, bays and
// parked cars, the planter in front of 66, a telegraph pole, lamps and the gates
// between the homes. ../catharineStreet.ts draws them.
//
// The fronts stand 9.1 to 9.6 m apart, but the mapped line runs 3.4 m from the west
// side and 5.7 m from the east side. The usual kerb would touch the west fronts. So
// both kerbs follow the fronts with pavements of 1.5 m.
const points: Vec2[] = [
  [1956, 533.9],
  [1959.5, 523.6],
  [2038.4, 320.5],
  [2041.5, 310],
  [2043.9, 295.5],
  [2044, 289.3],
  [2043.5, 279.5],
  [2041.7, 267.7],
  [2037.5, 255.8],
  [2033.8, 249.9],
  [2027, 245],
]
const reaches = points.slice(1).map((b, i) => Math.hypot(b[0] - points[i][0], b[1] - points[i][1]))
/** Metres from St Philip's Road and to the right of the mapped line, which is the east side. */
export function on(s: number, r: number): { at: Vec2; along: Vec2 } {
  let i = 0
  while (i < reaches.length - 1 && s > reaches[i]) s -= reaches[i++]
  const [x, z] = points[i],
    d = reaches[i],
    dx = (points[i + 1][0] - x) / d,
    dz = (points[i + 1][1] - z) / d
  return { at: [x + dx * s - dz * r, z + dz * s + dx * r], along: [dx, dz] }
}

/** Distance from St Philip's Road, then the kerb and the back of the pavement from the mapped line. */
export type Edge = [s: number, kerb: number, back: number][]
export const west: Edge = [
  [0, 2.95, 4.43],
  [7, 2.3, 3.6],
  [8.2, 2, 3.48],
  [14.2, 2.05, 3.62],
  [23.6, 2.02, 3.54],
  [42.1, 2.12, 3.67],
  [43.9, 2, 3.5],
  [51.8, 2, 3.5],
  [55.6, 2.05, 3.62],
  [67.4, 2.05, 3.62],
  [68.4, 2, 3.48],
  [78.6, 1.96, 3.46],
  [92.6, 1.98, 3.5],
  [107.8, 2.05, 3.6],
  [109.3, 2.05, 3.62],
  [123.6, 2.12, 3.7],
  [126.8, 1.98, 3.45],
  [136.2, 1.96, 3.44],
  [149.8, 1.95, 3.28],
  [151.2, 2.05, 4.1],
  [158, 2.5, 4.18],
  [181.3, 2.65, 4.28],
  [183.9, 2.85, 5.32],
  [190, 3.3, 5.26],
  [210.8, 3.2, 5.28],
  [212, 3.2, 4.6],
  [219, 2.95, 4.43],
  [311, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.43],
  [7.3, 2.95, 4.43],
  [7.4, 0.95, 5.78],
  [14.6, 0.95, 5.78],
  [17, 4.2, 5.78],
  [76.7, 4.15, 5.74],
  [78, 4.1, 5.65],
  [105, 4.12, 5.7],
  [113.9, 4.12, 5.73],
  [114.7, 4.1, 6.5],
  [123, 4, 6.55],
  [123.2, 3.98, 5.4],
  [129, 3.95, 5.46],
  [130.3, 4, 5.55],
  [135.4, 4.02, 5.66],
  [136.1, 3.95, 5.46],
  [152.7, 3.9, 5.46],
  [153.2, 3.88, 5.12],
  [166.2, 3.75, 5.12],
  [168.3, 3.7, 5.2],
  [184.2, 3.5, 5.02],
  [200.2, 3.3, 4.84],
  [216.3, 3.1, 4.63],
  [222, 2.95, 4.43],
  [311, 2.95, 4.43],
]
export function kerbAt(edge: Edge, s: number) {
  const i = Math.max(
      1,
      edge.findIndex((p, j) => p[0] >= s || j === edge.length - 1)
    ),
    [a, b] = [edge[i - 1], edge[i]]
  return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
}

/** Marked bays. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 19, 113],
  [1, 116.5, 150],
  [-1, 26, 64],
  [-1, 69.5, 105.5],
  [-1, 111, 149],
]
/** Double yellow lines at the corners. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 8.4, 25],
  [1, 14.8, 18.4],
]
/** The cars stand partly on the pavement, as the marks allow: metres over the kerb. */
export const onto = { west: 0.45, east: 0.32 }
// Which bays are taken and the paint of the cars are illustrative. No car stands across a front
// door, so that every home can be reached from the street.
export const cars = (
  [
    [1, 23.2, 4],
    [1, 32.1, 3],
    [1, 45.4, 6],
    [1, 54.3, 1],
    [1, 67.7, 0],
    [1, 85.6, 5],
    [1, 93.4, 3],
    [1, 110.3, 2],
    [1, 127.8, 3],
    [1, 132.8, 4],
    [1, 137.6, 2],
    [1, 147.2, 6],
    [-1, 31, 2],
    [-1, 47.9, 6],
    [-1, 55.7, 1],
    [-1, 78.2, 0],
    [-1, 88, 6],
    [-1, 97.6, 4],
    [-1, 118.8, 3],
    [-1, 131.6, 2],
    [-1, 140.7, 5],
  ] as [side: -1 | 1, s: number, paint: number][]
).map(([side, s, paint]) => {
  const out = side > 0 ? kerbAt(east, s) + onto.east : kerbAt(west, s) + onto.west
  const { at, along } = on(s, side * (out - 0.905))
  const scale = 1 - (paint % 3) * 0.058
  return {
    centre: at,
    along,
    yaw: Math.atan2(-along[1], along[0]) - (side * Math.PI) / 2,
    paint,
    scale,
    height: paint % 2 ? 1.05 : 0.982,
  }
})

/**
 * Raised bed that narrows the mouth of the street, with a tree at its south end. The height
 * survey shows a crown 7 m high there. It stands within the mapped width of the road, so
 * the painter draws it.
 */
export const bed = { s: [7.9, 14], r: [1.12, 2.7], tree: [9.1, 1.85] } as const
export const tree = { at: on(...bed.tree).at, h: 7.2, r: 2.3, girth: 0.13 }
/** Between the end wall of 66 and the pavement of St Philip's Road. */
export const apron: Vec2[] = [
  [1964.5, 526.7],
  [1974.7, 530.6],
  [1974.5, 531.3],
  [1964.1, 528],
]
/** And between the yard wall behind it and the pavement. */
export const apronBack: Vec2[] = [
  [1971.6, 529.35],
  [1982.8, 533.7],
  [1982.4, 534.8],
  [1971.2, 530.45],
]
export const bollards: Vec2[] = [on(7.75, 3.25).at, on(7.8, 4.75).at, on(7.7, 6.6).at]
export const sign: Vec2 = on(8.3, 3).at
export const pole: Vec2 = on(114.8, 4.45).at
export const lamps: Vec2[] = [on(108.5, -3.42).at, on(125, -3.4).at]
/** Two bins at the kerb in front of 96 and 98. */
export const bins: Vec2[] = [on(76.6, 4.5).at, on(77.35, 4.52).at]
/** Boards across the gaps between the homes, from and to a place along the street and beside it. */
export const gates: [name: string, from: Vec2, to: Vec2, high: number][] = [
  ['83', [42, -3.85], [44, -3.75], 1.9],
  ['95', [67.15, -3.85], [68.55, -4.5], 1.9],
  ['97', [77.8, -4.6], [78.8, -4.6], 1.85],
  ['107', [107.75, -3.75], [109.45, -3.75], 1.9],
  ['115', [123.5, -3.9], [126.9, -3.7], 1.8],
  ['94', [76.55, 5.95], [78.05, 5.9], 1.9],
  ['108', [104.85, 5.9], [105.85, 5.9], 1.9],
  ['118', [128.95, 5.75], [130.25, 5.8], 1.9],
  ['120', [135.35, 5.95], [136.15, 5.75], 1.9],
]

/** Low board fence in front of 95A and 95B, open at both doors. */
export const fences: [name: string, from: Vec2, to: Vec2][] = [
  ['95a', [68.55, -3.58], [71.6, -3.58]],
  ['95b', [74.7, -3.58], [77.75, -3.58]],
]
/** Paving behind it. */
export const forecourt: Vec2[] = [on(68.5, -4.45).at, on(77.8, -4.45).at, on(77.8, -3.4).at, on(68.5, -3.4).at]

const square = ([x, z]: Vec2, half: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
export default {
  bounds: [1955, 393, 2016, 536],
  ways: ['w23794291'],
  walls: [
    ...gates.map(([name, from, to, high]): [string, Vec2[], number, number] => [
      'gate-' + name,
      [on(...from).at, on(...to).at],
      0.08,
      high,
    ]),
    ...fences.map(([name, from, to]): [string, Vec2[], number, number] => [
      'fence-' + name,
      [on(...from).at, on(...to).at],
      0.08,
      0.98,
    ]),
  ],
  solids: [
    ...cars.map(({ centre: [x, z], along: [dx, dz], scale, height }, i) => {
      const corner = (a: number, b: number): Vec2 => [x + dx * a - dz * b, z + dz * a + dx * b]
      const [l, w] = [2.2 * scale, 0.905]
      return ['car-' + i, [corner(-l, -w), corner(l, -w), corner(l, w), corner(-l, w)], 1.42 * height] as [
        string,
        [Vec2, Vec2, Vec2, Vec2],
        number,
      ]
    }),
    [
      'bed',
      [
        on(bed.s[0], bed.r[0]).at,
        on(bed.s[1], bed.r[0]).at,
        on(bed.s[1], bed.r[1]).at,
        on(bed.s[0], bed.r[1]).at,
      ],
      0.7,
    ],
    ['trunk', square(tree.at, 0.17), 4],
    // The bay window in the end wall of 66.
    [
      'bay-66',
      [
        [1968.39, 528.15],
        [1968.46, 528.66],
        [1970.14, 529.31],
        [1970.53, 528.98],
      ],
      3,
    ],
    ...[...bollards, sign].map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'post-' + i,
      square(at, 0.09),
      1,
    ]),
    ...bins.map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['bin-' + i, square(at, 0.27), 1.05]),
    ...[pole, ...lamps].map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'column-' + i,
      square(at, 0.12),
      3,
    ]),
  ],
} satisfies PlacePlan
