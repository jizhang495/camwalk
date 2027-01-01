import type { Vec2 } from '../../../../geo'
import { boxAt, solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// D04 B661 and B696. South-west corner of Lammas Land.
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf#page=15
// Keep the central route unimpeded. The old centre post in the photo
// could not be confirmed in the current survey.
export const heads: Vec2[] = [
  [-467.18, 830.12],
  [-467.79, 825.67],
]
export const fingers: Vec2 = [-463.296, 831.09]
export const rack: Vec2 = [-463.286, 832.774]
export const angle = -0.265
export const cycles: Thing[] = [
  { at: [-463.591, 832.712], yaw: angle + Math.PI / 2, kind: 3 },
  { at: [-462.976, 832.799], yaw: angle - Math.PI / 2, kind: 0 },
]
export const driftway: Vec2[] = [
  [-463.52, 834.45],
  [-457.576, 835.968],
  [-449.29, 838.15],
  [-438.88, 840.45],
]
// Continue the planted edge in bartonRoad at the turn of the
// Gonville and Caius College sports ground, w29205029.
export const field: Vec2[] = [
  [-489.18, 823.53],
  [-487.48, 822.98],
  [-484.281, 820.906],
  [-482.07, 819.24],
  [-478.914, 813.73],
  [-468.204, 796.62],
]
export default {
  bounds: [-493, 795, -437, 842],
  walls: [
    ['park', driftway, 1.086, 1.026],
    ['playing-field', field, 1.04, 1.59],
  ],
  solids: [
    ...solids.posts('signal', heads, 0.123, 3.95),
    ...solids.posts('sign', [fingers], 0.106, 2.513),
    ['stand', boxAt(rack, angle, 0.061, 0.756), 0.819],
    ...solids.bikes(cycles),
  ],
  // EA TL4055 first returns and the existing aerial in the May 2018
  // Greenway report. The path runs between these and the Barton Road
  // trees farther east. Put the trunks clear of the cycle tracks.
  trees: [
    [-465.151, 824.62, 12.76, 9.542],
    [-461.51, 818.397, 14.664, 10.997],
    [-459.314, 811.68, 13.363, 9.113],
    [-459.514, 829.653, 7.834, 5.818],
    [-453.097, 827.78, 9.345, 6.723],
    [-452.964, 836.326, 9.734, 6.978],
    [-447.052, 836.25, 9.494, 6.281],
  ],
} satisfies PlacePlan
