import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { axis, type Range } from './ansteyFarm'

// X runs north along High Street. Keep the two fronts either side of
// the mapped mews, which lies about five metres north of the EA ridge fit.
export const street = axis([-340.2, 3260.6], 1.57623)
export const court: Range = [1.467, 19.562, -7.447, 0.171]
export const stock: Range = [-33.741, -17.924, -3.329, 0.653]
export const returns: Range = [stock[0], stock[1], -6.57, stock[2]]
export const shop: Range = [-14.412, -8.937, -2.418, 4.769]
export const office: Range = [shop[0], -9.488, -6.62, shop[2]]
export const house: Range = [shop[1], -5.546, shop[2], shop[3]]

// Recess the centre door and the next property's arch independently.
// Neither recess leads into an accessible room or through to the mews.
export const display: Range[] = [
  [shop[0], -11.67, 4.171, shop[3]],
  [-10.51, shop[1], 4.171, shop[3]],
]
export const arch: Range = [-8.768, -7.464, 3.865, house[3]]
const p = street.at
function closed(...ranges: Range[]): OpenFloor {
  const solid = ranges.map(([a, b, c, d]) => boxAt(p((a + b) / 2, (c + d) / 2), street.yaw, b - a, d - c))
  return { solid, walks: [], ceilings: [] }
}

export const sloaneCourtGround = new Map<string, OpenFloor>([
  ['w150898911', closed(court)],
  ['w150898909', closed(office, [shop[0], shop[1], shop[2], display[0][2]], ...display)],
  [
    'w150898910',
    closed(
      [house[0], house[1], house[2], arch[2]],
      [house[0], arch[0], arch[2], house[3]],
      [arch[1], house[1], arch[2], house[3]]
    ),
  ],
  ['w150899278', closed(stock, returns)],
])

export const rails = [9.514, 11.749].map((x) => [p(x, 0.311), p(x, 4.986)])
export const palings = [p(stock[0], stock[3]), p(stock[0], 4.477), p(stock[1], 4.477), p(stock[1], stock[3])]
export const bins = [p(-6.084, -2.94), p(-6.186, -3.711)]
const ways = ['w4079992']
export default {
  bounds: [-346, 3240, -332, 3295],
  homes: ['w150898911', 'w150898910', 'w150899278'],
  ways,
  unraised: ways,
  walls: [
    ['south', rails[0], 0.069, 0.598],
    ['north', rails[1], 0.069, 0.598],
    ['garden', palings, 0.093, 0.986],
  ],
  solids: [
    ['blue', boxAt(bins[0], street.yaw + Math.PI / 2, 0.573, 0.698), 1.031],
    ['black', boxAt(bins[1], street.yaw + Math.PI / 2, 0.573, 0.698), 1.031],
  ],
} satisfies PlacePlan
