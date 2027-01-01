import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { axis, type Range } from './ansteyFarm'

// The taller east range and the low west return enclose two sides of the yard.
export const mews = axis([-355, 3269.4], 3.135)
export const office: Range = [0.024, 12.558, -6.208, 0.004]
export const link: Range = [office[1], 20.744, -6.229, office[3]]
export const annex: Range = [13.671, link[1], link[3], 4.289]
const p = mews.at

export const trumpingtonMewsGround = new Map<string, OpenFloor>([
  [
    'w150898912',
    {
      solid: [office, link, annex].map(([a, b, c, d]) =>
        boxAt(p((a + b) / 2, (c + d) / 2), mews.yaw, b - a, d - c)
      ),
      walks: [],
      ceilings: [],
    },
  ],
])

export default {
  bounds: [-377, 3258, -342, 3271],
  homes: ['w150898912'],
} satisfies PlacePlan
