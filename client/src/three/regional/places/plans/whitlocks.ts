import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { axis, type Range } from './ansteyFarm'

// Each front faces local +Z, with a marked change of angle at No. 52.
export const thatch = axis([-338.6, 3373.1], 1.345)
export const cottage: Range = [-2.146, 10.631, -3.883, 1.591]
export const lean: Range = [cottage[0], 3.086, -6.579, cottage[2]]
export const porch: Range = [-3.047, cottage[0], -3.933, -2.526]

export const flats = axis([-337.5, 3335.9], 1.564)
export const frontage: Range = [-0.623, 24.877, -11.356, -3.334]
export const rear: Range = [8.065, 24.877, -55.046, frontage[2]]
export const bays: Range[] = [
  [4.725, 7.432, frontage[3], -2.455],
  [16.031, 19.713, frontage[3], -2.553],
]
// Long canopies on slender uprights. Leave both paths walkable up
// to the locked vestibules and retain the visibility splay on the north.
export const canopies: Range[] = [
  [4.813, 7.337, -2.327, 3.352],
  [16.104, 19.632, -2.422, 3.419],
]

function shape(frame: typeof flats, [l, r, b, f]: Range) {
  return boxAt(frame.at((l + r) / 2, (b + f) / 2), frame.yaw, r - l, f - b)
}
export const whitlocksGround = new Map<string, OpenFloor>([
  ['w150899994', { solid: [cottage, lean, porch].map((q) => shape(thatch, q)), ceilings: [], walks: [] }],
  [
    'w150899274',
    {
      solid: [frontage, rear, ...bays].map((q) => shape(flats, q)),
      ceilings: canopies.map((q) => shape(flats, q)),
      walks: [],
    },
  ],
])

const p = thatch.at,
  q = flats.at
export const fence = [p(-1.764, 1.595), p(-0.762, 4.909), p(10.816, 2.338)]
export const north = [p(10.943, 1.789), p(12.593, 1.371)]
export const planting = [
  [q(-0.537, 3.033), q(4.431, 3.023)],
  [q(7.701, 3.036), q(15.685, 3.043)],
]
export const rampWalls = canopies.flatMap(([l, r, b, f]) => [
  [q(l - 0.084, b), q(l - 0.084, f + 0.116)],
  [q(r + 0.084, b), q(r + 0.084, f + 0.116)],
])
export const cycle = q(19.035, -1.079)

export default {
  bounds: [-393, 3306, -332, 3381],
  homes: [...whitlocksGround.keys()],
  trees: [
    [...p(9.167, -9.453), 12.81, 8.192],
    [...p(13.597, -0.031), 12.947, 7.531],
  ],
  walls: [
    ['pickets', fence, 0.108, 1.018],
    ['north', north, 0.913, 2.364],
    ['west-hedge', planting[0], 0.714, 1.092],
    ['east-hedge', planting[1], 0.712, 1.082],
    ...rampWalls.map((line, i): NonNullable<PlacePlan['walls']>[number] => [
      'ramp-' + i,
      line,
      0.247,
      i === 3 ? 0.189 : 0.714,
    ]),
  ],
  solids: [['bicycle', boxAt(cycle, flats.yaw, 0.517, 1.793), 1.163]],
} satisfies PlacePlan
