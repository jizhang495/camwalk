import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D12 B233, the shared canopy at w176322155 and w176322156.
// Work outwards from the party wall. Keep the asphalt footway
// w251784564 continuous and both doors accessible from the court.
export const yaw = Math.atan2(-3.7, -5.5)
export const at = frameAt([-20.3, -2002.1], yaw)
export const shrubs = [-5.7, -5.05, -4.44, 3.32, 3.85]

export default {
  bounds: [-29, -2013, -14, -1999],
  solids: [
    ['pier', plot(at(-2.23, 0.52), yaw, 0.23, 0.63), 2.32],
    ['bin', plot(at(-0.34, 0.46), yaw, 0.54, 0.61), 1.03],
    ['privet', plot(at(-5.07, 0.58), yaw, 1.98, 0.72), 1.83],
    ['ivy', plot(at(3.58, 0.48), yaw, 1.16, 0.68), 1.48],
  ],
} satisfies PlacePlan
