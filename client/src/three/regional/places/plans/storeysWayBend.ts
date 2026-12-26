import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Distance along the house from its left corner, then out towards the road.
export const oldGarden = (u: number, v: number): Vec2 => [
  -1174.3 - 0.9 * u + 0.436 * v,
  -1249 - 0.436 * u - 0.9 * v,
]
export const eastGarden = (u: number, v: number): Vec2 => [
  -1108.4 - 0.9 * u + 0.436 * v,
  -1222.2 - 0.436 * u - 0.9 * v,
]
// Three passages through the paling correspond to the three front doors.
export default {
  bounds: [-1193, -1304, -1104, -1226],
  homes: ['w148247836', 'w148247852', 'w161923915'],
  walls: [
    ['pale-1', [oldGarden(0, 14.66), oldGarden(0.68, 14.66)], 0.09, 1.08],
    ['pale-2', [oldGarden(2.12, 14.66), oldGarden(9.02, 14.66)], 0.09, 1.08],
    ['pale-3', [oldGarden(10.48, 14.66), oldGarden(18.52, 14.66)], 0.09, 1.08],
    ['pale-4', [oldGarden(19.96, 14.66), oldGarden(20.62, 14.66)], 0.09, 1.08],
    ['hedge-1', [eastGarden(1.4, 9.3), eastGarden(10.86, 9.38)], 0.78, 1.6],
    ['hedge-2', [eastGarden(12.7, 9.4), eastGarden(16.42, 9.45)], 0.78, 1.6],
  ],
} satisfies PlacePlan
