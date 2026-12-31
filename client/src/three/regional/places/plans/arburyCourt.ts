import type { Vec2 } from '../../../../geo'
import { at, yaw } from '../../arburyCourtPlan'
import type { PlacePlan } from '../../places'

// Eastern library frontage. Keep the existing mapped footway beside
// the short rail as well as a clear route between the two uprights.
export const libraryYaw = Math.atan2(12, 4)
export const libraryAt = (u: number, d: number): Vec2 => [
  719.1 + u * Math.cos(libraryYaw) + d * Math.sin(libraryYaw),
  -2351.2 - u * Math.sin(libraryYaw) + d * Math.cos(libraryYaw),
]
const rails = [9.031, 10.832]
export const yellow: [Vec2, Vec2][] = rails.map((u) => [libraryAt(u, 0.277), libraryAt(u, 3.532)])
export const seat = libraryAt(13.143, 4.632)

type Quad = [Vec2, Vec2, Vec2, Vec2]
function pad([x, z]: Vec2, yaw: number, w: number, d: number): Quad {
  const p = (i: number, j: number): Vec2 => [
    x + (i * w * Math.cos(yaw)) / 2 + (j * d * Math.sin(yaw)) / 2,
    z - (i * w * Math.sin(yaw)) / 2 + (j * d * Math.cos(yaw)) / 2,
  ]
  return [p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)]
}

// The benches, letter box, stands and cycle rail correspond to
// n9610617042/44/45, n525704307, n7067451085/86, n7081411195 and n8790523364.
// Widths are estimated. Keep a gap aligned with w1044450255 at the rail.
export const benches: [Vec2, number][] = [
  [at(10.09, 17.8), yaw + Math.PI],
  [at(15.83, 10.2), yaw + Math.PI / 2],
  [at(3.81, -6.53), yaw],
]
export const beds: [Vec2, number, number][] = [
  [at(6.526, 4.553), 6.225, 2.867],
  [at(13.893, 10.147), 2.534, 5.12],
  [at(-22.727, 6.993), 10.65, 1.643],
  [at(7.375, -4.684), 5.218, 2.442],
]
export const bins = [at(10.515, -4.997), at(11.166, -4.997), at(9.297, 6.487)]
export const post = at(18.66, -6.03)
export const board = at(-21.442, -6.571)
export const hoops: [Vec2, number, number][] = [
  [at(-22.701, -1.721), 4, 1],
  [at(-23.143, -4.759), 3, -1],
  [at(-13.464, 3.619), 3, 1],
  [at(-14.616, -7.882), 2, -1],
]
export const railsAt = [at(-9.972, -2.476), at(-9.972, 2.694)]
export const fence = [at(-28.073, 6.116), at(-17.377, 6.116)]
type Solid = NonNullable<PlacePlan['solids']>[number]
const furniture: Solid[] = [
  ...benches.map(([p, a], i): Solid => ['seat-' + i, pad(p, a, 1.801, 0.538), 0.894]),
  ...bins.map((p, i): Solid => ['bin-' + i, pad(p, yaw, 0.568, 0.568), 1.391]),
  ...beds.map(([p, w, d], i): Solid => ['bed-' + i, pad(p, yaw, w, d), i === 2 ? 1.588 : 1.042]),
  ...hoops.map(
    ([p, n, bike], i): Solid => [
      'cycles-' + i,
      pad(p, yaw, (n - 1) * 1.011 + 0.362, bike < 0 ? 0.812 : 1.723),
      1.061,
    ]
  ),
  ...railsAt.map((p, i): Solid => ['barrier-' + i, pad(p, yaw, 0.054, 2.574), 1.099]),
  ['post', pad(post, yaw, 0.494, 0.494), 1.423],
  ['board', pad(board, yaw, 0.287, 1.113), 3.544],
]

export default {
  bounds: [673, -2369, 757, -2270],
  walls: [
    ['fence', fence, 0.087, 0.864],
    ...yellow.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.061, 0.974]),
  ],
  solids: [...furniture, ['bench', pad(seat, libraryYaw - Math.PI / 2, 1.837, 0.548), 0.926]],
} satisfies PlacePlan
