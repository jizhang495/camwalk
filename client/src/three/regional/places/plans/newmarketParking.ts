import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Quad } from '../../yardPlan'

// Aisles and paving refer to w118626531, w118626543 and the junction
// with w118626543.2. All mapped footways and carriageways remain open.
// Photograph by Hugh Venables, https://www.geograph.org.uk/photo/7346502
export const yaw = Math.atan2(15.9, 14)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (x: number, z: number): Vec2 => [1847.3 + x * c + z * s, -474.7 - x * s + z * c]
export const posts = [0.416, 3.383, 6.377, 9.426, 15.26, 18.227, 21.163]
export const returns = [-0.884, -3.476, -6.644]
export const supportLine = 2.927
export const screens = posts.map((x) => at(x, supportLine)).concat(returns.map((z) => at(22.396, z)))
export const cars = [
  parked(at(15.198, 19.679), at(9.41, 19.679), 3, 0.96),
  parked(at(8.265, 24.735), at(2.07, 24.735), 1, 0.944),
  parked(at(24.884, 22.473), at(24.884, 29.99), 2, 1),
]
export const bed = at(28.455, 25.429)
const yard = guards({ cars })
type Solid = [string, Quad, number]

export default {
  bounds: [1845, -500, 1897, -448],
  solids: [
    ...yard.solids,
    ...screens.map((p, i): Solid => ['canopy-' + i, post(p, 0.137), 5.27]),
    ['divider', plot(bed, yaw, 2.879, 12.199), 0.948],
  ],
} satisfies PlacePlan
