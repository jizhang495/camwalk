import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { bushes, guards, plot, thicketEnds, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'

// X follows the red brick frontage towards the West Wing. The old
// map joins four buildings into one outline with a deep open court.
// Use the same eaves and setbacks for the bodies and walking limits.
export const site = axis([133.5, 1266.3], Math.PI - 0.451)
const p = site.at
const yaw = site.yaw

function range(left: number, right: number, front: number, back: number, top: number) {
  const centre = (left + right) / 2
  const middle = (front + back) / 2
  const width = right - left
  const depth = front - back
  return { left, right, front, back, top, centre, middle, width, depth }
}
export type Range = ReturnType<typeof range>

// Surveyed fronts of the house, taller return, glazed link and extension.
export const old = range(-1.387, 8.912, -1.769, -12.283, 7.139)
export const house = range(8.912, 22.944, -0.842, -14.222, 7.151)
export const link = range(22.944, 26.031, -4.261, -12.382, 5.313)
export const west = range(26.031, 49.643, -3.648, -16.997, 5.712)
export const door = range(14.176, 16.887, 0.171, house.front, 3.051)

// The long rear connection changes height twice before the low
// pavilion meets the final hip. The garden bays project into the lawn.
export const neck = range(-9.623, 1.402, -12.189, -20.778, 3.449)
export const middle = range(-11.487, 3.917, -20.778, -35.609, 3.507)
export const south = range(-9.348, 1.477, -35.609, -62.761, 3.703)
export const end = range(-12.396, 0.771, -62.761, -84.947, 5.808)
export const pavilion = range(0.771, 23.934, -77.359, -88.173, 3.326)
export const rearBay = range(17.986, 21.782, house.back, -15.017, 3.222)
export const gardenBay = range(4.729, 8.638, old.back, -16.343, 3.491)
export const side = range(house.right, 23.71, -0.938, link.front, 3.983)
// A separate low block beside the approach is visible in October
// 2024. Its estimated footprint follows the 1 m surface survey.
export const calm = range(-17.067, -9.641, -1.916, -8.25, 2.781)
const wings = [old, house, door, link, west, neck, middle, south, end, pavilion, rearBay, gardenBay, side]
const floor: OpenFloor = {
  solid: wings.map((r) => plot(p(r.centre, r.middle), yaw, r.width, r.depth)),
  walks: [],
  ceilings: [],
}
export const mrcChaucerGround = new Map([['w33173057', floor]])

// The gate piers are parallel to Chaucer Road. The March 2022
// photograph looks through the drive from just beyond the brick caps.
const gate = axis(p(-2.381, 11.767), yaw - 0.106)
export const posts = [0, 5.584].map((x) => axis(gate.at(x, 0), gate.yaw))
export const lids: [number, number, number, number][] = [
  [-1.026, 12.046, 0.541, 0.656],
  [-0.027, 12.058, 0.512, 0.661],
  [0.236, 11.407, 0.632, 0.587],
]
export const slope = { left: 23.872, right: 25.812, length: 5.63 }
export const deck = range(11.083, 19.117, -15.244, -18.857, 0.136)
export const benches = [14.296, 17.721]
export const yards: Yard = {
  paving: [
    { ring: plot(p(-6.123, -0.597), yaw, 6.893, 7.709), finish: 'asphalt:#a4a098', y: 0.012 },
    { ring: plot(p(-2.042, -1.214), yaw, 1.269, 3.839), finish: 'flags:#a69e92', y: 0.01 },
    { ring: plot(p(11.133, 5.81), yaw, 4.133, 1.899), finish: 'aggregate:#6a533d', y: 0.016 },
    {
      ring: [
        p(-2.698, 0.707),
        p(23.104, 0.707),
        p(23.104, 10.787),
        p(2.545, 10.787),
        p(2.791, 12.259),
        p(-2.064, 11.726),
        p(-2.078, 9.912),
        p(-2.698, 9.912),
      ],
      finish: 'asphalt:#a4a098',
      y: 0.011,
    },
    {
      ring: [p(-2.064, 11.726), p(2.791, 12.259), p(2.986, 18.213), p(-2.112, 17.709)],
      finish: 'asphalt:#999a92',
      y: 0.011,
    },
    { ring: plot(p(30.517, 3.762), yaw, 14.826, 14.05), finish: 'asphalt:#999a92', y: 0.011 },
    { ring: plot(p(15.144, -19.175), yaw, 16.007, 0.665), finish: 'flags:#a49f93', y: 0.012 },
    { ring: plot(p(21.573, -16.927), yaw, 4.912, 3.84), finish: 'looseGravel:#a5a090', y: 0.011 },
    { ring: plot(p(25.152, -82.765), yaw, 2.436, 10.812), finish: 'herringbone:#a08370', y: 0.011 },
  ],
  edges: [
    {
      kind: 'board',
      line: [p(calm.right, -5.606), p(-9.174, -5.926), p(-9.174, -8.221)],
      height: 1.992,
      tint: '#887668',
    },
    {
      kind: 'leaves',
      line: [p(-2.916, 11.743), p(-2.929, 7.45), p(-3.712, 6.251)],
      height: 2.874,
      depth: 1.042,
      tint: '#365430',
    },
    {
      kind: 'leaves',
      line: [p(3.628, 12.317), p(9.026, 12.936), p(15.064, 13.533)],
      height: 1.667,
      depth: 0.802,
      tint: '#446131',
    },
  ],
  shrubs: [
    ...[0.647, 1.931, 2.637, 5.907, 6.441, 7.186, 8.272, 11.714, 12.932].map(
      (x, i) =>
        [
          ...p(x, x > 9 ? -0.212 : -0.92),
          1.285 + 0.104 * Math.sin(i * 3.5),
          ['#34552e', '#7a6e4a', '#54663b'][i % 3],
        ] as [number, number, number, string]
    ),
    ...[18.117, 19.849, 20.798, 21.922, 22.561].map(
      (x, i) => [...p(x, -0.219), 0.551 + 0.095 * i, '#455e39'] as [number, number, number, string]
    ),
    ...[9.145, 10.31, 11.527, 12.763].map(
      (x) => [...p(x, 6.076), 1.137, '#7c653e'] as [number, number, number, string]
    ),
    [...p(16.481, -15.578), 1.527, '#4c6236'],
  ],
}

type Solid = NonNullable<PlacePlan['solids']>[number]
const { walls, solids } = guards(yards)
const ramp: NonNullable<PlacePlan['walls']> = [slope.left, slope.right].map((x, i) => [
  'rail-' + i,
  [p(x, link.front), p(x, link.front + slope.length)],
  0.057,
  1.14,
])

export default {
  bounds: [71, 1239, 149, 1336],
  walls: [...walls, ...ramp],
  solids: [
    ...solids,
    ...bushes(yards),
    ...thicketEnds(yards),
    ['calm', plot(p(calm.centre, calm.middle), yaw, calm.width, calm.depth), calm.top],
    ...posts.map(({ origin, yaw }, i): Solid => ['post-' + i, plot(origin, yaw, 0.785, 0.745), 1.608]),
    ['step', plot(p(door.centre, door.front + 0.417), yaw, 2.516, 0.834), 0.464],
    ['rear-table', plot(p(16.018, -17.037), yaw, 1.215, 1.089), 0.897],
    ...benches.map((x, i): Solid => ['bench-' + i, plot(p(x, -17.037), yaw, 0.618, 1.773), 1.113]),
  ],
  // Survey peaks over the drive and garden. The gate stem
  // and exact crown spreads are estimates from both forecourt views.
  trees: [
    [...p(3.171, 11.385), 10.14, 5.873],
    [...p(11.184, 5.71), 12.726, 9.414, 'Quercus ilex'],
    [...p(22.615, 13.176), 12.742, 6.533],
    [...p(37.261, 14.967), 19.73, 12.317],
    [...p(44.546, 1.853), 10.893, 7.529],
    [...p(43.421, -25.053), 10.095, 7.85],
    [...p(37.345, -50.826), 19.103, 10.243],
    [...p(7.129, -66.87), 16.249, 14.087],
    [...p(18.011, -59.704), 11.414, 9.543],
    [...p(23.523, -52.298), 9.389, 7.78],
  ],
} satisfies PlacePlan
