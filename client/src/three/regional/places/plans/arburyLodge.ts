import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, type Yard } from '../../yardPlan'

// The pedestrian gate faces the porch. Leave the wider forecourt open
// to the timber doors, which close the private drive into the garden.
export const front: Vec2[] = [
  [940, -2171.9],
  [951.1, -2158.6],
]
export const at = (u: number, d: number) => offset(front, u, -d)
export const yaw = Math.atan2(-13.3, 11.1)
export const edge = (u: number) => at(u, -3.615 - u * 0.057)
export const gate = [edge(3.547), at(3.551, -2.593)]
export const walls = [
  [-0.872, 3.522],
  [4.78, 7.632],
  [12.635, 17.683],
]
export const yard = {
  paving: [
    {
      ring: [
        at(-0.738, 0.4),
        at(-0.643, -3.651),
        at(3.226, -3.921),
        at(3.326, -4.709),
        at(12.862, -5.18),
        at(12.863, -4.272),
        at(17.471, -4.609),
        at(17.463, 0.405),
        at(14.693, 0.409),
        at(14.669, 1.514),
        at(0.044, 1.512),
        at(0.042, 0.399),
      ],
      finish: 'herringbone:#a58570',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at(-1.115, -3.046), at(-1.037, 0.201)],
      height: 2.102,
      depth: 1.344,
      tint: '#3e6033',
    },
  ],
} satisfies Yard
const boundary = guards(yard)
type Wall = NonNullable<PlacePlan['walls']>[number]

export default {
  bounds: [935, -2175, 952, -2155],
  walls: [
    ...boundary.walls,
    ['pedestrian-gate', gate, 0.052, 1.321],
    ...walls.map(([l, r], i): Wall => ['wall-' + i, [edge(l), edge(r)], 0.299, 1.202]),
  ],
  solids: [['pot', plot(at(8.451, -0.059), yaw, 0.348, 0.348), 1.122]],
} satisfies PlacePlan
