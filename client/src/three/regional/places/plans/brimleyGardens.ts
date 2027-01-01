import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// No. 3 Brimley Road. Keep the western drive gate shut as photographed.
// The walking entrance is between the two short walls, east of the gate.
export const yaw = Math.atan2(-2.9, 7.2)
export const at = frameAt([281, -2275.3], yaw)
export const centre = 1.13
export const halfGate = 1.81
export const piers = [centre - halfGate, centre + halfGate]
export const setback = 6
export const walls = [
  [3.11, 3.73],
  [5.17, 7.64],
]
export const conifer = at(3.29, 3.85)

export default {
  bounds: [254, -2313, 334, -2265],
  solids: [
    ['garden-gate', plot(at(centre, setback), yaw, 2 * halfGate, 0.055), 1.06],
    ['west-pier', post(at(piers[0], setback), 0.34), 1.09],
    ['east-pier', post(at(piers[1], setback), 0.34), 1.09],
    ['garden-tree', post(conifer, 0.12), 3.86],
  ],
  // Nine local peaks in the 2022 Environment Agency first returns.
  // Outside the homes and separate walks, mainly behind the garages.
  trees: [
    // The stem at Alex Wood Road stands west of the crown over the front walk.
    [308, -2373.05, 7, 6.2],
    [303.3, -2341.6, 6.2, 6.4],
    [314.8, -2325.3, 7.3, 9],
    // The crown overhangs w175860412. Keep the stem in the gap to the south.
    [329.25, -2327.42, 6.5, 8.1],
    [304.3, -2310.6, 8.5, 7.4],
    [300.2, -2306.7, 6.5, 6.8],
    [303, -2297.6, 12.3, 8.4],
    [297.9, -2296.8, 9.1, 8.2],
    [301.7, -2289.7, 10.2, 6.8],
  ],
  walls: [
    ['short-wall', [at(walls[0][0], setback), at(walls[0][1], setback)], 0.17, 0.85],
    ['long-wall', [at(walls[1][0], setback), at(walls[1][1], setback)], 0.17, 0.85],
  ],
} satisfies PlacePlan
