import type { PlacePlan } from '../../places'
import { villaPorch } from '../../kiteOpenings'
import { leaves, piers, plates, shut, yard } from '../../newSquareWalls'
import { doorOf, house, terraceAt } from '../../newSquarePlan'
import { guards, plot } from '../../yardPlan'

// Garden walls of 35 to 49 New Square with their trees. The photographs are
// named in newSquareWalls.ts. The trees stand where the 2022 survey has them.
const closed = guards(yard)
const step = 5 * house + (doorOf(5) ?? 0),
  stair = [terraceAt(step - 0.58, 0), terraceAt(step + 0.58, 0), terraceAt(step + 0.58, 1.1), terraceAt(step - 0.58, 1.1)] as ReturnType<typeof plot>
export default {
  bounds: [670, -357, 808, -300],
  trees: [
    [676.6, -346.4, 11, 6.5, 'aesculus'],
    [698.6, -336.4, 7.5, 5],
    [752.5, -339.5, 7, 4.5],
    [764.4, -351.2, 12.5, 7],
  ],
  walls: [...closed.walls, ...shut],
  solids: [
    ...closed.solids,
    ...piers.map(({ at, yaw, w, high }, i): [string, ReturnType<typeof plot>, number] => [
      'pier-' + i,
      plot(at, yaw, w, w),
      high,
    ]),
    // Open iron gates, the steps up to the middle doors, a large shrub and the porch of No 49.
    ...leaves
      .filter(({ kind }) => kind === 'iron')
      .map(({ at, yaw, w, high }, i): [string, ReturnType<typeof plot>, number] => ['leaf-' + i, plot(at, yaw, w, 0.05), high]),
    ['steps', stair, 0.9],
    ['shrub', plot(terraceAt(0.9, 1.1), 0, 0.8, 0.8), 1.3],
    ...villaPorch,
    ['plate', plot(plates.square.at, plates.square.yaw, 1.3, 0.08), 0.9],
  ],
} satisfies PlacePlan
