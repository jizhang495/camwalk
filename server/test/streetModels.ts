import views from '../../client/src/geo/regionalBlockViews.json'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { placeHomes } from '../../client/src/three/regional/places'
import { shopRows } from '../../client/src/three/regional/streetStudies'

const published = new Set(views.map((view) => view.id))

// Region.paintBuilding gives a place painter the whole footprint. It can
// reuse one street plan, just as a public block can use the flats kit.
// Two competing plans or a camera on a private home still count twice.
export function streetModelCount(id: string) {
  const camera = published.has(id)
  const block = blockPlans.has(id)
  const home = homePlans.has(id)
  const place = placeHomes.has(id)
  const sharedPlan = place && !camera && (home || block)
  return [camera || block, home, place && !sharedPlan, shopRows.has(id)].filter(Boolean).length
}
