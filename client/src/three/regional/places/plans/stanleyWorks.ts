import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

export const cone: Vec2 = [2074.35, -961.8]
export const bin: Vec2 = [2089.62, -977.01]
export const leanTo: Vec2 = [2065.96, -971.18]

// The gate closes the side yard. Leave the drive w1131691844 and both
// pavements of Stanley Road w3875398 open past the trade directory.
export default {
  bounds: [2062, -994, 2111, -950],
  homes: ['w137339607', 'w137340961'],
  walls: [
    [
      'yard',
      [
        [2064.1, -969.6],
        [2067.95, -969.6],
        [2067.95, -972.8],
      ],
      0.1,
      1.86,
    ],
    [
      'directory',
      [
        [2068.51, -964.9],
        [2071.51, -964.9],
      ],
      0.59,
      3.12,
    ],
  ],
  solids: [
    ['cone', plot(cone, 0, 0.56, 0.56), 1.15],
    ['bin', plot(bin, 0.85, 1.3, 0.98), 1.24],
    ['stores', plot(leanTo, 0, 3.86, 3), 2.55],
  ],
} satisfies PlacePlan
