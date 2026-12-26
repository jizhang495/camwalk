import { rigid, type Kit } from '../kit'
import { homePlans, type HomePlan } from './homePlan'

/**
 * Draw what the house kit cannot say about one of its homes. X runs along the front
 * from the left, Z out towards the street, and heights stand on the floor of the home.
 */
export function atHome(k: Kit, id: string, paint: (plan: HomePlan) => void) {
  const plan = homePlans.get(id)![0]
  const { x, z, dx, dz } = plan.frame
  rigid(k, plan.datum, () => k.at(x, 0, z, Math.atan2(-dz, dx), () => paint(plan)))
}
