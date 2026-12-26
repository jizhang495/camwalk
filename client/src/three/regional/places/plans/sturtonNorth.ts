import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'

// Sturton Street from Milford Street to the end of the park: kerbs, yellow lines,
// parked cars, planes and what stands between the homes. ../sturtonNorth.ts draws it.
//
// The mapped line runs up to 1.5 m off the middle between the fronts. 178, 180 and
// the restaurant beside them stand 2.6 to 3 m from it, where the usual kerb would be.
// So both kerbs follow the fronts, like further south in sturtonWest.ts.
const points: Vec2[] = [
  [1561.1, -9.4],
  [1529.2, -153.1],
  [1526.4, -168.6],
  [1517.1, -207.7],
  [1503.9, -241.9],
  [1480.8, -295.3],
  [1452.5, -369.1],
]
/** Metres from Milford Street and to the right of the mapped line, which is the east side. */
export const on = wayFrame(points)

export const west: Edge = [
  [0, 2.95, 4.43],
  [7, 3.1, 4.6],
  [9, 3.12, 5],
  [18.8, 3.12, 5.48],
  [22, 3.12, 4.72],
  [44.9, 3.12, 4.72],
  [45.3, 3.12, 5.03],
  [57, 3.12, 4.84],
  [57.8, 3.12, 5.15],
  [77, 3.12, 5.1],
  [101, 3.12, 4.95],
  [122, 3.12, 4.83],
  [144.6, 3.12, 4.72],
  [148.4, 3.12, 5.32],
  [156, 3.12, 5.6],
  [164.6, 3.1, 5.74],
  [166, 3.06, 5],
  [174.8, 2.8, 4.98],
  [175.2, 2.8, 4.1],
  [186, 2.62, 3.88],
  [199, 2.5, 3.7],
  [203, 2.7, 4.2],
  [208, 2.95, 4.6],
  [259, 2.95, 4.72],
  [264, 2.95, 5.4],
  [269.8, 2.75, 5.5],
  [281.7, 2.15, 3.76],
  [283, 2.2, 4.62],
  [292.4, 2.7, 4.66],
  [292.7, 2.7, 5.2],
  [298.7, 2.73, 4.78],
  [305.8, 2.7, 4.4],
  [306.2, 2.7, 3.9],
  [316, 2.65, 4],
  [326.2, 2.6, 3.95],
  [351, 2.05, 3.15],
  [357, 2.05, 3.8],
  [362.5, 2.1, 3.25],
  [370.4, 2.5, 4.4],
  [377, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.6],
  [7, 2.75, 4.7],
  [16.7, 2.55, 4.78],
  [17.9, 2.5, 3.9],
  [28, 2.48, 3.94],
  [38, 2.45, 3.76],
  [46, 2.55, 3.9],
  [57.8, 2.58, 3.93],
  [58.1, 2.58, 4.05],
  [64, 2.6, 4.03],
  [64.3, 2.55, 4.3],
  [78, 2.45, 4.14],
  [80.2, 2.55, 4.1],
  [85.6, 2.62, 3.98],
  [86, 2.63, 4.36],
  [96, 2.55, 4.05],
  [105, 2.38, 3.86],
  [120, 2.02, 3.5],
  [123.8, 1.93, 3.38],
  [129.2, 1.82, 3.22],
  [134.6, 1.64, 3.06],
  [139, 1.5, 2.88],
  [145.3, 1.42, 2.78],
  [145.5, 1.42, 2.8],
  [148.4, 1.62, 3.52],
  [154, 1.95, 3.26],
  [154.2, 1.96, 4.9],
  [158.8, 2.3, 4.55],
  [166.6, 2.95, 4.72],
  [204, 3.05, 4.74],
  [206, 3.05, 4.74],
  [226.6, 3, 4.74],
  [231, 3, 4.6],
  [250, 2.95, 4.55],
  [345, 2.95, 4.55],
  [354, 3.1, 4.8],
  [372, 3.1, 4.6],
  [377, 2.95, 4.43],
]

