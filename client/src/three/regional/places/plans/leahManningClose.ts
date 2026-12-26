import type { PlacePlan } from '../../places'

type Vec2 = [number, number]
/** Metres along the line from a to b, then to the right of it. */
const along = (a: Vec2, b: Vec2) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    u = (b[0] - a[0]) / d,
    v = (b[1] - a[1]) / d
  return (s: number, r: number): Vec2 => [a[0] + u * s - v * r, a[1] + v * s + u * r]
}
/** North edge of the green from the west, with positive offsets into it. */
export const green = along([1878.8, 281.1], [1894.3, 284.9])
/** Its east edge from the north, with positive offsets into it. */
export const east = along([1894.3, 284.9], [1892.2, 293.3])

/** Square oak posts along the paving. The gaps are where the mapped paths cross. */
export const posts: Vec2[] = [
  ...[5, 6.5, 8, 9.5, 11, 14.6].map((s) => green(s, 0.25)),
  ...[1.6, 3.2, 4.8, 6.4, 8].map((s) => east(s, 0.25)),
]
/** Low planting: middle, size and shade. */
export const shrubs: [at: Vec2, size: number, shade: number][] = [
  ...[5.3, 6.2, 7.1, 8, 8.9, 9.8, 10.7].map((s, i): [Vec2, number, number] => [
    green(s, 0.95 + (i % 3) * 0.2),
    0.52 + (i % 4) * 0.07,
    i % 3,
  ]),
  ...[2.1, 3.1, 4.1, 5.1, 6.1, 7.1].map((s, i): [Vec2, number, number] => [
    east(s, 0.95 + (i % 2) * 0.25),
    0.5 + (i % 3) * 0.08,
    (i + 1) % 3,
  ]),
]
/** Clipped hedge along the south side. */
export const hedges: Vec2[][] = [
  [
    [1885.6, 291.35],
    [1891.6, 292.8],
  ],
]
export const benches: [at: Vec2, yaw: number][] = [
  [[1879.6, 286.6], 1.33],
  [[1889.4, 289.6], -1.81],
]
/** Left end of a front with its direction in degrees, the depth of the planting and its pieces beside the door. */
const fronts: [from: Vec2, turn: number, deep: number, pieces: Vec2[]][] = [
  // 28, 26 and 24
  [
    [1877, 279.6],
    -167,
    0.55,
    [
      [0.1, 1.45],
      [3.05, 8.3],
    ],
  ],
  [
    [1868.8, 277.7],
    -166.8,
    0.55,
    [
      [0.1, 6.9],
      [8.6, 10.1],
    ],
  ],
  [
    [1858.73, 275.34],
    -166.7,
    0.5,
    [
      [0.1, 1.2],
      [2.9, 17],
    ],
  ],
  // 33 and 31
  [
    [1882.1, 318.6],
    -166.8,
    0.45,
    [
      [0.1, 1.3],
      [2.95, 6.4],
    ],
  ],
  [
    [1875.7, 317.1],
    -167.5,
    0.45,
    [
      [0.1, 3.6],
      [5.2, 6.35],
    ],
  ],
]
/** Planted strips along those walls: four corners, and the line of the plants. */
export const strips = fronts.flatMap(([[x, z], turn, deep, pieces]) => {
  const t = (turn * Math.PI) / 180,
    at = (u: number, v: number): Vec2 => [
      x + Math.cos(t) * u - Math.sin(t) * v,
      z + Math.sin(t) * u + Math.cos(t) * v,
    ]
  return pieces.map(([a, b]) => ({
    ring: [at(a, 0.01), at(b, 0.01), at(b, deep), at(a, deep)],
    plants: Array.from({ length: Math.round((b - a) / 0.58) }, (_, i) =>
      at(a + ((i + 0.5) * (b - a)) / Math.round((b - a) / 0.58), deep * 0.5)
    ),
  }))
})
/** Close boards across the west end of the lane, from the corner of no. 22 to that of no. 24. */
export const boards: Vec2[] = [
  [1838.55, 259.95],
  [1836.3, 270.3],
  [1841.85, 271.65],
]
/** Slabs from the end of the footpath to the door of no. 33. */
export const landing: Vec2[] = [
  [1876.6, 315.2],
  [1881.1, 316.25],
  [1880.6, 318.2],
  [1879.5, 317.95],
  [1879.7, 317.3],
  [1876.3, 316.5],
]

export default {
  bounds: [1841, 270, 1895, 320],
  ways: [
    'w860620811',
    'w860620812',
    'w1063542680',
    'w1082712255',
    'w1185836259',
    'w1339809837',
    'w1339809838',
    'w1339809839',
  ],
  unraised: ['w860620811', 'w860620812', 'w1063542680'],
  walls: [
    ...hedges.map((line, i): [string, Vec2[], number, number] => ['hedge-' + i, line, 0.6, 0.9]),
    ['boards', boards, 0.12, 1.8],
  ],
  solids: [
    ...posts.map(([x, z], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'post-' + i,
      [
        [x - 0.1, z - 0.1],
        [x + 0.1, z - 0.1],
        [x + 0.1, z + 0.1],
        [x - 0.1, z + 0.1],
      ],
      1.05,
    ]),
    ...benches.map(([[x, z], yaw], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => {
      const at = (u: number, v: number): Vec2 => [
        x + u * Math.cos(yaw) + v * Math.sin(yaw),
        z - u * Math.sin(yaw) + v * Math.cos(yaw),
      ]
      return ['bench-' + i, [at(-0.8, -0.3), at(0.8, -0.3), at(0.8, 0.3), at(-0.8, 0.3)], 0.45]
    }),
  ],
} satisfies PlacePlan
