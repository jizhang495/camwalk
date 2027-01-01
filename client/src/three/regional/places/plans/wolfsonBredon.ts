import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Metres east along the garden front and out towards East Court.
// Negative offsets fall on the yard side. Keep the slope to the
// north porch and the private service route w24620603 unobstructed.
export const house = ruler([
  [-1106.8, 589.1],
  [-1086.5, 592.8],
])
export const stands = [12.81, 13.972, 15.13, 16.293, 17.45].map((u) => house.at(u, -13.045))
export const across = house.yaw(0) + Math.PI / 2
export const screen = [house.at(20.985, -12.001), house.at(20.985, -13.26), house.at(24.266, -13.26)]

export default {
  bounds: [-1108, 573, -1079, 595],
  solids: stands.map((at, i): NonNullable<PlacePlan['solids']>[number] => [
    'stand' + i,
    boxAt(at, across, 1.96, 0.86),
    1.052,
  ]),
  walls: [['screen', screen, 0.209, 1.875]],
} satisfies PlacePlan
