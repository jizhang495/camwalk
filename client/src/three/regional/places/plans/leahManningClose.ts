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

export default {
  bounds: [1878, 281, 1895, 295],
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
  walls: hedges.map((line, i): [string, Vec2[], number, number] => ['hedge-' + i, line, 0.6, 0.9]),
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
