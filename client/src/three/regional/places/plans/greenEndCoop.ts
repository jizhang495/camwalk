import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Milton Road end of w128401856. Use the map's 2023 tree n12285718305
// in the island. Neither crossing nor the cycleway has a new obstacle.
// https://www.greatercambridge.org.uk/news/milton-road-update-january-2024
export const yaw = Math.atan2(-6.2, -10.3)
export const at = frameAt([1917.8, -2577.5], yaw)
export const side = [at(12.374, 0.016), at(12.374, 10.573)]
export const racks = [at(4.202, 1.066), at(6.325, 1.066)]
export const bin = at(5.144, 3.504)
export const bikes = at(11.184, 3.772)

export default {
  bounds: [1901, -2586, 1921, -2570],
  walls: [['boundary', side, 0.241, 1.873]],
  solids: [
    ['racks', plot(at(5.264, 1.066), yaw, 4.2, 0.956), 1.108],
    ['bin', plot(bin, yaw, 0.552, 0.547), 1.052],
    ['bikes', plot(bikes, yaw, 1.897, 3.584), 1.029],
  ],
} satisfies PlacePlan
