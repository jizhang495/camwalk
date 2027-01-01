import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Yard } from '../../yardPlan'

// E and F face away from one another across the central court. Reuse
// the origins and outer wall bearings of the two building plans. Both
// entrance paths start about 1.3 m short of the recessed doors.
export const northYaw = Math.PI - 0.226018,
  southYaw = -0.37753,
  north = frameAt([-1019.81757, -701.99261], northYaw),
  south = frameAt([-1038.33275, -644.09801], southYaw)
export const lampWalls = [
  [north(-1.29, 11.02), north(-1.29, 13.48)],
  [north(1.695, 11.02), north(1.695, 13.48)],
  [south(-1.62, 11.12), south(-1.62, 13.52)],
  [south(1.29, 11.12), south(1.29, 13.52)],
]
export const nameBoard = north(-2.689, 13.996),
  boardYaw = northYaw + 0.159

export const entries: Yard = {
  paving: [
    // Join the two sheltered side doors and the bench to the paths
    // below the landings. These flags tuck under the existing walks.
    {
      ring: [
        north(4.32, -11.14),
        north(6.72, -11.14),
        north(6.72, -15.992),
        north(1.23, -15.992),
        north(1.23, -14.948),
        north(4.32, -14.948),
      ],
      finish: 'flags:#dfccac',
      y: -0.024,
    },
    {
      ring: [south(-3.98, -11.17), south(-6.69, -11.17), south(-6.69, -16.01), south(-3.98, -16.01)],
      finish: 'flags:#dccbac',
      y: -0.024,
    },
    {
      ring: [north(-9.9, 13.51), north(9.41, 13.51), north(10.21, 19.51), north(-10.81, 19.51)],
      finish: 'aggregate:#b19a85',
      y: -0.033,
    },
    {
      ring: [north(-1.29, 10.81), north(1.695, 10.81), north(1.695, 16.42), north(-1.29, 16.42)],
      finish: 'flags:#baaf9b',
      y: -0.017,
    },
    {
      ring: [south(-1.62, 10.89), south(1.29, 10.89), south(1.29, 16.42), south(-1.62, 16.42)],
      finish: 'flags:#b0a18c',
      y: -0.017,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [north(-3.917, 14.277), north(-1.585, 14.277)],
      depth: 0.47,
      height: 0.276,
      tint: '#63813e',
    },
    {
      kind: 'leaves',
      line: [north(-8.42, 12.67), north(-2.176, 12.67)],
      depth: 1.46,
      height: 1.475,
      tint: '#6b854a',
    },
    {
      kind: 'leaves',
      line: [north(2.401, 12.79), north(8.43, 12.79)],
      depth: 1.61,
      height: 1.458,
      tint: '#798c49',
    },
    {
      kind: 'leaves',
      line: [north(2.331, 13.44), north(2.331, 15.897)],
      depth: 1.09,
      height: 1.418,
      tint: '#748c45',
    },
    {
      kind: 'leaves',
      line: [north(2.473, -19.61), north(-0.7, -19.61)],
      depth: 1.13,
      height: 2.271,
      tint: '#46602f',
    },
  ],
  cars: [
    parked(north(-6.51, 15.124), north(-9.06, 15.124), 3, 0.95),
    parked(north(5.821, 15.197), north(8, 15.197), 6, 0.876),
  ],
}
const yard = guards(entries)

export default {
  bounds: [-1047, -724, -1004, -628],
  walls: [
    ...yard.walls,
    ...lampWalls.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['lamp-' + i, line, 0.23, 0.57]),
  ],
  solids: [
    ...yard.solids,
    ['name', plot(nameBoard, boardYaw, 2.31, 0.151), 1.21],
    ['seat', plot(north(2.672, -15.282), northYaw, 1.5, 0.52), 0.91],
  ],
} satisfies PlacePlan
