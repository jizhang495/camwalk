import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

/** Front of Westfield House: metres along it from its left end, then out towards Huntingdon Road. */
export const front = (u: number, v: number): Vec2 => [
  -592.5 + 0.7665 * u - 0.6422 * v,
  -1246 + 0.6422 * u + 0.7665 * v,
]
/** The boundary follows the footway whose centre is 11–11.4 m out. */
export const edge = 9.45
export const gate: Vec2 = [5.3, 9.1]
export const fence: Vec2[][] = [
  [front(0.3, edge), front(gate[0], edge)],
  [front(gate[1], edge), front(30.75, edge)],
]
export const side = [front(0.3, edge), front(0.3, 0.6)]
export const directoryCentre = front(18.73, 8.72)
const board = [front(17.33, 8.72), front(20.13, 8.72)]
export const bed = [front(19.9, 8.11), front(23.65, 8.11)]
export const maple = front(22.41, 8.24)
export const stands = [front(10.84, 7.9), front(11.94, 7.9), front(13.04, 7.9)]

// At the far end of the same grounds, in front of the church on Westfield
// Lane. Use the corner at each end of the three arched lights and the
// doorway return. Both the plan and the model follow the mapped angles.
export const chapel = frameAt([-547, -1256.4], Math.atan2(3.5, -4.3))
export const lowWall = [chapel(-6.63, -0.1), chapel(-0.15, -0.1)]
export const porchYaw = Math.atan2(2.5, -3.6)
export const porch = frameAt([-554.7, -1259.7], porchYaw)
export const slope = [
  [-1.6, 1.42],
  [0, 0.16],
  [0, 0.98],
  [-1.6, 2.24],
] as const

// Forecourt of Westfield House and the chapel entrance.
export default {
  bounds: [-600, -1269, -532, -1218],
  walls: [
    ['fence-left', fence[0], 0.12, 1.34],
    ['fence-right', fence[1], 0.12, 1.34],
    ['left-leaf', [front(gate[0] - 0.06, edge - 1.75), front(gate[0], edge)], 0.08, 1.3],
    ['right-leaf', [front(gate[1] + 0.06, edge - 1.75), front(gate[1], edge)], 0.08, 1.3],
    ['board', board, 0.12, 2.6],
    ['bed', bed, 1.2, 2.05],
    ['side', side, 0.6, 1.3],
    ['cycles', [front(10.55, 7.9), front(13.33, 7.9)], 1.65, 0.95],
    ['low-wall', lowWall, 0.21, 0.47],
    ['shrubbery', [chapel(-5.25, -0.89), chapel(-1.2, -0.89)], 1.18, 3.2],
  ],
  solids: [
    ['steps', [porch(0, 0.12), porch(1.95, 0.12), porch(1.95, 1.95), porch(0, 1.95)], 0.52],
    ['ramp', [porch(...slope[0]), porch(...slope[1]), porch(...slope[2]), porch(...slope[3])], 0.52],
    ['planter', [porch(1.95, 0.26), porch(4, 0.26), porch(4, 1.94), porch(1.95, 1.94)], 1.2],
  ],
  trees: [
    [...front(4.25, 8.05), 9, 5],
    [...maple, 13, 10, 'Acer'],
    [...front(26.4, 1.2), 21, 16, 'Cedrus'],
  ],
} satisfies PlacePlan
