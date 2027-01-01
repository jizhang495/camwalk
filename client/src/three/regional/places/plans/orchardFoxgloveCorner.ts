import type { Vec2 } from '../../../../geo'
import { house } from '../../orchardFoxgloveBay'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

export const origin: Vec2 = [-53.9, -3258.1]
export const yaw = -0.486
const f = frameAt(origin, yaw)

// The prominent stair is angled between the two entries. The tower
// and brick wing stop short of the footway around the corner.
export const west = [
  f(-3.012, -1.127),
  f(0.28, 1.293),
  f(1.174, -0.411),
  f(3.287, -0.411),
  f(3.287, 0.361),
  f(13.864, 0.361),
  f(13.864, -6.68),
  f(5.836, -6.68),
  f(2.511, -16.65),
  f(-6.413, -14.881),
  f(-3.924, -4.688),
  f(-2.506, -4.801),
]
export const east = [
  f(13.864, 0.361),
  f(23.949, 0.361),
  f(23.949, -11.947),
  f(17.249, -11.947),
  f(16.256, -11.947),
  f(16.256, -6.68),
  f(13.864, -6.68),
]
export const small = house([east[2], f(23.949, -23.772), f(17.249, -23.772), east[3]], -1, 'right')
export const orchardFoxgloveCornerWalls = {
  w262206603: { corners: 6, ring: west.flat() },
  w262206605: { corners: 8, ring: east.flat(), parts: [small.ring.flat()] },
}

export const lamp = f(19.796, 2.858)
export const bike = f(7.558, 2.943)
export const plate = f(4.598, 2.311)
export const grit = f(-1.652, 0.872)
export const garden: Yard = {
  paving: [
    {
      ring: [f(-2.67, 4.789), f(24.177, 4.282), f(24.18, 1.81), f(-1.341, 2.182)],
      finish: 'asphalt:#9d6b64',
      y: -0.017,
    },
    {
      ring: [f(0.89, 2.294), f(3.282, 2.294), f(3.282, -0.54), f(1.086, -0.54)],
      finish: 'flags:#b49979',
      y: -0.011,
    },
    {
      ring: [f(-5.733, -1.752), f(-2.509, -1.358), f(-2.481, -4.87), f(-5.711, -4.513)],
      finish: 'flags:#b29b87',
      y: -0.021,
    },
    {
      ring: [f(-6.927, -3.309), f(-4.983, -4.118), f(-7.58, -15.516), f(-9.938, -14.981)],
      finish: 'asphalt:#968474',
      y: -0.017,
    },
    {
      ring: [f(23.855, -0.253), f(25.283, -0.354), f(25.107, -23.789), f(23.803, -23.792)],
      finish: 'herringbone:#af9e84',
      y: -0.017,
    },
  ],
  edges: [
    { kind: 'privet', line: [f(3.814, 1.671), f(22.981, 1.593)], height: 1.027, depth: 0.743, tint: '#4d643b' },
    {
      kind: 'rails',
      line: [f(3.496, 0.405), f(3.497, 2.016), f(23.438, 1.973), f(23.447, 0.406)],
      height: 1.186,
      tint: 'gault:#ccb389',
      coping: 'gault:#bfac89',
    },
    {
      kind: 'rails',
      line: [f(-4.028, -5.373), f(-5.409, -5.24), f(-7.753, -14.717), f(-6.581, -14.872)],
      height: 1.126,
      tint: 'gault:#c3ac84',
      coping: 'gault:#bfaa8c',
    },
    {
      kind: 'board',
      line: [f(17.18, -12.438), f(10.482, -12.476), f(10.482, -23.768), f(17.248, -23.768)],
      height: 1.767,
      tint: '#866344',
    },
  ],
  shrubs: [
    [...f(-0.454, 1.114), 0.832, '#697343'],
    [...f(0.379, 1.566), 0.816, '#5d723d'],
    [...f(-2.526, -0.578), 0.591, '#63743c'],
  ],
}
const { walls, solids } = guards(garden)
walls.push(['blade', [f(3.959, 2.311), f(5.237, 2.311)], 0.088, 0.806])
solids.push(
  ['lamp', post(lamp, 0.154), 7.046],
  ['cycle', post(bike, 0.089), 2.391],
  ['grit', post(grit, 0.664), 0.587]
)
export default {
  homes: ['w262206603', 'w262206605'],
  walls,
  solids,
  bounds: [-62, -3278, -17, -3240],
  trees: [[...f(-8.146, -8.291), 6.711, 4.034]],
} satisfies PlacePlan
