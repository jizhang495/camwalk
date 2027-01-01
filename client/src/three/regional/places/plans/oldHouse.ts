import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { axis, type Range } from './ansteyFarm'

// X runs north-east along Church Lane. Both ranges face -Z.
// Keep the footway clear where the old rectangle ran into the kerb.
export const old = axis([-490.9, 3337.8], 0.765401)
export const house: Range = [11.743, 25.216, 1.185, 6.411]
export const wing: Range = [-0.377, house[0], 1.212, 6.578]
export const returns: Range[] = [
  [18.911, 21.952, house[3], 9.204],
  [21.952, 24.993, house[3], 9.277],
]

export const oldHouseGround = new Map<string, OpenFloor>([
  [
    'w150907272',
    {
      solid: [house, wing, ...returns].map(([l, r, b, f]) =>
        boxAt(old.at((l + r) / 2, (b + f) / 2), old.yaw, r - l, f - b)
      ),
      walks: [],
      ceilings: [],
    },
  ],
])

const p = old.at
export const gate = [p(house[1], 1.33), p(27.757, 1.27)]
export const wall = [gate[1], p(33.475, 0.673), p(37.261, 0.182)]
export const lamp = p(30.894, 0.409)
export const ivy = [p(31.465, 1.452), p(35.259, 0.997), p(37.051, 0.72)]

export default {
  bounds: [-501, 3306, -462, 3344],
  homes: [...oldHouseGround.keys()],
  solids: [['lamp', boxAt(lamp, old.yaw, 0.179, 0.179), 6.72]],
  walls: [
    ['gate', gate, 0.145, 1.947],
    ['garden', wall, 0.327, 2.03],
    ['ivy', ivy, 0.832, 2.272],
  ],
} satisfies PlacePlan
