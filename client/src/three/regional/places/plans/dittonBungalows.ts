import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { carSolids } from '../../sturtonEdges'
import { plot, post } from '../../yardPlan'

// D08 B368. The four bungalow frontages provide a frame for the court.
// +V points out into the garden, towards the short drive w3875375.
export const yaw = Math.atan2(-7.1, 29.5)
export const at = frameAt([2805.2, -1138.5], yaw)
export const birch = at(9.02, 24.52)
export const sign = at(11.16, 25.95)
export const glass = at(28.23, 9.92)

// A bay off the end of w4678138. The occupancy and extent are
// estimated from the car beside the tree in Geograph 7607477.
const along: Vec2 = [Math.cos(yaw), -Math.sin(yaw)]
export const car = {
  centre: at(6.62, 21.86),
  along,
  yaw: yaw + Math.PI / 2,
  paint: 6,
  scale: 0.973,
  height: 1.05,
}

export default {
  bounds: [2798, -1136, 2833, -1107],
  solids: [
    ...carSolids([car]),
    ['birch', post(birch, 0.34), 6],
    ['nameplate', plot(sign, yaw, 1.17, 0.085), 1.12],
    ['greenhouse', plot(glass, yaw, 2.58, 1.93), 2.12],
  ],
} satisfies PlacePlan
