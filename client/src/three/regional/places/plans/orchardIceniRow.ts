import { plotAt } from '../../orchardIceniRecess'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

const row = {
  w868757895: plotAt(
    [
      [-41.6, -3116.3],
      [-41.3, -3126.1],
      [-46.3, -3126.3],
      [-46.7, -3116.5],
    ],
    -1,
    1.316,
    'end'
  ),
  w868757896: plotAt(
    [
      [-36.6, -3116.1],
      [-36.3, -3124.4],
      [-41.3, -3124.6],
      [-41.6, -3116.3],
    ],
    1,
    1.281,
    'stock',
    'enamel:#667575'
  ),
  w868757897: plotAt(
    [
      [-31.6, -3116],
      [-31.2, -3124.2],
      [-36.3, -3124.4],
      [-36.6, -3116.1],
    ],
    -1,
    1.145,
    'blue'
  ),
  w868757898: plotAt(
    [
      [-26.5, -3115.8],
      [-26.2, -3124],
      [-31.2, -3124.2],
      [-31.6, -3116],
    ],
    1,
    1.137,
    'blue'
  ),
  w868757899: plotAt(
    [
      [-21.5, -3115.6],
      [-21.2, -3123.8],
      [-26.2, -3124],
      [-26.5, -3115.8],
    ],
    1,
    1.158,
    'white'
  ),
  w868757900: plotAt(
    [
      [-16.5, -3115.4],
      [-16.1, -3123.6],
      [-21.2, -3123.8],
      [-21.5, -3115.6],
    ],
    -1,
    1.144,
    'blue'
  ),
  w868757901: plotAt(
    [
      [-11.4, -3115.2],
      [-11.1, -3123.4],
      [-16.1, -3123.6],
      [-16.5, -3115.4],
    ],
    1,
    1.135,
    'blue'
  ),
  w868757902: plotAt(
    [
      [-6.4, -3115],
      [-6.1, -3123.3],
      [-11.1, -3123.4],
      [-11.4, -3115.2],
    ],
    -1,
    1.218,
    'stock'
  ),
  w868757903: plotAt(
    [
      [-1.4, -3114.8],
      [-1, -3124.7],
      [-6, -3124.9],
      [-6.4, -3115],
    ],
    1,
    1.247,
    'end'
  ),
}
export const plots: Record<string, ReturnType<typeof plotAt>> = row
export const orchardIceniRecesses = Object.fromEntries(Object.entries(row).map(([id, p]) => [id, p.cut]))

// The planted ends stand within the kerbside parking strip. The two beds
// and the parked cars leave the through lane of w26136045 continuous.
export const axis = Math.atan2(-3, 53.7)
const lane = frameAt([-49.5, -3112.9], axis)
export const beds = [lane(1.748, -1.864), lane(44.312, -1.953)]
export const lamps = [lane(7.227, -2.976), lane(31.579, -3.048)]
const walk = frameAt([-46.7, -3116.5], Math.atan2(-1.7, 45.3))
const bedsides = [
  [2.575, 4.907, 0.519],
  [5.266, 7.337, 0.494],
  [12.227, 17.688, 0.627],
  [20.276, 22.643, 0.585],
  [27.609, 32.894, 0.691],
  [38.14, 40.193, 0.578],
]
export const garden: Yard = {
  paving: [
    ...Object.values(row).map(({ porch }) => ({ ring: porch, finish: 'flags:#aa8c76', y: -0.008 })),
    {
      ring: [walk(-0.253, 0.003), walk(45.371, 0.012), lane(48.288, -2.928), lane(2.342, -2.923)],
      finish: 'pavement:#997b67',
      y: -0.019,
    },
    {
      ring: [walk(45.318, 0.028), walk(45.334, -10.028), walk(46.586, -10.031), walk(46.621, 0.019)],
      finish: 'flags:#9e856d',
      y: -0.017,
    },
  ],
  edges: [
    ...bedsides.map(([a, b, d]) => ({
      kind: 'privet' as const,
      line: [walk(a, d), walk(b, d)],
      depth: 0.523,
      height: 0.872,
      tint: '#64752e',
    })),
    // The TL4060 first returns separate two low planted beds here.
    {
      kind: 'leaves',
      line: [lane(4.001, 4.418), lane(12.161, 5.253)],
      height: 0.958,
      depth: 1.379,
      sprays: 2.491,
      tint: '#54642f',
    },
    {
      kind: 'leaves',
      line: [lane(15.952, 5.119), lane(21.583, 5.114), lane(31.517, 4.168)],
      height: 0.734,
      depth: 1.223,
      sprays: 1.94,
      tint: '#677532',
    },
    {
      kind: 'leaves',
      line: [lane(33.581, 4.026), lane(39.935, 3.92), lane(45.715, 3.831)],
      height: 1.297,
      depth: 1.254,
      sprays: 2.743,
      tint: '#465a32',
    },
    {
      kind: 'leaves',
      line: [walk(46.884, -0.528), walk(46.896, -4.573), walk(46.935, -9.821)],
      height: 1.795,
      depth: 0.821,
      tint: '#4d562e',
    },
  ],
  shrubs: [
    [...walk(13.452, 0.522), 0.862, '#97a446'],
    [...walk(30.509, 0.667), 0.826, '#596d37'],
    [...walk(38.428, 0.467), 0.782, '#c6b959'],
  ],
  cars: [
    parked(lane(8.427, -1.945), lane(9.411, -1.945), 0, 0.968),
    parked(lane(18.658, -1.967), lane(19.657, -1.967), 2, 1.012),
    parked(lane(24.153, -1.967), lane(25.149, -1.967), 3, 0.839),
    parked(lane(32.637, -1.975), lane(33.618, -1.975), 1, 0.979),
  ],
}
const { walls, solids } = guards(garden)
for (const [i, p] of beds.entries()) solids.push(['bed-' + i, plot(p, axis, 2.813, 1.547), 0.132])
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.104), 5.332])

export default {
  homes: Object.keys(row),
  bounds: [-50, -3128, 3, -3102],
  walls,
  solids,
  trees: [
    [...beds[0], 7.818, 3.033],
    [...beds[1], 8.107, 3.072],
  ],
} satisfies PlacePlan
