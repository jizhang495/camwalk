import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The low wall and clipped hedge are set back from the public footway.
// Preserve a continuous drive beside the metal gate.
// https://www.geograph.org.uk/photo/6441748
export const yaw = Math.atan2(-1.9, 13.1)
export const house = frameAt([-1728.7, 2542], yaw)
export const barn = frameAt([-1710.6, 2547.7], Math.atan2(-1, 5.1))
export const first = [house(-0.148, 0.142), house(-0.148, 5.958), house(7.125, 6.241)]
export const last = [house(7.928, 6.276), house(13.491, 6.474), house(13.463, 0.385)]
export const gate = [first[2], last[0]]
export const low = [barn(1.866, 0.711), barn(5.161, 0.762), barn(5.208, -1.019)]
export default {
  bounds: [-1731, 2538, -1704, 2555],
  walls: [
    ['west', first, 0.532, 1.295],
    ['east', last, 0.531, 1.29],
    ['gate', gate, 0.103, 1.089],
    ['wall', low, 0.252, 0.473],
  ],
} satisfies PlacePlan
