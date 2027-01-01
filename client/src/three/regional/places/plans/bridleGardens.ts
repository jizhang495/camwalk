import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D04 B789, in the common frame of the pair at Nos. 10 and 12.
// The front walls, dormers and newer gables are in bridleCottages.
// The two original footprints stop short of the photographed rear
// additions. Keep the short entrance steps clear of the public way.
export const yaw = -Math.atan2(0.1, 7.6)
export const at = frameAt([-2055.553, 2501.4], yaw)
export const lane: Vec2[] = [at(9.792, 1.32), at(10.832, 9.822), at(11.168, 15.064)]
export const gate: Vec2[] = [at(7.806, 1.318), lane[0]]
export const divide: Vec2[] = [at(0.04, -9.645), at(-0.173, -18.128), at(-0.328, -29.464)]
export const beech: Vec2[] = [at(-0.676, 15.931), at(2.086, 15.904)]
export const shed = [9.864, -23.647, 2.336, 6.747] as const
export const lean = [8.316, -14.436, 2.091, 6.811] as const
export const tank = [7.867, -18.988, 1.094, 1.723] as const
export const seat = [0.534, -20.285, 0.627, 1.814] as const
export const stand = [0.725, 2.505, 0.793, 0.779] as const
export const chairs = [
  [0.886, 5.104, 0.578, 0.573],
  [1.071, 6.032, 0.578, 0.573],
] as const
function footprint([x, z, w, d]: readonly [number, number, number, number]) {
  return plot(at(x, z), yaw, w, d)
}
export default {
  bounds: [-2060, 2471, -2043, 2520],
  // The taller crown crosses the dividing fence in the lawn view.
  trees: [[...at(-1.623, -18.946), 7.312, 4.176]],
  walls: [
    ['garden-gate', gate, 0.116, 1.809],
    ['lane', lane, 0.113, 1.655],
    ['lattice', divide, 0.102, 1.41],
    ['beech', beech, 0.853, 1.39],
  ],
  solids: [
    ['rear-hall', footprint([5.319, -11.367, 3.12, 1.318]), 2.493],
    ['rear-steps', footprint([5.319, -12.427, 1.333, 0.817]), 0.365],
    ['twin-gables', footprint([-3.774, -8.236, 7.544, 2.88]), 4.862],
    ['utility', footprint([-2.535, -10.853, 3.535, 2.354]), 2.489],
    ['shed', footprint(shed), 2.227],
    ['lean-to', footprint(lean), 2.351],
    ['tank', footprint(tank), 1.405],
    ['seat', footprint(seat), 0.821],
    ['stand', footprint(stand), 0.745],
    ['first-chair', footprint(chairs[0]), 0.908],
    ['second-chair', footprint(chairs[1]), 0.908],
  ],
} satisfies PlacePlan
