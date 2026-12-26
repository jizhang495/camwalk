import type { PlacePlan } from '../../places'
import { piers, plates, shut, yard } from '../../newSquareWalls'
import { guards, plot } from '../../yardPlan'

// Garden walls of 35 to 49 New Square with their trees. The photographs are
// named in newSquareWalls.ts. The trees stand where the 2022 survey has them.
const closed = guards(yard)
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
    ['plate', plot(plates.square.at, plates.square.yaw, 1.3, 0.08), 0.9],
  ],
} satisfies PlacePlan
