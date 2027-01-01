import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, post, type Quad, type Yard } from '../../yardPlan'

// Along the office and round into Henley Way. Leave the delivery gap
// where w1321885376 bends out towards the road.
// https://www.geograph.org.uk/photo/8157963
// https://www.geograph.org.uk/photo/7928861
export const angle = Math.atan2(-13.9, 7.2)
const c = Math.cos(angle),
  s = Math.sin(angle)
export const at = (x: number, z: number): Vec2 => [1762.4 + c * x + s * z, -521.2 - s * x + c * z]
export const fences = [
  [
    at(-1.321, 4.244),
    at(27.631, 4.244),
    at(32.691, 3.966),
    at(34.024, -7.182),
    at(35.576, -10.141),
    at(35.928, -13.255),
    at(32.797, -22.562),
  ],
  [at(29.426, -28.683), at(21.177, -49.954)],
]
export const height = 1.824
export const columns = [at(4.423, 4.652), at(33.241, 3.778)]
export const court: Yard = {
  cars: [
    parked(at(35.575, 0.07), at(36.5, -4.63), 0, 0.963),
    parked(at(36.491, -4.678), at(35.54, 0.054), 4, 0.91),
  ],
  bins: [[...at(36.23, -8.964), angle + 1.13, '#36504c']],
}
type Solid = [string, Quad, number]
export default {
  bounds: [1755, -532, 1821, -485],
  walls: fences.map((line, i): [string, Vec2[], number, number] => ['palisade-' + i, line, 0.093, height]),
  solids: [...guards(court).solids, ...columns.map((p, i): Solid => ['lamp-' + i, post(p, 0.158), 10.23])],
} satisfies PlacePlan
