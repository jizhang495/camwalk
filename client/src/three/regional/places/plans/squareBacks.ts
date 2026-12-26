import { backs, behindRow, steps } from '../../kiteBacks'
import type { PlacePlan } from '../../places'
import { solids } from '../../laidStreet'
import { together, wallsOf, type Fence } from '../../terraceYards'

// Gardens behind both terraces of New Square, Jesus Terrace and 1 to 8 Elm Street. See kiteBacks.ts.
const south: [string, number] = ['w171465018', 43],
  east: [string, number] = ['w171465015', 14],
  jesus: [string, number] = ['w171465020', 10],
  elm: [string, number] = ['w171465029', 7]
const wall = (high: number, ...line: Fence['line']): Fence => ({ line, kind: 'brick', high })
// The last two gardens of Elm Street end before the front doors of Portland Place.
const short = backs(elm, [15.6, 19.4, 23.2], 10.8, 14.2, 3, false)
export const yards = together(
  backs(south, steps(0.3, 90, 16), 9, 21.6),
  backs(east, [0.4, 5.7, 11.4], 8.2, 16.8, 2, false),
  backs(east, [17.1, 22.9, 28.6, 34.3, 40, 45.7, 51.4, 57.1, 62.8, 68.2], 8.4, 25.6, 1),
  backs(jesus, [9.7, 14.6, 19.4, 24.3], 11.2, 25, 2),
  backs(jesus, [29.1, 34, 38.8, 43.4], 11.4, 16, 1, false),
  backs(elm, steps(0.4, 15.6, 4), 10.8, 18, 3, false),
  { ...short, fences: short.fences.slice(1) },
  {
    fences: [
      wall(1.9, behindRow(south, 0.3, 21.6), behindRow(south, 45, 21.6), behindRow(south, 90, 21.6)),
      wall(1.8, behindRow(east, 0.4, 16.8), behindRow(east, 14.2, 16.8), behindRow(east, 14.2, 25.6)),
      wall(1.8, behindRow(east, 14.2, 25.6), behindRow(east, 42, 25.6), behindRow(east, 68.2, 25.6)),
      wall(1.9, behindRow(jesus, 9.7, 25), behindRow(jesus, 24.3, 25), behindRow(jesus, 24.3, 16)),
      wall(1.8, behindRow(jesus, 24.3, 16), behindRow(jesus, 43.4, 16)),
      wall(1.8, behindRow(elm, 0.4, 18), behindRow(elm, 15.6, 18), behindRow(elm, 15.6, 14.2)),
      wall(1.8, behindRow(elm, 15.6, 14.2), behindRow(elm, 23.2, 14.2)),
    ],
    paved: [],
    shrubs: [],
    trees: [],
  }
)

export default {
  bounds: [682, -282, 829, -169],
  walls: wallsOf(yards.fences),
  trees: yards.trees,
  solids: yards.shrubs.flatMap(([x, z, size], i) =>
    size > 0.9 ? solids.posts('shrub-' + i, [[x, z]], size * 0.7, size) : []
  ),
} satisfies PlacePlan