/** Reaches with cars at the kerb: on the west side as far as Vicarage Terrace, then on the east. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [-1, 22, 140],
  [1, 167, 189],
  [1, 246, 291],
  [1, 297, 348],
]
/** Double yellow lines on the other side of the street and at the corners. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [1, 0, 159.4],
  [1, 189.5, 245.5],
  [1, 348.5, 353.5],
  [-1, 6, 21.5],
  [-1, 140.5, 144.6],
  [-1, 148.7, 200],
  [-1, 208.5, 259.5],
  [-1, 267.5, 318.5],
  [-1, 326.5, 372],
]
// Where the cars stand, their paint and their number are illustrative.
export const cars = kerbCars(on, { [-1]: west, 1: east }, [
  // Between the front doors, which each keep an open way to the street.
  [-1, 25.6, 6],
  [-1, 35.2, 1],
  [-1, 47.5, 4],
  [-1, 55.2, 5],
  [-1, 60.7, 2],
  [-1, 70.4, 3],
  [-1, 75.6, 6],
  [-1, 82.4, 2],
  [-1, 94.1, 4],
  [-1, 101.9, 0],
  [-1, 110.6, 6],
  [-1, 118, 1],
  [-1, 127.5, 0],
  [-1, 136, 6],
  [1, 175.6, 2],
  [1, 184.6, 5],
  [1, 249.2, 2],
  [1, 254.4, 1],
  [1, 259.8, 5],
  [1, 265.2, 6],
  [1, 276.4, 4],
  [1, 281.6, 3],
  [1, 287, 0],
  [1, 299.8, 1],
  [1, 305, 2],
  [1, 316.6, 6],
  [1, 322, 3],
  [1, 327.2, 4],
  [1, 338, 5],
  [1, 345.4, 2],
])

/** Bollards with a rail along the grass of the park, as far as the paths and the drive of the studio. */
export const bollards = (
  [
    [250.5, 291.4],
    [296.5, 306.6],
    [310.2, 313.4],
    [316.6, 334.6],
    [338, 353],
    [359.4, 365.5],
  ] as Vec2[]
).map(([from, to]) => {
  const n = Math.max(1, Math.round((to - from) / 3.05))
  return Array.from({ length: n + 1 }, (_, i) => on(from + ((to - from) * i) / n, 4.72).at)
})
/**
 * Drive of the dance studio. Rails lead from the last bollards past a second pair to a gate 5.4 m wide,
 * with one leaf shut and the other open. Distances along the street and from the mapped line.
 */
export const studioGate = (() => {
  const posts: Vec2[] = [
      [353.5, 7.2],
      [358.9, 7.2],
    ],
    second: Vec2[] = [
      [353.25, 6],
      [359.15, 6],
    ]
  return {
    posts,
    second,
    high: 1.5,
    /** From the hinge to the free end. */
    leaves: [
      [posts[1], [356.23, 7.2]],
      [posts[0], [353.95, 9.83]],
    ] as [Vec2, Vec2][],
    /** Asphalt from the pavement to the yard of the studio. */
    drive: [
      [353.2, 4.6],
      [349.5, 11.2],
      [355.2, 12.5],
      [358.8, 9.5],
      [359.2, 4.6],
    ] as Vec2[],
  }
})()
/** Iron railings from the first path to the bollards. */
export const railings: Vec2[] = [on(242.4, 4.72).at, on(250.2, 4.72).at]

/** Railings with bicycles in front of the wide window of 158. */
export const front158: Vec2[] = [on(80.5, 3.42).at, on(83.6, 3.42).at]
/** Middles of its two bicycles, in metres along the street and from the mapped line. */
export const bicycles: Vec2[] = [
  [81.4, 3.14],
  [82.6, 3.14],
]
/** Telegraph pole at the kerb between 170 and 172, nearer to it than the row in the street file. */
export const pole: Vec2 = on(113, 2.46).at

