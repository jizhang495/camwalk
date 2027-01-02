import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D06 B785. Metres south along the first straight after Hills Avenue,
// then east into Alliance Court. Keep the Avenue junction open.
const across = frameAt([1511.3, 2289.5], Math.atan2(61.6, 158.1))
export const road = (s: number, e: number) => across(e, s)
export const plate = road(9.66, 11.94)
export const turn = Math.atan2(7.9, 38.5) + Math.PI
export const fork = { at: road(18.29, 13.82), girth: 0.39 }

export default {
  homes: ['w172818213', 'w173458693'],
  bounds: [1502, 2289, 1590, 2442],
  solids: [
    ['avenue', plot(plate, turn, 1.23, 0.091), 0.95],
    ['fork', plot(fork.at, 0, 2.2 * fork.girth, 2.2 * fork.girth), 3],
  ],
  trees: [
    // The smaller trees flank the approaches and the open lawn.
    [...road(14.75, 22.78), 12.62, 10.34],
    [...road(17.86, 39.8), 10.57, 8.82],
    [...road(22.75, 54.5), 10.25, 7.04],
    [...road(34.83, 15.5), 12.56, 8.42],
    [...road(43.55, 17.75), 8.12, 6.62],
    [...road(52.07, 13.64), 11.22, 9.33],
    [...road(65.46, 14.47), 14.61, 11.97],
    [...road(40.3, 34.5), 8.48, 6.64],
  ],
} satisfies PlacePlan
