import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { street } from './sloaneCourt'
import type { Range } from './ansteyFarm'

// Two successive ridges step forward towards Church Lane. The taller
// back of the office ends short of the glass return around the corner.
export const first: Range = [19.713, 30.512, -11.704, 2.887]
export const main: Range = [first[1], 47.221, -11.458, 3.658]
export const glass: Range = [main[1], 50.852, -5.267, main[3]]
const p = street.at

export const stoneCrossGround = new Map<string, OpenFloor>([
  [
    'w150907269',
    {
      solid: [first, main, glass].map(([a, b, c, d]) =>
        boxAt(p((a + b) / 2, (c + d) / 2), street.yaw, b - a, d - c)
      ),
      walks: [],
      ceilings: [],
    },
  ],
])

export const enclosure = [
  p(51.43, 4.303),
  p(53.724, 3.254),
  p(55.33, 1.193),
  p(57.26, -4.124),
  p(57.697, -6.926),
]
export const stem = p(53.872, 0.781)
export const column = p(51.746, 5.154)
export const sign = p(57.603, -4.206)
export const seat = p(56.733, -1.006)
export const bins = p(55.483, 1.928)
export const outward = street.yaw + 1.223
export const binYaw = street.yaw + 0.847

export default {
  bounds: [-348, 3197, -332, 3242],
  walls: [['flint', enclosure, 0.331, 1.791]],
  solids: [
    ['tree', boxAt(stem, outward, 0.453, 0.451), 3.825],
    ['lamp', boxAt(column, outward, 0.173, 0.172), 10.726],
    ['name', boxAt(sign, outward, 1.179, 0.061), 1.407],
    ['seat', boxAt(seat, outward, 2.246, 0.503), 0.902],
    ['bins', boxAt(bins, binYaw, 1.094, 0.661), 1.282],
  ],
} satisfies PlacePlan
