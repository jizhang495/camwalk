import type { Vec2 } from '../../../../geo'
import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// U follows the garden wall south. Positive offsets run out over the lawn.
// The two original blocks in w3997864 still provide the footprints, heights,
// shared passage approaches and roofs. The patio screens do not close a path.
export const garden = ruler([
  [-1279.9, 485.5],
  [-1287.7, 529.9],
])
const { at } = garden
export const screens = [0.44, 44.61]
export const middle = [at(22.14, 0.046), at(22.14, 3.286)]
export const table = at(20.69, 1.487)
export const depth = 2.683
export const privacyHeight = 2.427

// The photos for Nos. 4 and 8 look back at the same birch on the grassy
// verge and a smaller silver tree on the bank. Positions use both sight lines.
// Keep the existing mapped group at the south end.
const birch = at(2.254, 13.703)
const silver = at(11.132, 6.17)
// The neighbouring crown on the north side of the birch reaches 13 m
// in the first returns of 11 December 2019. Keep the path to its north open.
const verge = at(-2.563, 11.116)

// Cambridge City Council recorded 20 new apple and pear trees here in 2021.
// Only place the staked trees identifiable in the two garden photographs.
// https://democracy.cambridge.gov.uk/documents/s56548/Environmental%20Report%20-%20Feb%20to%20July%202021.pdf#page=13
export const young = [at(5.982, 11.575), at(8.172, 15.825), at(46.27, 5.965), at(46.573, -1.249)]
export default {
  bounds: [-1298, 484, -1279, 533],
  homes: ['w176193793', 'w192966813'],
  walls: [
    ...screens.map((u, i): [string, Vec2[], number, number] => [
      'screen-' + i,
      [at(u, 0.022), at(u, depth)],
      0.098,
      privacyHeight,
    ]),
    ['hedge', middle, 1.139, 1.728],
  ],
  solids: [
    ...solids.posts('young', young, 0.105, 1.49),
    ['patio', boxAt(table, garden.yaw(0), 0.764, 1.736), 0.805],
  ],
  trees: [
    [...birch, 15.37, 8.126, 'Betula'],
    [...verge, 12.825, 6.7],
    [...silver, 3.097, 2.877],
  ],
} satisfies PlacePlan
