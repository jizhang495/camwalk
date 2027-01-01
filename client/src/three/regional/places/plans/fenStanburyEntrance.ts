import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Yard } from '../../yardPlan'

export const row: Vec2 = [3571, -2115.8]
export const rowYaw = Math.atan2(-7.18, -1.79)
export const pair: Vec2 = [3567.3, -2103.3]
export const pairYaw = Math.atan2(-14.16, -4.57)
const r = frameAt(row, rowYaw),
  p = frameAt(pair, pairYaw)
export const gate = r(0.917, -17.706)
const flags = 'flags:#aa967b'

// The front gardens reach the footway on Church Street. The turn
// into Stanbury Close stays open to the left of the silver birch.
export const yard: Yard = {
  paving: [
    {
      ring: [r(0.071, -8.132), r(4.133, -8.131), r(4.137, -10.455), r(0.062, -10.46)],
      finish: 'flags:#b9a797',
      y: -0.012,
    },
    {
      ring: [r(-4.552, -1.322), r(-3.518, -1.322), r(-3.88, 7.288), r(-4.991, 7.241)],
      finish: flags,
      y: -0.013,
    },
    { ring: [r(0.492, 0.027), r(1.558, 0.024), r(1.551, 7.882), r(0.491, 7.772)], finish: flags, y: -0.013 },
    { ring: [r(4.072, 0.027), r(5.046, 0.026), r(5.503, 8.195), r(4.584, 8.113)], finish: flags, y: -0.013 },
    {
      ring: [r(-5.973, 7.156), r(7.995, 8.393), r(7.972, 9.955), r(-6.089, 8.726)],
      finish: 'aggregate:#a69781',
      y: -0.012,
    },
    {
      ring: [
        p(-3.599, -6.139),
        p(-0.233, -6.139),
        p(-0.156, 0.029),
        p(1.563, 0.012),
        p(1.737, 8.668),
        p(-3.62, 8.591),
      ],
      finish: 'aggregate:#a3977b',
      y: -0.012,
    },
    {
      ring: [p(10.875, 0.023), p(15.617, 0.017), p(15.646, 8.843), p(10.956, 8.783)],
      finish: 'aggregate:#a99983',
      y: -0.012,
    },
  ],
  sheds: [
    {
      at: r(3.539, -9.607),
      yaw: rowYaw + Math.PI,
      size: [1.029, 1.684, 1.345, 1.52],
      walls: 'matte:#8d5338',
      roof: 'matte:#827967',
      door: '#804930',
    },
  ],
  edges: [
    {
      kind: 'board',
      line: [r(4.151, -8.226), r(4.086, -17.725), r(0.027, -17.706)],
      height: 1.628,
      tint: '#754737',
    },
    {
      kind: 'privet',
      line: [r(0.067, -9.838), r(0.094, -17.657)],
      depth: 0.785,
      height: 1.978,
      tint: '#647039',
    },
    {
      kind: 'board',
      line: [r(7.668, -7.674), r(7.731, 2.756), r(8.906, 2.853)],
      height: 1.61,
      tint: '#665b43',
    },
    {
      kind: 'leaves',
      line: [r(-2.322, 5.146), r(-1.103, 5.584)],
      height: 0.771,
      depth: 1.265,
      tint: '#7c9a51',
    },
    { kind: 'leaves', line: [p(3.446, 5.312), p(8.947, 5.484)], height: 0.883, depth: 0.837, tint: '#657b45' },
  ],
  shrubs: [
    [...r(3.473, -11.425), 0.877, '#6c7a39'],
    [...r(3.713, -13.328), 0.466, '#658041'],
    [...r(2.843, -16.827), 0.917, '#607656'],
    [...r(3.581, 6.981), 0.86, '#93a339'],
    [...r(3.936, 6.271), 0.823, '#a6a835'],
    [...r(3.281, 6.278), 0.902, '#92a735'],
    [...r(1.939, 2.768), 0.829, '#97a03c'],
    [...r(3.109, 2.428), 0.722, '#75903d'],
    [...r(-1.889, 4.473), 0.897, '#748d54'],
    [...r(-0.409, 5.057), 0.801, '#739555'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3553, -2125, 3590, -2085],
  homes: ['w211724226', 'w211724264', 'w800526298', 'w800526297', 'w800526296'],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ['brick-pier', plot(r(1.597, -17.706), rowYaw, 0.293, 0.293), 1.962],
    ['left-pier', plot(r(-4.84, -0.603), rowYaw, 0.272, 0.322), 2.326],
    ['right-pier', plot(r(-3.306, -0.603), rowYaw, 0.272, 0.322), 2.326],
  ],
  trees: [
    [...r(4.456, -15.928), 5.877, 4.169],
    [...r(3.719, 6.704), 10.846, 8.412, 'Betula'],
    [...r(-3.098, 5.711), 6.641, 4.315],
    [...r(-0.537, 3.517), 2.816, 1.552, 'Taxus'],
  ],
} satisfies PlacePlan
