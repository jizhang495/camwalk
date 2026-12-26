import type { PlacePlan } from '../../places'
import { villaPorch } from '../../kiteOpenings'
import { leaves, piers, plates, shut, yard } from '../../newSquareWalls'
import { doorOf, house, terraceAt } from '../../newSquarePlan'
import { guards, plot } from '../../yardPlan'

// Garden walls of 35 to 49 New Square with their trees. The photographs are
// named in newSquareWalls.ts. The trees stand where the 2022 survey has them.
const closed = guards(yard)
/** How far the steps of each house reach into its garden. ../../newSquareNorth.ts lays them by the ground. */
export const steps: [house: number, out: number][] = [
  ...[1, 2, 3, 4, 7, 8].map((i): [number, number] => [i, 0.9]),
  [5, 1],
  [6, 1],
  [9, 0.63],
  [10, 0.48],
]
const stair = ([i, out]: [number, number]): [string, ReturnType<typeof plot>, number] => {
  const u = i * house + doorOf(i)!
  return [
    'steps-' + i,
    [
      terraceAt(u - 0.58, 0),
      terraceAt(u + 0.58, 0),
      terraceAt(u + 0.58, out),
      terraceAt(u - 0.58, out),
    ] as ReturnType<typeof plot>,
    0.65,
  ]
}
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
    // Open iron gates, the steps up to the doors, a large shrub and the porch of No 49.
    ...leaves
      .filter(({ kind }) => kind === 'iron')
      .map(({ at, yaw, w, high }, i): [string, ReturnType<typeof plot>, number] => [
        'leaf-' + i,
        plot(at, yaw, w, 0.05),
        high,
      ]),
    ...steps.map(stair),
    ['shrub', plot(terraceAt(0.9, 1.1), 0, 0.8, 0.8), 1.3],
    ...villaPorch,
    ['plate', plot(plates.square.at, plates.square.yaw, 1.3, 0.08), 0.9],
  ],
} satisfies PlacePlan
