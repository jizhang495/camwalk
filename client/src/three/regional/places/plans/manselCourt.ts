import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, parked, type Yard } from '../../yardPlan'

// Frontage of w160135094. Preserve the opening opposite the foyer,
// the public pavement w723918744 and both service drives to the west.
const front: Vec2[] = [
  [659.1, -2451.7],
  [633.6, -2426.1],
]
export const at = (x: number, d: number) => offset(front, x, -d)
const boundary = (line: Vec2[]) => ({
  kind: 'wall' as const,
  line,
  height: 0.649,
  depth: 0.28,
  tint: 'stock:#e6c99c:#bda786:0.83',
  coping: 'stock:#a3815b:#d6c596:0.84',
})

export const garden = {
  edges: [
    boundary([at(0.136, 1.84), at(0.136, -0.252), at(21.697, -0.252), at(21.697, 1.838)]),
    boundary([at(26.028, 0.912), at(26.028, -0.252), at(35.769, -0.252), at(35.769, 1.826)]),
    {
      kind: 'hedge',
      line: [at(27.192, 21.274), at(27.22, 29.708)],
      height: 1.404,
      depth: 0.627,
      tint: '#617236',
    },
  ],
  // Low planting and parked-car returns along the inner court edge
  // in EA TL4560. Occupancy and planting species are illustrative.
  shrubs: [
    [...at(25.931, 23.514), 0.973, '#776b3f'],
    [...at(26.157, 24.789), 1.237, '#7a8849'],
    [...at(26.069, 26.208), 1.142, '#69733c'],
    [...at(26.033, 27.421), 0.842, '#a29762'],
    [...at(18.019, 18.845), 0.697, '#7b8138'],
    [...at(18.908, 18.582), 0.844, '#647248'],
    [...at(20.088, 18.597), 0.659, '#988544'],
  ],
  cars: [parked(at(31.707, 18.241), at(28.911, 18.287), 1, 0.943)],
} satisfies Yard

const obstacles = guards(garden)
export default {
  bounds: [630, -2454, 662, -2405],
  walls: obstacles.walls,
  solids: [...obstacles.solids, ...bushes(garden)],
} satisfies PlacePlan
