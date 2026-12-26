import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The yard in front of Parker's Terrace. ../parkersYard.ts draws it.

/** Metres along the fronts from the left end of 1, then out from the mapped front line. */
export const yard = (u: number, out: number): Vec2 => [
  1374.5 + 0.5577 * u - 0.83 * out,
  -385.5 + 0.83 * u + 0.5577 * out,
]
export const fence: Vec2[] = [yard(24.3, 0.5), yard(24.1, 7.3), yard(22.3, 7.35)]
/** Middle of each wheeled bin and its colour, along the wall of the works. */
export const bins: [at: Vec2, tint: string][] = [
  [yard(8.2, 6.45), '#22262a'],
  [yard(8.95, 6.5), '#22262a'],
  [yard(9.7, 6.45), '#2c4a78'],
  [yard(10.45, 6.5), '#2c4a78'],
  [yard(11.2, 6.45), '#2c4a78'],
  [yard(12.1, 6.5), '#22262a'],
]
export default {
  bounds: [1369, -388, 1390, -360],
  walls: [['boards', fence, 0.1, 2]],
  solids: [['bins', [yard(7.85, 6.1), yard(7.85, 6.85), yard(12.45, 6.85), yard(12.45, 6.1)], 1.07]],
} satisfies PlacePlan
