import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Front left corners in the Grantchester Road photographs. The row bends
// at both ends. Hold each pair together, behind the existing north walk.
function frontage(x: number, z: number, yaw: number) {
  return { x, z, yaw, at: frameAt([x, z], yaw) }
}
export const two = frontage(-544.876, 3330.4, -0.226159)
export const six = frontage(-557.991, 3325.799, -0.331223)
export const ten = frontage(-574.922, 3319.122, -0.309216)
export const eighteen = frontage(-589.31, 3310.009, -0.307216)
export const twenty = frontage(-607.778, 3307.489, -0.356252)
export type Frontage = typeof two

// Timber doors close the former carriage arch.
// Treat it like the other private thresholds. The small front gables
// project over their own gardens, all clear of the continuous pavement.
function plot(front: Frontage, ...parts: [number, number, number, number][]): OpenFloor {
  return {
    solid: parts.map(([a, b, back, face]) =>
      boxAt(front.at((a + b) / 2, (face + back) / 2), front.yaw, b - a, face - back)
    ),
    ceilings: [],
    walks: [],
  }
}
export const cottageGround = new Map<string, OpenFloor>([
  ['w150902633', plot(two, [6.5, 13, -6.63, 0], [6.5, 10.925, 0, 1.293])],
  ['w430553366', plot(two, [0, 6.5, -6.63, 0], [2.104, 6.5, 0, 1.293])],
  ['w150902639', plot(six, [5.601, 11.208, -6.74, 0], [5.601, 9.26, 0, 0.475])],
  ['w430553437', plot(six, [0, 5.601, -6.74, 0], [4.122, 5.601, 0, 0.475])],
  ['w150902641', plot(ten, [0, 16.1, -6.917, 0])],
  ['w150904762', plot(eighteen, [0, 13.88, -5.878, 0], [0.86, 6.34, -10.06, -5.878])],
  ['w150904756', plot(twenty, [0, 15.84, -7.43, 0])],
])
export const pickets = [
  six.at(-0.372, 1.111),
  six.at(11.562, 1.94),
  two.at(0, 2.057),
  two.at(10.92, 3.739),
  two.at(15.525, 3.031),
]
export const laneGate = [twenty.at(-6.36, 0), twenty.at(-3.489, 0), twenty.at(0, 0)]
// The hedge behind the brickwork stops either side of the short wicket.
export const clipped = [
  twenty.at(15.84, -0.066),
  eighteen.at(6.761, 4.417),
  eighteen.at(7.693, 4.475),
  ten.at(0, 0.835),
]
export const edge10 = (x: number): Vec2 => ten.at(x, 0.835 + x * 0.08)
export const walls10 = [
  [2.129, 4.145],
  [5.268, 8.184],
  [11.901, 16.033],
]
export const returns10 = [8.184, 10.516, 11.901, 16.033]
export const studio = eighteen.at(-3.512, -8.052)
type Guard = NonNullable<PlacePlan['walls']>[number]

export default {
  bounds: [-616, 3295, -527, 3340],
  homes: [...cottageGround.keys()],
  walls: [
    ['pickets', pickets, 0.137, 1.106],
    ['west-gate', laneGate, 0.148, 1.502],
    ['garden', clipped, 0.294, 1.257],
    ...walls10.map(([a, b], i): Guard => ['court-' + i, [edge10(a), edge10(b)], 0.245, 1.138]),
    ...returns10.map((x, i): Guard => ['return-' + i, [ten.at(x, 0), edge10(x)], 0.238, 1.454]),
  ],
  solids: [['studio', boxAt(studio, eighteen.yaw, 6.043, 7.36), 5.532]],
} satisfies PlacePlan