/** Outbuilding behind the gate between 139 and 141, along the front of 139 and out from it. */
export const dairy = { x: [4.06, 9.7], z: [-7.9, -4.6], gate: [4.1, 10.62] } as const
/** Garage and garden wall south of 191, in metres along the street and from the mapped line. */
export const garage = { s: [283.1, 288.4], r: [-10.2, -4.72], high: 2.5 } as const
export const sideWall = { from: [288.4, -4.8], to: [292.3, -5.15], high: 1.9 } as const
/** North of 198: a pale wall, then boards in front of shrubs as far as the path. */
export const paleWall = { from: [227, 4.8], to: [231.2, 4.72], high: 1.1 } as const
export const boards = { from: [231.2, 4.7], to: [238, 4.75], high: 1.7 } as const

const ground = ({ from, to }: { from: readonly [number, number]; to: readonly [number, number] }): Vec2[] => [
  on(...from).at,
  on(...to).at,
]
/** Metres along the front of a home from its left end and out from it, as in homePlan.ts. */
const beside =
  ([x, z]: Vec2, [a, b]: Vec2) =>
  (u: number, out: number): Vec2 => {
    const d = Math.hypot(a - x, b - z),
      [dx, dz] = [(a - x) / d, (b - z) / d]
    return [x + dx * u - dz * out, z + dz * u + dx * out]
  }
export const beside139 = beside([1542, -72.5], [1541.1, -76.4])

/** Low walls 0.8 m in front of 130, 128 and 126, and the old wall and pier by the passage south of 126. */
type Reach = [from: Vec2, to: Vec2]
export const yards: { home: string; walls: Reach[]; piers: Vec2[]; high: number }[] = [
  {
    home: 'w50926441',
    walls: [
      [
        [0.5, 0.05],
        [0.5, 0.92],
      ],
      [
        [0.5, 0.8],
        [3.74, 0.8],
      ],
    ],
    piers: [[3.88, 0.8]],
    high: 0.98,
  },
  {
    home: 'w50926440',
    walls: [
      [
        [1.3, 0.8],
        [4.12, 0.8],
      ],
    ],
    piers: [
      [1.16, 0.8],
      [4.26, 0.8],
    ],
    high: 0.98,
  },
  {
    home: 'w50926444',
    walls: [
      [
        [1.42, 0.8],
        [4.9, 0.8],
      ],
    ],
    piers: [[5.02, 0.8]],
    high: 0.92,
  },
]
const terrace: Record<string, ReturnType<typeof beside>> = {
  w50926441: beside([1562, -26.7], [1563.1, -21.8]),
  w50926440: beside([1563.1, -21.8], [1564, -17.3]),
  w50926444: beside([1564, -17.3], [1565.1, -12.2]),
}
/** From the front of 126, like its other walls. */
export const oldPier = { at: [5.46, 0.72] as Vec2, wide: 0.46, high: 2.2 }
export const oldWall: Reach = [
  [5.46, 0.5],
  [5.46, -1.6],
]
/** A pier as a short wall. */
const across = ([u, out]: Vec2): Reach => [
  [u - 0.17, out],
  [u + 0.17, out],
]

