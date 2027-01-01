import type { PlacePlan } from '../../places'
import { links, plots } from '../../deaconPlots'
import { gardenRails, yards } from '../../deaconGardens'
import { guards } from '../../yardPlan'

export { yards }
const { walls, solids } = guards({ ...yards, edges: [...(yards.edges ?? []), ...gardenRails] })
for (const h of plots) if (!h.pair) solids.push(['gable-' + h.n, h.ring, 10.142])
for (const { n, ring } of links) solids.push(['garage-' + n, ring, 6.733])

export default {
  bounds: [-886, 4170, -741, 4306],
  homes: plots.map((p) => p.id),
  walls,
  solids,
} satisfies PlacePlan
