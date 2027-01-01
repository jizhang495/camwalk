import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'
import { axis, type Range } from './ansteyFarm'

// The clinic faces the entrance drive, away from Maris Lane. The
// mapped rectangle crosses an open court beneath the tiled gable.
// The west eaves meet w179268426. Keep the arch and both lanes open.
export const clinic = axis([-439.4, 3456.6], -0.522)
export const gable: Range = [9.771, 16.157, -15.224, -7.154]
export const wings: Range[] = [
  [-0.416, 4.815, -15.224, -2.061],
  [4.815, gable[0], -15.224, -4.168],
  [gable[1], 22.191, -15.224, -4.243],
]
export const pots = [11.521, 13.971]
export const postZ = -6.217
const p = clinic.at
const floor: OpenFloor = {
  solid: [gable, ...wings].map(([l, r, b, f]) => plot(p((l + r) / 2, (f + b) / 2), clinic.yaw, r - l, f - b)),
  // A transparent door closes the room behind the folded outer leaf.
  walks: [],
  ceilings: [plot(p(12.964, -6.697), clinic.yaw, 5.29, 1.112)],
}
export const cosmexClinicGround = new Map([['w150901467', floor]])

export default {
  bounds: [-437, 3455, -418, 3467],
  solids: pots.map((x, i): NonNullable<PlacePlan['solids']>[number] => [
    'pot-' + i,
    plot(p(x, postZ), clinic.yaw, 0.468, 0.448),
    2.497,
  ]),
} satisfies PlacePlan
