import type { Vec2 } from '../../../../geo'
import { shelterSize } from '../../coleridgeRoadPlan'
import type { PlacePlan } from '../../places'
import { offset, plot, post } from '../../yardPlan'

// Eastbound w31278732. n533791301 on 23 November 2026 records a
// lit shelter, seat, bin and tactile paving. The stop flag pins the
// east end of the shelter, behind the continuous walk beside the road.
// https://www.openstreetmap.org/node/533791301
export const arm: Vec2[] = [
  [3023.9, -931.4],
  [3095.8, -939.3],
]
export const yaw = Math.atan2(7.9, 71.9)
const { wide, deep, high } = shelterSize
const centre = 27.46 - (wide / 2 - 0.35)
const position = (s: number, r: number) => offset(arm, centre + s, -10.6 + r)
export const stop = position(0, 0)
export const bin = position(-2.82, 0.11)
export const lamps: [Vec2, number][] = [
  [offset(arm, 15.41, -4.39), yaw],
  [offset(arm, 46.48, -4.39), yaw],
  [offset(arm, 66.28, -4.39), yaw],
  [[3075, -920.86], 3.03],
]
export const refuge: Vec2 = [3066.35, -931.3]
export default {
  bounds: [3029, -949, 3092, -920],
  solids: [
    ['back', plot(position(0, -deep / 2), yaw, wide, 0.08), high],
    ['west', plot(position(-wide / 2, -0.17), yaw, 0.1, deep - 0.35), high],
    ['east', plot(position(wide / 2, -0.17), yaw, 0.16, deep - 0.35), high],
    ['seat', plot(position(-0.3, -deep / 2 + 0.3), yaw, wide - 1.2, 0.26), 0.55],
    ['bin', plot(bin, yaw, 0.56, 0.56), 1.23],
    ['marker', post(refuge, 0.32), 1.06],
    ...lamps.map(([at], i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, post(at, 0.18), 10.22]),
  ],
} satisfies PlacePlan
