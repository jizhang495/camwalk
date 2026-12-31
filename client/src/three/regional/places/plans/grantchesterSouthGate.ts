import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'
import { cattleGrid } from './grantchesterMeadows'

// OSM n11669056175, n11669056172 and n11669050362 (December 2026).
// The first two are separate crossings on w4159699 and w1255249141.
// Estimate the width and angle of the farm gate from Geograph 5394741.
export const grid = cattleGrid([-1392.2, 2492.2], 0, 0.95, 'open')
const { at } = grid
export const field = [at(5.6, 1.6), at(9.6, 2.6)]
export const wire = [grid.pen[4], at(3.92, 0.32), field[0]]
export const hedge = [
  at(-2.62, -1.05),
  at(-2.56, 2),
  at(-2.9, 6.3),
  at(-4.37, 13),
  at(-6.82, 25),
  at(-11.32, 45),
]
export const scrub = [field[1], at(13, 0.4), at(21, -1.9), at(37, -4.8)]
// East edge of w201115601. The mapped backless bench n9174489934
// stands between this fence and the path. Estimate its size and yaw.
export const fence: Vec2[] = [
  [-1406.4, 2543],
  [-1425, 2620.4],
  [-1426.4, 2626.9],
]
export const bench: Vec2 = [-1412.7, 2585]
export const yaw = 1.367

export default {
  bounds: [-1431, 2483, -1352, 2629],
  ways: ['w1255249141'],
  walls: [
    ...grid.walls,
    ['wire', wire, 0.1, 1.09],
    ['field', field, 0.1, 1.18],
    ['hedge', hedge, 1.58, 2.7],
    ['scrub', scrub, 2.2, 3.1],
    ['fence', fence, 0.1, 1.09],
  ],
  solids: [['bench', plot(bench, yaw, 1.82, 0.44), 0.46]],
} satisfies PlacePlan
