import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// The entrance to Unit 11b looks across a planting bed at the end of the
// parking bays. The pergola is open where w916180480 curves to the doors.
// https://www.geograph.org.uk/photo/7346502
export const yaw = Math.atan2(11.8, 10.1)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (x: number, z: number): Vec2 => [1865.5 + c * x + s * z, -500.3 - s * x + c * z]
export const lamp = at(2.96, 7.42)
export const hedge = at(7.836, 7.153)
export const ends = [-2.141, 10.871]
export const tables = [-0.407, 6.764, 9.243]
export const uprights = [0.179, 1.52, 2.861, 4.202]
export const frames = ends.flatMap((x) => uprights.map((z) => at(x, z)))
export const tubs = [
  [6.615, 3.872, 0],
  [8.262, 3.872, 0],
  [9.909, 3.872, 0],
  [-1.832, 1.107, Math.PI / 2],
  [-1.832, 2.754, Math.PI / 2],
] as const

type Solid = [string, Quad, number]
export default {
  bounds: [1863, -509, 1880, -494],
  solids: [
    ['lamp', post(lamp, 0.153), 8.935],
    ['hedge', plot(hedge, yaw, 7.924, 1.21), 0.949],
    ...frames.map((p, i): Solid => ['pergola-' + i, plot(p, yaw, 0.126, 0.126), 3.916]),
    ...tables.map((x, i): Solid => ['table-' + i, plot(at(x, 1.823), yaw, 1.638, 0.751), 0.832]),
    ...tubs.map(([x, z, a], i): Solid => ['tub-' + i, plot(at(x, z), yaw + a, 1.613, 0.429), 1.164]),
  ],
} satisfies PlacePlan
