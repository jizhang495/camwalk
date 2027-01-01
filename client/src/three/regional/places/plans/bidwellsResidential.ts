import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { axis } from './ansteyFarm'

// At No. 54 the curtain wall changes bearing at the central column.
// The mapped chord projects several metres too far into the forecourt.
export const sales = axis([-348.36, 3396.654], 1.5444)
export const corner = 7.983,
  end = 16.714,
  back = -12.32,
  wing = 19.286,
  turn = -4.312
export const front = (x: number) =>
  x <= corner ? (2.214 * x) / corner : 2.214 + (0.776 * (x - corner)) / (end - corner)
const p = sales.at
export const bidwellsResidentialGround = new Map<string, OpenFloor>([
  [
    'w779731104',
    {
      solid: [
        [p(0, back), p(0, 0), p(corner, front(corner)), p(end, front(end)), p(end, back)],
        [p(end, turn), p(wing, turn), p(wing, back), p(end, back)],
      ],
      walks: [],
      ceilings: [],
    },
  ],
])
export const board = p(15.498, 3.367)
export const screen = [p(-6.424, -7.599), p(-0.072, -7.599)]

export default {
  bounds: [-364, 3374, -338, 3405],
  solids: [['sign', boxAt(board, sales.yaw, 1.924, 0.184), 1.171]],
  walls: [['screen', screen, 0.104, 1.866]],
} satisfies PlacePlan
