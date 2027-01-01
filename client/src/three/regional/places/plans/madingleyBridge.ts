import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// The pier follows the reservation between w140192815 and w99027437.
// N Chadwick looking south, 2 January 2016. Robin Webster looking north,
// 7 October 2011. Estimate the ends of the bearings under the skew deck.
// https://www.geograph.org.uk/photo/4811603
// https://www.geograph.org.uk/photo/2641435
export const centre: [number, number] = [-2684.04, -1148]
export const yaw = -Math.atan(0.1295)
const at = frameAt(centre, yaw)
export const supports = [
  // Transverse offset, station along the M11, width, base and cap.
  [-23.4, -3.52, 6.4, 12.34, 16.64],
  [0, -0.28, 1.12, 11.65, 16.62],
  [23.4, 3, 6.4, 12.16, 16.51],
]
export const half = 7.86

// Continue the lamps west from the London turn, along the outer rail.
// Spacing estimated from N Chadwick, https://www.geograph.org.uk/photo/5352930
export const lamps = [24, -5, -34].map((u) => at(u, 0.146 * u - 8.74))
const solids: NonNullable<PlacePlan['solids']> = []
// Keep the guards below the deck even on the uphill side of each abutment.
for (const [u, v, width] of supports) {
  const name = u < 0 ? 'west' : u ? 'east' : 'pier'
  solids.push([name, plot(at(u, v), yaw, width, 2 * half), u ? 2.94 : 4.55, 'ground'])
}
lamps.forEach((p, i) => solids.push(['lamp' + i, post(p, 0.18), 9.2, 'deck']))

export default {
  bounds: [-2719, -1168, -2655, -1132],
  solids,
  // The west bank already has woodland. Carry the eastern screen
  // past the cut, leaving the cycle path and M11 slip road open.
  trees: [
    [...at(19.3, -12.8), 8.6, 6.2],
    [...at(23.6, -16.3), 10.7, 8.3],
    [...at(17.6, -20.7), 7.1, 6],
    [...at(20.8, -25.1), 10.4, 7.8],
    [...at(16.8, -31.1), 9.4, 6.3],
    [...at(21.9, -35.6), 11.8, 9],
    [...at(17.1, -42.3), 9.8, 7.4],
    [...at(22.5, -48.8), 10.7, 8.7],
    [...at(19.4, 16.8), 7.9, 6.4],
    [...at(23.7, 22), 10.2, 8.8],
    [...at(16.2, 25.7), 8.5, 6.7],
    [...at(20.9, 32.9), 10.1, 8.4],
  ],
} satisfies PlacePlan
