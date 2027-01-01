import type { PlacePlan } from '../../places'
import { centre, pews, rect, rails, sideChairs } from '../../olemPlan'
import { churchWalls } from './englishMartyrs'

type Guard = NonNullable<PlacePlan['solids']>[number]

// Fixed timber pews, light chairs beside them and seats in the ante-chapel.
// Neither the narrow spaces between the rows nor the altar are through routes.

export const westGate = [churchWalls[0].at(-1)!, churchWalls[1][0]]
export default {
  bounds: [660, 552, 665, 558],
  walls: [['lensfield', westGate, 0.078, 1.88]],
  solids: [
    ...[-1, 1].flatMap((s): Guard[] => [
      ['pews-' + s, rect(pews[0] - 0.1, pews.at(-1)! + 0.49, centre + s * 0.998, centre + s * 3.83), 1.136],
      [
        'aisle-' + s,
        rect(sideChairs[0] - 0.164, sideChairs.at(-1)! + 0.382, centre + s * 5.173, centre + s * 5.733),
        0.98,
      ],
      ['narthex-' + s, rect(5.95, 7.54, centre + s * 1.49, centre + s * 2.75), 0.98],
    ]),
    ...rails.map((x, i): Guard => ['rail-' + i, rect(x - 0.038, x + 0.038, 27.41, 29.57), 1.038]),
  ],
} satisfies PlacePlan
