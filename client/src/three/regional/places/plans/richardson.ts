import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Edge 16 of r19624845, facing the lawn. Positive Z runs towards the
// gravel path and the trees of w1495891384 and w708765300.
export const origin: Vec2 = [1856.3, -3121.8]
export const turn = Math.atan2(41, 25.5)
const c = Math.cos(turn),
  s = Math.sin(turn)
const map = ([x, z]: Vec2): Vec2 => [origin[0] + c * x + s * z, origin[1] - s * x + c * z]

// Leave the connection at w1254005608 and both door paths clear.
// w1431539444 traces the outside of the picnic terrace.
export const rails: Vec2[][] = [
  [
    [-7.96, 6.79],
    [11.93, 6.71],
  ],
  [
    [15.64, 7.08],
    [23.42, 8.54],
  ],
]
export const picnic: Vec2[] = [-2.24, -5.91].flatMap((x) =>
  [-2.21, -6.05, -9.92, -13.8].map((z): Vec2 => [x, z])
)
export const benches: Vec2[] = [
  [1.69, 5.61],
  [5.51, 5.59],
  [9.29, 5.55],
  [23.38, 5.52],
  [27.82, 5.49],
]
export const lights: Vec2[] = [
  [-5.44, 0.24],
  [-7.59, 4.32],
  [11.69, 5.65],
  [17.19, 5.66],
  [38.72, 5.79],
  [63.39, 2.08],
]
export const trees: Vec2[] = [
  [-0.64, 5.65],
  [7.36, 5.73],
  [19.54, 5.79],
  [31.16, 5.91],
  [42.53, 5.96],
  [55.32, 6.11],
]
type Solid = NonNullable<PlacePlan['solids']>[number]
function seat(id: string, [x, z]: Vec2, half: number, deep: number, high: number): Solid {
  return [
    id,
    [
      map([x - half, z - deep]),
      map([x + half, z - deep]),
      map([x + half, z + deep]),
      map([x - half, z + deep]),
    ],
    high,
  ]
}
export default {
  bounds: [1836, -3182, 1898, -3110],
  walls: rails.map((line, i) => ['rail-' + i, line.map(map), 0.068, 0.968]),
  solids: [
    ...picnic.map((a, i) => seat('picnic-' + i, a, 1.067, 0.856, 0.77)),
    ...benches.map((a, i) => seat('bench-' + i, a, 0.972, 0.237, 0.902)),
    ...lights.map((a, i) => seat('light-' + i, a, 0.082, 0.082, 1)),
  ],
  trees: trees.map((a, i) => [...map(a), 4.16 + (i % 3) * 0.32, 2.14 + (i % 3) * 0.21]),
} satisfies PlacePlan
