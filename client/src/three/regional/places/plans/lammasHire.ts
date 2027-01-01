import { boxAt, solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B661, w210219928 and w210219935. The corner of the former
// convenience gives the origin. The path w4679008 passes between
// the buildings. Nothing shown outside the hire shop is in its way.
// https://mindtrip.ai/attraction/cambridge-cambridgeshire/city-cycle-hire/at-cCv9zkPo
export const tilt = Math.atan2(6.3, 5.3)
export const at = frameAt([-328.7, 663.1], tilt)
export const cycles: Thing[] = [
  { at: at(-3.454, 0.016), yaw: tilt + 1.931, kind: 3 },
  { at: at(-4.054, -0.071), yaw: tilt + 1.89 - Math.PI, kind: 2 },
  { at: at(-4.644, -0.161), yaw: tilt + 1.921, kind: 1 },
  { at: at(-5.253, -0.263), yaw: tilt + 1.935, kind: 4 },
  { at: at(-0.534, 1.543), yaw: tilt + 1.739, kind: 5 },
  { at: at(-1.236, 1.688), yaw: tilt + 1.885, kind: 2 },
  { at: at(-3.431, 8.664), yaw: tilt + 1.641, kind: 0 },
  { at: at(-4.047, 8.994), yaw: tilt + 1.698 - Math.PI, kind: 3 },
  { at: at(9.026, -0.364), yaw: tilt + 1.272, kind: 1 },
]
export const stands = [
  { at: at(-3.754, -0.028), yaw: tilt + 0.34 },
  { at: at(-4.949, -0.212), yaw: tilt + 0.357 },
]
export const bins: Thing[] = [{ at: at(-0.95, -0.47), yaw: tilt + 0.1 + Math.PI, kind: 1 }]
export default {
  bounds: [-335, 654, -320, 673],
  solids: [
    ...solids.bikes(cycles),
    ...solids.bins(bins),
    ['rack-east', boxAt(stands[0].at, stands[0].yaw, 0.061, 0.799), 0.819],
    ['rack-west', boxAt(stands[1].at, stands[1].yaw, 0.061, 0.799), 0.819],
  ],
  // The broad crown over the path, and the high trees east of the
  // frame, appear on both views. TL4055 first returns give their heights.
  trees: [
    [-326.079, 670.767, 6.7, 7.672],
    [-305.737, 656.262, 17.03, 11.34],
    [-309.997, 665.14, 9.61, 6.823],
    [-313.617, 652.031, 8.94, 6.08],
  ],
} satisfies PlacePlan
