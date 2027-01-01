import type { Vec2 } from '../../../../geo'
import { boundarySpan } from '../../boundarySpan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D08 B216. The river end of w1087774881. The informal spur w1349541317
// reaches a private gate n9490987932 at the corner of the garden. Leave
// the towpath through to Fen Ditton clear of posts and bench ends.
export const west: Vec2[] = [
  [2718.4, -1845.57],
  [2728.16, -1830.29],
]
export const frontage: Vec2[] = [
  [2729.76, -1829.65],
  [2733.95, -1830.77],
  [2743.31, -1832.25],
  [2755.13, -1834.12],
]
export const gate = boundarySpan(west[1], frontage[0], 0.09)
export const bench: Vec2 = [2735.76, -1829.03]
export const yaw = Math.atan2(4.47, 23.73)
const seat = frameAt(bench, yaw)
export const notice: Vec2 = [2730.94, -1824.12]
export const stake: Vec2 = [2737.7, -1824.21]
export const bush: Vec2 = [2699.2, -1818.54]

function post(name: string, [x, z]: Vec2, height: number): NonNullable<PlacePlan['walls']>[number] {
  return [
    name,
    [
      [x - 0.05, z],
      [x + 0.05, z],
    ],
    0.1,
    height,
  ]
}

export default {
  bounds: [2691, -1847, 2757, -1815],
  walls: [
    ['side', west, 0.46, 1.18],
    ['front', frontage, 0.65, 1.16],
    ['private', [west[1], frontage[0]], 0.09, 1.08],
    ['n9044405559', [seat(-0.97, 0), seat(0.97, 0)], 0.57, 0.9],
    [
      'shrub',
      [
        [2698.45, -1818.76],
        [2699.87, -1819.03],
      ],
      0.74,
      1.23,
    ],
    post('notice', notice, 3.12),
    post('stake', stake, 0.52),
  ],
} satisfies PlacePlan
