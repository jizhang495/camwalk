import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B687, between w174752197 and w504711992. The converted garage
// is absent from the mapped footprints. Its roof covers about 3.5 by
// 5.3 m in the 2022 EA composite. Keep the alley beside Derby Stores.
// https://www.cambridge.gov.uk/media/e2zlk1ns/south-newnham-neighbourhood-plan-street-appraisal-area-a.pdf#page=6
export const yaw = Math.atan2(4.5, -41)
export const at = frameAt([-512.222, 890.768], yaw)
export const width = 3.54,
  depth = 5.262,
  roof = 2.734
export const wall = [at(-6.58, 0.263), at(-1.213, 0.077)]
export const hedge = [at(-6.128, -0.158), at(-1.491, -0.413)]

export default {
  bounds: [-517, 889, -504, 897],
  solids: [['studio', [at(0, 0), at(width, 0), at(width, -depth), at(0, -depth)], roof]],
  walls: [['garden', wall, 0.213, 1.469]],
} satisfies PlacePlan
