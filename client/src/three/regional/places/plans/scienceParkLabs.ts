import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Right from the rear service doors of 181 to the gable, then back
// along the entrance side. 183 has its own frame at the glazed corner.
export const back: Vec2 = [2059.9, -3292.6],
  turn = Math.atan2(12.4, 43.1)
export const front: Vec2 = [2099.6, -3316.8]
export const apex: Vec2 = [2066.9, -3347.5],
  arm = Math.atan2(30.4, 33.1)
export const half = 0.391056369
const map =
  ([u, v]: Vec2, yaw: number) =>
  ([x, z]: Vec2): Vec2 => [u + Math.cos(yaw) * x + Math.sin(yaw) * z, v - Math.sin(yaw) * x + Math.cos(yaw) * z]
const service = map(back, turn),
  entry = map(front, turn + Math.PI),
  wing = map(apex, arm),
  centre = map(apex, arm - half)

export const supports: Vec2[] = [
  [0.266, 1.89],
  [6.773, 1.89],
]
export const storeLeft = 25.96,
  storeRight = 29.806
export const picnicPoints: Vec2[] = [
  [29.08, 6.81],
  [32.07, 7.91],
]
export const hedges: Vec2[][] = [
  [
    [0.52, 1.81],
    [6.29, 1.81],
  ],
  [
    [14.46, 1.81],
    [21.69, 1.81],
  ],
  [
    [1.2, 8.74],
    [6.41, 8.74],
    [6.41, 11.56],
    [4.85, 11.56],
  ],
  [
    [1.2, 8.74],
    [1.2, 11.37],
    [3.44, 11.37],
  ],
  [
    [14.46, 9.28],
    [17.43, 9.28],
    [17.43, 11.46],
    [14.46, 11.46],
    [14.46, 9.28],
  ],
]
export const numberLine: Vec2[] = [
  [2.256, 12.16],
  [3.87, 12.43],
]
export const sign: Vec2[] = [
  [14.04, 12.03],
  [14.59, 11.72],
]
export const bays = [7.855, 10.335]
export const posts = [-2.079, 2.079]

type Wall = NonNullable<PlacePlan['walls']>[number]
type Solid = NonNullable<PlacePlan['solids']>[number]
function table([x, z]: Vec2, i: number): Solid {
  return [
    'bench-' + i,
    [
      service([x - 0.85, z - 1.22]),
      service([x + 0.85, z - 1.22]),
      service([x + 0.85, z + 1.22]),
      service([x - 0.85, z + 1.22]),
    ],
    0.763,
  ]
}

export default {
  bounds: [2059, -3359, 2105, -3289],
  trees: [
    [...service([43.67, 1.86]), 11.42, 6.29],
    [...service([31.344, 5.284]), 12.08, 7.366],
    [...service([38.94, 10.43]), 10.51, 7.92, 'Pinus'],
    [...entry([21.16, 8.94]), 11.91, 7.86, 'Pinus'],
  ],
  solids: [
    ...picnicPoints.map(table),
    [
      'store',
      [
        service([storeLeft, 8.393]),
        service([storeRight, 8.393]),
        service([storeRight, 10.705]),
        service([storeLeft, 10.705]),
      ],
      2.106,
    ],
    [
      'revolving-door',
      [centre([-1.28, -0.5]), centre([1.28, -0.5]), centre([1.28, 1.21]), centre([-1.28, 1.21])],
      2.617,
    ],
  ],
  walls: [
    ...supports.map(
      ([x, z], i): Wall => ['canopy-' + i, [service([x - 0.081, z]), service([x + 0.081, z])], 0.162, 2.811]
    ),
    ...hedges.map((line, i): Wall => ['hedge-' + i, line.map(entry), 0.918, 0.783]),
    ['number', numberLine.map(entry), 0.354, 0.635],
    ['tenants', sign.map(entry), 0.083, 0.689],
    ...bays.map(
      (x, i): Wall => ['visitor-' + i, [wing([x - 0.252, 1.16]), wing([x + 0.252, 1.16])], 0.069, 1.02]
    ),
    ...posts.map(
      (x, i): Wall => ['post-' + i, [centre([x - 0.147, 0.613]), centre([x + 0.147, 0.613])], 0.294, 4.12]
    ),
  ],
} satisfies PlacePlan
