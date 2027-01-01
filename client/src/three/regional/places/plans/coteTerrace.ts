import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The outdoor seats on w24443713 are clustered at the wide end of the
// pavement. The three entrances and the turn to Thompson's Lane stay clear.
// https://www.cote.co.uk/restaurant/cambridge
const wall = ruler([
  [-3.5, -592.2],
  [4.2, -585.9],
])
export const yaw = wall.yaw(0)
export const tables = [5.776, 7.147, 8.518].map((x) => wall.at(x, 0.301))
export const screen = wall.at(7.832, 0.638)
type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [-1, -590, 4, -585],
  solids: [
    ...tables.map((p, i): Solid => ['table-' + i, boxAt(p, yaw, 1.317, 0.437), 0.853]),
    ['screen', boxAt(screen, yaw, 2.187, 0.136), 0.867],
  ],
} satisfies PlacePlan
