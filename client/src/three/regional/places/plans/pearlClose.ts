import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// The apron runs from w885704672 to the through drive w885704671,
// then w135700037 in the rear court. Keep their surveyed centrelines
// and the two cross paths w135700034 and w135700040 open.
export const yaw = Math.atan2(14.7, -18.2)
export const court = frameAt([1216.4, -1573], yaw)
export const low = 2.389
export const columns: Vec2[] = [
  [0.282, -0.256],
  [3.884, -0.256],
  [5.918, -0.256],
  [8.243, -0.256],
  [0.282, -4.167],
  [0.282, -8.081],
  [3.884, -8.081],
]
// Only the eastern part of the footprint spans the drive. A second
// recessed area behind two further columns ends at the entrance.
export const ground: Vec2[] = [
  [4.046, -1.944],
  [9.181, -1.944],
  [9.181, 0],
  [23.395, 0],
  [23.434, -8.387],
  [4.046, -8.338],
]
export const pearlPassage = {
  corners: 4,
  ring: ground.flatMap(([x, z]) => court(x, z)),
  columns: [0.226, ...columns.flatMap(([x, z]) => court(x, z))],
  above: [[low, 9.85]] as [number, number][],
}

export const posts: Vec2[] = [
  [-0.514, 1.917],
  [-4.969, 1.917],
  [8.114, 4.758],
  [8.114, 0.472],
]
export const apron: Yard = {
  edges: [
    {
      kind: 'rails',
      line: [court(-0.286, 1.01), court(-0.286, 2.219), court(-3.209, 2.219)],
      height: 0.845,
      tint: '#3c4043',
    },
    {
      kind: 'leaves',
      line: [court(4.421, 1.216), court(6.68, 1.216)],
      height: 1.057,
      depth: 0.681,
      tint: '#698449',
    },
    {
      kind: 'leaves',
      line: [court(8.414, 2.618), court(8.414, 4.862)],
      height: 0.972,
      depth: 0.731,
      tint: '#607943',
    },
  ],
  cars: [{ at: court(6.158, 7.279), yaw: yaw + Math.PI / 2, paint: 1, scale: 0.862 }],
}
const { walls, solids } = guards(apron)
export default {
  bounds: [1199, -1591, 1223, -1565],
  homes: ['w135700039'],
  walls,
  solids: [
    ...solids,
    ...posts.map(([x, z], i): NonNullable<PlacePlan['solids']>[number] => [
      'post-' + i,
      post(court(x, z), 0.119),
      2.423,
    ]),
  ],
} satisfies PlacePlan
