import { bench, lantern, litter, postAndRail } from '../kiteFurniture'
import { benches, columns, lanterns, litterBins, rails } from '../newSquareGreenPlan'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'

// The photographs are named in newSquareGreenPlan.ts.
export default {
  *paint(k) {
    for (const line of rails) {
      postAndRail(k, line)
      yield
    }
    for (const { at, yaw, high } of lanterns) lantern(k, at, yaw, high)
    for (const { at, yaw } of columns) lampColumn(k, ...at, yaw, 6)
    yield
    for (const { at, yaw } of benches) bench(k, at, yaw)
    for (const { at, yaw } of litterBins) litter(k, at, yaw)
  },
} satisfies Place
