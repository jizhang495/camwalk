import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, plot, post, type Yard } from '../../yardPlan'
import { axis, type Range } from './ansteyFarm'

// Local X runs north. The first four homes step once, the next five
// have a common fascia, and each of the final seven steps west in turn.
// The 1 m surface grid follows those three lines more closely than the
// ends and party returns in the mapped outlines.
export const bay = 5.14
const depth = 8.68
function row(origin: Vec2, yaw: number, start: number, fronts: number[], returns: Range[] = []) {
  const houses = fronts.map((z, i): Range => [start + i * bay, start + (i + 1) * bay, z - depth, z])
  return { ...axis(origin, yaw), houses, returns }
}
export const green = row(
  [-367.5, 3036],
  1.493,
  -12.46,
  [3.38, 3.38, 2.11, 2.11],
  [[-10.995, -7.67, -8.74, -5.3]]
)
export const five = row(
  [-358.6, 3074.5],
  1.498,
  -0.78,
  [1.59, 1.59, 1.59, 1.59, 1.59],
  [
    [9.78, 18.91, -10.85, -7.09],
    [20.561, 23.985, -10.27, -7.09],
  ]
)
export const steps = row(
  [-365.8, 3111.2],
  1.474,
  -0.045,
  [2.255, 0.965, -0.325, -1.615, -2.905, -4.195, -5.485]
)
export type Row = typeof green

function closed(street: Row): OpenFloor {
  return {
    solid: [...street.houses, ...street.returns].map(([l, r, b, f]) =>
      plot(street.at((l + r) / 2, (b + f) / 2), street.yaw, r - l, f - b)
    ),
    walks: [],
    ceilings: [],
  }
}
export const winchmoreDriveGround = new Map<string, OpenFloor>([
  ['w178831279', closed(green)],
  ['w178831281', closed(five)],
  ['w178831284', closed(steps)],
])

const p = green.at,
  q = five.at,
  r = steps.at
export const light = p(2.346, 10.244)
export const corner = q(22.861, 3.673)
export const seat = r(1.978, 2.91)
// Park only on private standing, short of the continuous footway.
// The small hatchbacks on the straight five have particularly short drives.
export const yards: Yard = {
  cars: [
    parked(p(4.508, 5.867), p(4.213, 2.241), 6, 0.972),
    parked(q(8.72, 3.585), q(8.85, 5.697), 0, 0.824),
    parked(q(14.224, 3.561), q(14.069, 5.642), 4, 0.83),
    parked(q(19.541, 3.601), q(19.458, 1.711), 2, 0.825),
    parked(r(7.174, 3.479), r(7.032, 1.11), 6, 0.941),
    parked(r(12.464, 3.608), r(12.522, 0.136), 3, 0.968),
  ],
  bins: [
    [...r(0.724, 2.953), steps.yaw - 0.182, '#404345'],
    [...q(16.415, 5.011), five.yaw + 0.047, '#303034'],
    [...q(11.231, 4.996), five.yaw - 0.205, '#344348'],
  ],
  edges: [
    {
      kind: 'privet',
      line: [p(-2.312, 4.103), p(-2.458, 8.5), p(-2.516, 11.62)],
      height: 0.687,
      depth: 0.62,
      tint: '#9bb25f',
    },
    { kind: 'privet', line: [p(2.072, 3.353), p(2.104, 9.301)], height: 0.598, depth: 0.726, tint: '#adbd71' },
    { kind: 'privet', line: [q(24.213, 1.789), q(24.211, 4.102)], height: 2.148, depth: 1.06, tint: '#647037' },
    { kind: 'privet', line: [r(5.203, 2.787), r(5.124, 4.369)], height: 2.272, depth: 0.96, tint: '#637d3d' },
    { kind: 'hedge', line: [r(10.42, 1.643), r(10.618, 6.74)], height: 0.577, depth: 0.871, tint: '#667732' },
  ],
  shrubs: [
    [...p(2.281, 3.435), 1.776, '#82576e'],
    [...p(2.108, 8.942), 0.872, '#729443'],
    [...p(2.156, 8.145), 0.738, '#766d8c'],
    [...p(-2.52, 10.754), 0.862, '#698335'],
    [...p(2.014, 6.354), 0.858, '#9d7855'],
    [...p(6.89, 5.196), 2.882, '#576444'],
    [...q(21.616, 4.521), 1.213, '#6f7d3d'],
    [...q(10.71, 4.385), 0.719, '#97734a'],
    [...r(10.228, 2.741), 2.15, '#647348'],
    [...r(13.151, 6.237), 2.041, '#586638'],
    [...r(17.759, 5.973), 1.072, '#6a813d'],
    [...r(10.676, 6.491), 0.815, '#56783a'],
    [...r(13.994, 6.148), 0.791, '#688533'],
    [...r(18.525, 5.95), 0.753, '#64834d'],
    [...r(22.033, 5.982), 0.914, '#617e3c'],
    [...r(26.207, 6.328), 0.928, '#779341'],
    [...r(22.913, 5.079), 2.039, '#5a752f'],
    [...r(25.463, 4.638), 3.552, '#668044'],
    [...r(30.77, 6.52), 2.897, '#68833f'],
  ],
}
const { walls, solids } = guards(yards)
export default {
  bounds: [-369, 3027, -351, 3113],
  homes: [...winchmoreDriveGround.keys()],
  walls,
  solids: [
    ...solids,
    ...bushes(yards),
    ['lamp', post(light, 0.185), 4.818],
    ['corner', post(corner, 2.979), 4.925],
    ['seat', plot(seat, steps.yaw, 1.49, 0.577), 0.922],
  ],
  trees: [
    [...p(-3.698, 9.595), 5.853, 5.422],
    [...r(13.339, 5.407), 3.817, 3.579],
  ],
} satisfies PlacePlan