export default {
  bounds: [1446, -373, 1569, -6],
  // The mapped footway of the park lies on the pavement drawn here.
  ways: ['w3128389', 'w485502238'],
  // Four planes of the map stand in the traffic lane. Their stems move behind the
  // bollards, in geo/streetTrees.ts, and the others fill the row of the photographs.
  trees: [
    [...on(246.4, 5.7).at, 17, 13, 'Platanus'],
    [...on(254, 5.7).at, 17, 12, 'Platanus'],
    [...on(260.6, 5.6).at, 20, 13.5, 'Platanus'],
    [...on(268.2, 5.8).at, 16, 11, 'Platanus'],
    [...on(280.2, 5.7).at, 16, 11.5, 'Platanus'],
    [...on(287.6, 5.8).at, 17, 12, 'Platanus'],
    [...on(302, 5.6).at, 18, 13, 'Platanus'],
    [...on(312, 5.6).at, 16, 11, 'Platanus'],
    [...on(321.4, 5.5).at, 16, 11, 'Platanus'],
    [...on(331.6, 5.6).at, 15, 10.5, 'Platanus'],
    [...on(341.4, 5.6).at, 17, 11.5, 'Platanus'],
    [...on(349.8, 5.7).at, 17, 12, 'Platanus'],
    // Behind 198 and at the corner of Geldart Street.
    [...on(228.6, 10.6).at, 18, 8, 'Populus'],
    [...on(212.4, -7).at, 14, 7.5, 'Betula'],
  ],
  walls: [
    ...bollards.map((line, i): [string, Vec2[], number, number] => ['bollards-' + i, line, 0.16, 0.9]),
    ...studioGate.leaves.map((leaf, i): [string, Vec2[], number, number] => [
      'studio-gate-' + i,
      leaf.map(([s, r]) => on(s, r).at),
      0.09,
      studioGate.high,
    ]),
    ...studioGate.posts.map(([s, r], i): [string, Vec2[], number, number] => [
      'studio-rail-' + i,
      [bollards[i ? 5 : 4].at(i ? 0 : -1)!, on(...studioGate.second[i]).at, on(s, r).at],
      0.12,
      0.9,
    ]),
    ['railings', railings, 0.08, 1.15],
    ['railings-158', front158, 0.08, 1.05],
    ...bicycles.map(([s, r], i): [string, Vec2[], number, number] => [
      'bicycle-158-' + i,
      [on(s - 0.87, r).at, on(s + 0.87, r).at],
      0.4,
      1.1,
    ]),
    ['side-191', ground(sideWall), 0.24, sideWall.high],
    ['pale-198', ground(paleWall), 0.22, paleWall.high],
    ['boards-198', ground(boards), 0.08, boards.high],
    ['gate-139', [beside139(dairy.gate[0], -0.12), beside139(dairy.gate[1], -0.12)], 0.08, 1.2],
    ...yards.flatMap(({ home, walls, piers, high }) =>
      [...walls, ...piers.map(across)].map((line, i): [string, Vec2[], number, number] => [
        home + '-front-' + i,
        line.map(([u, out]) => terrace[home](u, out)),
        0.26,
        high,
      ])
    ),
    ...[oldWall, across(oldPier.at)].map((line, i): [string, Vec2[], number, number] => [
      'old-126-' + i,
      line.map(([u, out]) => terrace.w50926444(u, out)),
      i ? oldPier.wide : 0.24,
      oldPier.high,
    ]),
  ],
  solids: [
    [
      'pole',
      [
        [pole[0] - 0.14, pole[1] - 0.14],
        [pole[0] + 0.14, pole[1] - 0.14],
        [pole[0] + 0.14, pole[1] + 0.14],
        [pole[0] - 0.14, pole[1] + 0.14],
      ],
      3,
    ],
    ...carSolids(cars),
    [
      'dairy',
      [
        beside139(dairy.x[0], dairy.z[0]),
        beside139(dairy.x[1], dairy.z[0]),
        beside139(dairy.x[1], dairy.z[1]),
        beside139(dairy.x[0], dairy.z[1]),
      ],
      3.9,
    ],
    [
      'garage',
      [
        on(garage.s[0], garage.r[0]).at,
        on(garage.s[1], garage.r[0]).at,
        on(garage.s[1], garage.r[1]).at,
        on(garage.s[0], garage.r[1]).at,
      ],
      garage.high,
    ],
  ],
} satisfies PlacePlan
