import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// D10 B185. Local frames on the eaves, the join in the semis and the
// left end of No. 77. The foot and cycle path on w701664956 stays clear.
export const porchYaw = Math.atan2(8.9, -4)
export const pairYaw = Math.atan2(5.3, -1.6)
export const bungalowYaw = Math.atan2(6.8, -2.2)
export const porch = frameAt([2096.3, -2295.5], porchYaw)
export const pair = frameAt([2106.4, -2271.7], pairYaw)
export const bungalow = frameAt([2111.1, -2255.5], bungalowYaw)

// The tall locked gate is beside the front door, with the red garage
// behind. Both leaves on the bungalow drive stand open for side access.
// https://www.rightmove.co.uk/house-prices/details/2b66f61d-717e-4008-ba12-bb72c86458c3
// https://www.rightmove.co.uk/house-prices/details/ded63cad-b432-4d1d-af3f-acffa9f5b17c
export const gates: [Vec2, Vec2, number][] = [
  [pair(5.617, 0.629), pair(7.725, 0.629), 2.182],
  [bungalow(6.347, 11.759), bungalow(6.987, 10.628), 0.946],
  [bungalow(8.659, 10.551), bungalow(9.068, 11.759), 0.946],
]

export const drives: Yard = {
  paving: [
    // The drive continues to the garage along the side of each house.
    {
      ring: [pair(5.552, 0.752), pair(7.771, 0.752), pair(9.862, -13.25), pair(5.911, -13.001)],
      finish: 'asphalt:#7f6c57',
      y: -0.019,
    },
    {
      ring: [bungalow(7.121, 1.482), bungalow(9.168, 1.482), bungalow(9.81, -10.869), bungalow(7.32, -10.789)],
      finish: 'castConcrete:#988c79',
      y: -0.019,
    },
    {
      ring: [pair(-0.075, 1.019), pair(-1.243, 1.019), pair(-1.619, 10.686), pair(-0.412, 10.686)],
      finish: 'aggregate:#6f5742',
      y: -0.002,
    },
  ],
  edges: [
    { kind: 'board', line: [porch(9.765, -1.791), porch(11.069, -1.791)], height: 2.036, tint: '#614632' },
    // The present fence is the taller, lighter timber face in the later listing.
    // https://www.rightmove.co.uk/house-prices/details/f68d4469-c708-4c19-91d9-b5c14a43b4b4
    { kind: 'palings', line: [pair(-7.112, -11.15), bungalow(9.068, 11.759)], height: 1.539, tint: '#b58e66' },
    {
      kind: 'wall',
      line: [pair(0, 0.702), pair(-0.412, 10.704)],
      height: 0.716,
      tint: 'gault:#c4af8c',
      coping: 'stone:#dcc8aa',
    },
    {
      kind: 'privet',
      line: [pair(9.986, -12.82), pair(8.073, 0), pair(8.322, 10.284)],
      height: 2.427,
      depth: 0.766,
      tint: '#75803e',
    },
    {
      kind: 'privet',
      line: [bungalow(0.046, 11.759), bungalow(6.347, 11.759)],
      height: 1.096,
      depth: 1.147,
      tint: '#516929',
    },
  ],
  shrubs: [
    [...porch(-0.637, 1.412), 0.942, '#536539'],
    [...porch(6.954, 1.075), 0.462, '#577038'],
    [...porch(7.907, 1.084), 0.517, '#4a622a'],
    [...bungalow(1.11, 0.604), 0.619, '#72873d'],
    [...bungalow(2.025, 0.612), 0.523, '#617335'],
    [...bungalow(3.291, 0.622), 0.708, '#64813c'],
    [...bungalow(3.99, 0.603), 0.612, '#71903e'],
    [...bungalow(4.879, 0.592), 0.441, '#59752e'],
    [...pair(-2.916, 1.117), 0.935, '#7a8939'],
    [...pair(-2.245, 1.118), 0.716, '#748248'],
    [...pair(-0.696, 1.431), 0.802, '#6c8d37'],
    [...pair(-0.823, 2.327), 1.073, '#7a9143'],
    [...pair(-0.98, 3.298), 1.299, '#7d993c'],
    [...pair(-0.743, 4.486), 1.171, '#8aa445'],
    [...pair(-0.928, 5.45), 0.793, '#748b34'],
    [...pair(-0.914, 9.169), 0.63, '#718034'],
    [...pair(-0.798, 9.892), 0.49, '#627338'],
    [...pair(-0.916, 6.939), 0.631, '#6f863a'],
    [...pair(-1.041, 8.051), 0.733, '#73883a'],
    [...bungalow(0.176, 4.383), 2.622, '#4e6330'],
    [...bungalow(0.514, 6.466), 2.424, '#536d32'],
    [...bungalow(0.194, 8.403), 2.792, '#60763a'],
    [...bungalow(1.172, 9.372), 1.985, '#4f6529'],
  ],
  bins: [
    [...pair(7.22, -0.264), pairYaw, '#373833'],
    [...bungalow(10.278, 0.284), bungalowYaw, '#355842'],
  ],
}

const guarded = guards(drives)
export default {
  bounds: [2090, -2305, 2124, -2255],
  trees: [[...porch(10.716, 1.653), 7.941, 6.194, 'Picea']],
  walls: [
    ...guarded.walls,
    ...gates.map(([a, b, h], i): NonNullable<PlacePlan['walls']>[number] => ['gate-' + i, [a, b], 0.066, h]),
  ],
  solids: [...guarded.solids, ...bushes(drives)],
} satisfies PlacePlan
