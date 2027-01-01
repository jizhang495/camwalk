import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Yard } from '../../yardPlan'

// The ridge is 2.47 m behind the south face. The older footprint began
// 2.93 m farther west and 1.43 m back from this corner. Move the visual
// wall and the collision together.
export const origin: Vec2 = [-1815.906, 2519.615]
export const yaw = -0.322281,
  base = 11.854
export const at = frameAt(origin, yaw)
export const wide = 23.439,
  depth = 6.175
export const scalesWalls = {
  w179316434: { corners: 4, ring: [at(0, 0), at(wide, 0), at(wide, -depth), at(0, -depth)].flat() },
}

// The back of the narrow plate against the south wall is visible on
// both dates. Pearces Yard has its own nameboard beside the turning.
export const plate = at(7.561, 0.248)
export const nameboard = at(26.394, 7.022),
  boardYaw = 0.723
export const yard: Yard = {
  edges: [
    {
      kind: 'hedge',
      line: [at(-0.224, -2.837), at(-1.61, -2.269), at(-5.169, -2.518), at(-9.817, -2.084)],
      depth: 1.243,
      height: 2.973,
      tint: '#75683c',
    },
    {
      kind: 'hedge',
      line: [at(-1.483, -2.276), at(-1.198, -9.367), at(-1.348, -15.038)],
      depth: 1.093,
      height: 2.793,
      tint: '#57682b',
    },
    {
      kind: 'wall',
      line: [at(wide - 0.027, -0.119), at(25.481, -0.138), at(25.483, -0.409)],
      height: 2.043,
      depth: 0.246,
      tint: 'brick:#a87554',
      coping: 'brick:#896444',
    },
    {
      kind: 'privet',
      line: [at(25.297, -0.408), at(24.698, -2.006), at(24.071, -3.385)],
      height: 2.931,
      depth: 0.762,
      tint: '#435325',
    },
  ],
}
export default {
  homes: ['w179316434'],
  bounds: [-1828, 2503, -1790, 2537],
  walls: guards(yard).walls,
  solids: [
    ['plate', plot(plate, yaw, 0.515, 0.092), 1.236],
    ['board', plot(nameboard, boardYaw, 1.32, 0.091), 0.864],
  ],
} satisfies PlacePlan
