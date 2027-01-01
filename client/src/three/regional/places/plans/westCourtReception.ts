import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The entrance set back at the north end of the paved drive between
// 22 Jesus Lane and the Rank Building, measured from the street doors.
// See westCourtReception.ts for the survey and the college photographs.
export const entrance: Vec2 = [255.51, -527.5]
export const yaw = -0.08
const at = frameAt(entrance, yaw)
export const opening = 1.78,
  half = 4.69,
  depth = 5.56,
  shaft = 2.05,
  centre = -2.76
export const desk = { x: -3.74, z: -3.18, w: 0.74, d: 2.5 }
export const lowTree = { at: [279.6, -553.6] as Vec2, girth: 0.24, h: 4.82, r: 3.72 }

type Guard = NonNullable<PlacePlan['solids']>[number]
const guards: Guard[] = [
  ['desk', plot(at(desk.x, desk.z), yaw, desk.w, desk.d), 1.22],
  ['low-tree', plot(lowTree.at, 0, 0.5, 0.5), 3],
]
// The pair of doors is open, including the way back out into the yard.
// Glass leaves stand folded against their jambs. None crosses the opening.
for (const s of [-1, 1]) {
  guards.push(
    ['jamb-' + s, plot(at((s * (opening + half)) / 2, -0.31), yaw, half - opening, 0.62), 9.9],
    ['flank-' + s, plot(at(s * (half - 0.13), -(depth + 0.62) / 2), yaw, 0.26, depth - 0.62), 9.9]
  )
  for (const t of [-1, 1])
    guards.push(['post-' + s + '-' + t, plot(at(s * shaft, centre + t * shaft), yaw, 0.24, 0.24), 3.3])
}

export default {
  bounds: [250, -562, 302, -524],
  trees: [[275.23, -538.77, 7.05, 6.78]],
  solids: guards,
} satisfies PlacePlan
