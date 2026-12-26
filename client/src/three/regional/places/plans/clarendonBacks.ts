import { backs, behindRow, steps } from '../../kiteBacks'
import { earl } from '../../parkerStreets'
import type { PlacePlan } from '../../places'
import { solids } from '../../laidStreet'
import { together, wallsOf, type Fence } from '../../terraceYards'

// Gardens behind 1 to 19 Clarendon Street, up to the grounds of the college, and behind 17 to 31
// Orchard Street, up to the wall that they share with Earl Street. See kiteBacks.ts.
const clarendon: [string, number] = ['w172298669', 4],
  east: [string, number] = ['w145162501', 4],
  west: [string, number] = ['w145162501', 5]
const wall = (high: number, ...line: Fence['line']): Fence => ({ line, kind: 'brick', high })
/** The wall behind Earl Street, which earlGardens.ts draws. */
const middle = -25.6
export const yards = together(
  backs(clarendon, [0.4, 9, 13.7, 18.4], 9.2, 22.4),
  backs(clarendon, [23.1, 27.8, 32, 40, 45.3, 50.6, 56, 61], 9.4, 25, 3),
  backs(clarendon, [66.6, 72.2, 77.8, 83.4, 89, 94.6], 7.6, 25, 1),
  // The homes of Orchard Street stand at an angle to Earl Street, so their gardens grow longer.
  backs(east, [18.4, 23.4], 7.4, 13.4, 1),
  backs(east, [28.2, 33, 37.8], 7.4, 15.3, 2),
  backs(west, steps(0.4, 27.2, 6), 7.4, 17.2, 4),
  {
    fences: [
      wall(2, behindRow(clarendon, 0.4, 22.4), behindRow(clarendon, 20.8, 22.4), behindRow(clarendon, 20.8, 25)),
      wall(2, behindRow(clarendon, 20.8, 25), behindRow(clarendon, 58, 25), behindRow(clarendon, 94.6, 25)),
      wall(1.8, earl.at(66, middle), earl.at(66, -39.6)),
    ],
    paved: [],
    shrubs: [],
    trees: [],
  }
)

export default {
  bounds: [673, -197, 766, -53],
  walls: wallsOf(yards.fences),
  trees: yards.trees,
  solids: yards.shrubs.flatMap(([x, z, size], i) =>
    size > 0.9 ? solids.posts('shrub-' + i, [[x, z]], size * 0.7, size) : []
  ),
} satisfies PlacePlan
