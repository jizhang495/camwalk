import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// w134555063 edge 4, starting at the Bradmore Street corner. The
// church block draws the steps from this plan. Like the other closed
// doors the private landing is solid, with no walking floor above it.
// David Howard, 25 June 2023, https://www.geograph.org.uk/photo/7523209
export const doorOffset = 1.83
export const flight = { width: 1.38, going: 0.305, rise: 0.163, count: 3, cheek: 0.178 }
const yaw = Math.atan2(-31.2, -19.5)
const at = frameAt([1026.5, 33.5], yaw)
const { width, going, rise, count, cheek } = flight
const depth = going * count
const solids: NonNullable<PlacePlan['solids']> = []
for (let i = 0; i < count; i++) {
  const centre = at(doorOffset, (count - i - 0.5) * going)
  solids.push(['tread' + i, plot(centre, yaw, width, going), (i + 1) * rise])
}
for (const s of [-1, 1]) {
  const centre = at(doorOffset + (s * (width + cheek)) / 2, depth / 2)
  solids.push(['cheek' + s, plot(centre, yaw, cheek, depth), (count + 1) * rise])
}
export default { solids } satisfies PlacePlan
