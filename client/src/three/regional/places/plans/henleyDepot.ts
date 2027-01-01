import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, post, type Yard } from '../../yardPlan'

// The gate is pulled back in the Savills photographs. Keep the drive
// open from Henley Way and stop the crash barrier short of the lobby.
// https://assets.savills.com/properties/GB254CPA23343/Henley%20Way%2C%20Cambridge.pdf#page=3
const yaw = Math.atan2(-10.1, 9.7)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (x: number, z: number): Vec2 => [1858.4 + c * x + s * z, -558.8 - s * x + c * z]
export const guardsByDoors = [
  [at(16.34, -4.37), at(18.53, -4.37), at(18.53, -11.647)],
  [at(-11.605, 1.677), at(-1.576, 1.677)],
]
export const gate = [at(15.706, 11.47), at(15.706, 18.537)]
export const wicket = [at(15.706, 4.761), at(15.706, 6.843)]
export const flood = at(-28.29, 14.341)
export const bins: Yard = {
  bins: [
    [...at(16.322, 15.727), yaw + Math.PI / 2, '#663c60'],
    [...at(16.322, 14.627), yaw + Math.PI / 2, '#663c60'],
    [...at(16.322, 13.497), yaw + Math.PI / 2, '#37567c'],
  ],
}
export default {
  bounds: [1807, -594, 1891, -520],
  walls: [
    ['gate', gate, 0.181, 2.739],
    ['wicket', wicket, 0.23, 2.739],
    ['barrier', guardsByDoors[0], 0.121, 0.739],
    ['loading', guardsByDoors[1], 0.121, 0.739],
  ],
  solids: [...guards(bins).solids, ['lamp', post(flood, 0.111), 6.11]],
} satisfies PlacePlan
