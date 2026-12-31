import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, type Yard } from '../../yardPlan'

// Along the west wall of w95211356 from the library side, then inwards
// towards the sanctuary. The drives w128216350, w128216352 and w128216369
// retain their mapped lines and the two one-way approaches stay open.
const west: Vec2[] = [
  [802.7, -1571.9],
  [813.2, -1580.2],
]
export const at = (s: number, d: number) => offset(west, s, -d)
export const angle = Math.atan2(8.3, 10.5)
export const posts = [15.6, 17.52].map((x) => [at(x, 13.45), at(x, 15.45)])
export const garden = {
  edges: [
    { kind: 'hedge', line: [at(13.87, 1.51), at(13.87, 13.03)], height: 1.1, depth: 0.76, tint: '#858849' },
    { kind: 'board', line: [at(-2.37, -6.65), at(-2.37, 2.12)], height: 1.84, tint: '#796049' },
  ],
  shrubs: [
    [...at(13.92, 1.59), 1.44, '#a3b94c'],
    [...at(13.84, 3.29), 1.46, '#7b9549'],
    [...at(13.89, 5.09), 1.32, '#8e984b'],
    [...at(13.84, 8.58), 1.51, '#a6aa3d'],
    [...at(13.93, 12.49), 1.48, '#c3b35a'],
    [...at(-1.82, -3.09), 2.31, '#668136'],
    [...at(-1.54, -7.04), 1.49, '#446025'],
  ],
} satisfies Yard

export default {
  bounds: [772, -1610, 828, -1559],
  // EA 1 m first returns peak at 4.9 m at the front and 20.85 m behind
  // the church. Centre the larger crown on the cells above 18 m. Both
  // can be seen in the Cambridge 2000 photograph of 11 June 2025.
  trees: [
    [...at(-0.72, -8.02), 4.9, 4.38],
    [773.07, -1608.61, 20.8, 16.91],
  ],
  walls: [
    ...guards(garden).walls,
    ...posts.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['shelter-' + i, line, 0.14, 2.57]),
  ],
  // Only the brick porch beyond the closed nave needs a new solid.
  solids: [['porch', plot(at(6.69, -1.695), angle, 3.96, 3.39), 4.58]],
} satisfies PlacePlan
