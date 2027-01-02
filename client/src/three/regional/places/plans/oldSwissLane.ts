import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D06 B748. Along edge 17 towards the city boundary, +Z out to the road.
// Keep the west entrance and the side doors of both ranges clear.
// https://www.yourstir.co.uk/pages/old-swiss
// https://www.geograph.org.uk/photo/7946496
export const yaw = -Math.atan2(3.9, 18)
export const at = frameAt([1796.2, 1747.9], yaw)
// Confine the café tables to Stir's corner, keeping a direct walk
// between the planted troughs to the door at u=3.3.
export const totem = at(-2.648, -1.13)
export const firstTroughYaw = yaw + Math.PI / 2
export const terrace = [at(0.58, 3.77), at(1.24, 6.68), at(4.98, 6.68), at(7.83, 6.68)]
export const tables = [
  at(1.14, 2.06),
  at(1.58, 5.21),
  at(5.06, 2.41),
  at(7.24, 2.41),
  at(5.27, 4.45),
  at(7.68, 5.09),
]
export const benches = [at(-3.42, -40.82), at(-3.32, -32.22), at(-9.91, -28.26)]
export const tubs = [at(-3.36, -38.77), at(-3.42, -29.74), at(-9.89, -25.78)]
export const treeBox = at(-9.68, -42.61)

type Guard = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [1787, 1681, 1815, 1764],
  solids: [
    ['totem', plot(at(-2.648, 0.89), yaw, 1.596, 6.27), 2.88],
    ...terrace.map((p, i): Guard => ['trough-' + i, plot(p, i === 0 ? firstTroughYaw : yaw, 2.05, 0.65), 0.9]),
    ...tables.map((p, i): Guard => ['table-' + i, plot(p, yaw, 1.68, 0.78), 0.85]),
    ...benches.map((p, i): Guard => ['bench-' + i, plot(p, yaw, 0.49, 1.87), 0.46]),
    ...tubs.map((p, i): Guard => ['tub-' + i, plot(p, yaw, 0.84, 0.84), 0.87]),
    ['box', plot(treeBox, yaw, 1.3, 1.36), 1.12],
  ],
} satisfies PlacePlan
