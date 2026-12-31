import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The lower roof at the first gable projects towards the private drive.
// Its two small timber posts are behind the roadside hedge.
export const posts = [0.19, 3.67]
const yaw = Math.atan2(8.6, -7.7)
const at = frameAt([-2027.4, 2447.9], yaw)

export default {
  homes: ['w179425620', 'w201593315', 'w179425611', 'w201593332'],
  solids: posts.map((x, i): NonNullable<PlacePlan['solids']>[number] => [
    'post-' + i,
    plot(at(x, 1.2), yaw, 0.128, 0.128),
    2.32,
  ]),
} satisfies PlacePlan
