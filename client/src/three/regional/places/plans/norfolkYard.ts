import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post, plot, type Quad } from '../../yardPlan'

// 47 Norfolk Street. Axis of the café wall from its eastern end. The
// two picnic benches and canopy sit clear of service way w225126950.
// https://www.onthemarket.com/details/14257016/
// https://democracy.cambridge.gov.uk/documents/s8179/Appendix%20B%20-%20Box%20Cafe%20plan.pdf
export const yaw = Math.atan2(1.2, -5.3)
export const court = (x: number, z: number): Vec2 => [
  1266.1 + x * Math.cos(yaw) + z * Math.sin(yaw),
  -62 - x * Math.sin(yaw) + z * Math.cos(yaw),
]
export const tables: Vec2[] = [
  [3.962, 1.439],
  [6.944, 0.845],
]
export const posts: Vec2[] = [
  [3.207, 0.132],
  [6.652, 0.132],
  [6.652, 2.031],
  [3.207, 2.031],
]
export const tubs: Vec2[] = [
  [2.761, 2.74],
  [7.928, 0.742],
  [2.39, 1.086],
]
type Solid = [string, Quad, number]
export default {
  homes: ['w134383283', 'w225126949'],
  bounds: [1255, -71, 1268, -61],
  solids: [
    ...posts.map((p, i): Solid => ['pole-' + i, post(court(...p), 0.051), 2.36]),
    ...tables.map((p, i): Solid => ['bench-' + i, plot(court(...p), yaw, 1.219, 1.234), 0.74]),
    ...tubs.map((p, i): Solid => ['pot-' + i, plot(court(...p), yaw, 0.522, 0.522), 0.483]),
  ],
} satisfies PlacePlan
