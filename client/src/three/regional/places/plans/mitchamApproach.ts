import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// OSM w1596130254, n14316442507 and w93536255, checked 28 December
// 2026. Project the crossing to the existing westbound w3994613 centre
// line. X runs west towards the box junction and Z points onto the island.
export const crossing: Vec2 = [620.53, -1171.79]
export const yaw = Math.atan2(-6.1, -23.9)
const at = frameAt(crossing, yaw)

// The paired heads at the shops and the one on the island are estimates.
// Leave the mapped crossing and the separate path to the north unobstructed.
export const signals = [at(-1.83, -4.4), at(1.83, -4.4), at(-1.83, 4.4)]

export default {
  bounds: [612, -1181, 630, -1164],
  solids: signals.map((p, i) => ['crossing-' + i, post(p, 0.16), 3.7]),
} satisfies PlacePlan
