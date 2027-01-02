import type { Place } from '../placePainters'
import { column } from '../parkerFurniture'
import { noWaiting, paintYard } from '../yardParts'
import { frontages, posts, road } from './plans/queenEdithWest'

// Hugh Venables, 19 April 2015 https://www.geograph.org.uk/photo/4483196
// Sebastian Ballard, 12 April 2008 https://www.geograph.org.uk/photo/767042
// Pre-2020 roundabout signs and works equipment omitted. Lamps, planting
// breaks and tree species are estimates. No change to the two existing
// side paths or the through road, its kerb drops or central white dashes.
export default {
  *paint(k) {
    noWaiting(k, road, [4.6, 44.52], -4)
    noWaiting(k, road, [52.75, 180.57], -4)
    noWaiting(k, road, [188.18, 290.94], -4)
    noWaiting(k, road, [7.25, 290.94], 4)
    yield
    for (const { point, yaw } of posts) column(k, point, yaw, 7.7)
    yield* paintYard(k, frontages)
  },
} satisfies Place
