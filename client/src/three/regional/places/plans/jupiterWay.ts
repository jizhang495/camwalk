import type { PlacePlan } from '../../places'
import { guards, thicketEnds } from '../../yardPlan'
import { plots } from '../../jupiterPlots'
import { trees, yards } from '../../jupiterGardens'

export { yards }
const { walls, solids } = guards(yards)
solids.push(...thicketEnds(yards))

export default {
  bounds: [-1006, 4249, -893, 4332],
  homes: [...Object.keys(plots), 'w995663248'],
  walls,
  solids,
  trees,
} satisfies PlacePlan
