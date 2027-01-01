import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Yard } from '../../yardPlan'

// The central staircase straddles the bend. The walk w1395035010
// continues between the clipped hedge and the beds on Ring Fort Road.
const south = frameAt([-64.6, -3226.7], Math.atan2(-14.2, -6.5))
const middle = frameAt([-71.1, -3212.5], Math.atan2(-13, -7.6))
const north = frameAt([-78.7, -3199.5], Math.atan2(-11.4, -6.6))
export const angle = Math.atan2(-14.8, 0.5)
const side = frameAt([-85.3, -3188.1], angle)
const east = frameAt([-41.1, -3230.5], Math.atan2(6.1, -13.3))
export const blade = side(1.566, 4.379)
export const entrySign = side(2.721, 7.707)
export const warning = north(7.913, 8.704)
export const cabinet = north(10.133, 4.376)
export const lamps: [Vec2, number][] = [
  [middle(5.489, 7.937), Math.atan2(-13, -7.6)],
  [side(8.489, 6.147), angle],
  [south(1.553, 7.394), Math.atan2(-14.2, -6.5)],
]
export const uprights = [-1, 1].flatMap((s) => [
  middle(11.113 + s * 1.641, 1.462),
  north(2.413 + s * 1.569, 1.04),
])
export const rails = [[side(0.753, 4.372), side(2.401, 4.381), side(2.426, 3.47)]]
export const garden: Yard = {
  paving: [
    {
      ring: [
        south(-10.977, 3.452),
        south(14.53, 3.397),
        middle(1.121, 3.393),
        north(9.852, 3.833),
        north(10.517, 10.551),
        middle(0, 9.296),
        south(-10.949, 8.116),
      ],
      finish: 'asphalt:#998579',
      y: -0.029,
    },
    {
      ring: [
        north(9.812, 3.83),
        side(-1.234, 3.871),
        side(14.702, 3.748),
        side(14.726, 7.422),
        side(3.029, 10.974),
        north(10.491, 10.493),
      ],
      finish: 'asphalt:#967b6d',
      y: -0.026,
    },
    {
      ring: [south(14.537, -0.055), middle(1.093, 0), middle(1.12, 3.735), south(14.515, 3.696)],
      finish: 'flags:#b6a58e',
      y: -0.014,
    },
    {
      ring: [north(10.819, -0.003), north(13.071, 0), north(13.074, 4.892), north(10.825, 4.893)],
      finish: 'flags:#bcae96',
      y: -0.017,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [south(-10.768, 2.782), south(-0.051, 3.114), south(14.381, 3.082)],
      height: 1.238,
      depth: 0.847,
      tint: '#686732',
    },
    {
      kind: 'privet',
      line: [middle(1.125, 3.124), middle(14.952, 3.416), north(10.646, 3.512)],
      height: 1.251,
      depth: 0.816,
      tint: '#637132',
    },
    {
      kind: 'privet',
      line: [north(13.047, 3.498), side(1.691, 3.767), side(3.333, 3.594), side(14.132, 3.217)],
      height: 1.311,
      depth: 0.838,
      tint: '#627538',
    },
    {
      kind: 'privet',
      line: [east(1.019, 0.589), east(13.817, 0.647)],
      height: 1.041,
      depth: 0.646,
      tint: '#577337',
    },
  ],
  cars: [
    parked(south(-6.812, 9.121), south(-5.781, 9.17), 3, 0.954),
    parked(south(3.544, 9.629), south(2.541, 9.581), 2, 0.98),
    parked(south(11.082, 9.715), south(10.115, 9.673), 4, 0.945),
    parked(north(5.105, 10.014), north(6.125, 10.101), 1, 0.939),
  ],
}
const { walls, solids } = guards(garden)
for (const [i, p] of rails.entries()) walls.push(['rail-' + i, p, 0.056, 1.074])
for (const [i, [p]] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.162), 5.741])
for (const [i, p] of uprights.entries()) solids.push(['post-' + i, post(p, 0.077), 6.982])
solids.push(
  ['blade', post(entrySign, 0.145), 2.619],
  ['school', post(warning, 0.146), 2.683],
  ['box', post(cabinet, 0.724), 1.096]
)

export default {
  homes: ['w868757915', 'w868757916', 'w868757917'],
  bounds: [-105, -3245, -35, -3160],
  walls,
  solids,
  trees: [
    [...south(-0.942, 7.196), 7.946, 5.23],
    [...south(7.43, 7.585), 6.866, 4.667],
    [...south(14.731, 7.873), 6.667, 3.463],
    [...middle(7.748, 8.368), 7.439, 4.814],
    [...north(0.992, 8.53), 7.184, 4.943],
    [...east(4.12, 4.175), 6.742, 4.842],
    [...east(11.91, 4.478), 5.637, 3.719],
  ],
} satisfies PlacePlan
