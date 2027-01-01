import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Petersfield, west to east. The light wells, entrance steps and railing
// occupy the same private strip. The path along the green stays clear.
// https://www.geograph.org.uk/photo/1162685
export const yaw = Math.atan2(-26.4, 44.7)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const front = (x: number, z: number): Vec2 => [1025.6 + x * c + z * s, 73.9 - x * s + z * c]
// The railing turns back beside the last sash, before the path to Bradmore Lane.
export const span = 51.02
export const entrances = [1.134, 5.666, 11.774, 17.763, 22.651, 27.151, 32.591, 37.82, 42.777, 47.696]
export const depth = 1.74
export const cycle = front(46.04, 2.026)
export const lamp = front(42.124, 2.108)

export default {
  bounds: [1024, 73, 1071, 103],
  // Tree positions in the 2014 Kite appraisal, p. 42. Both are on
  // the green between paths w3986802 and w3986803. The 2022 TL4555
  // last returns put the stems within about half a metre of the fit.
  trees: [
    [...front(25.23, 10.91), 13.25, 9.16],
    [...front(36.527, 11.651), 17.62, 9.28],
  ],
  solids: [
    ['private-steps', plot(front((span + 0.128) / 2, 0.935), yaw, span + 0.128, 1.87), 1.244],
    ['cycle', plot(cycle, yaw, 1.758, 0.418), 1.103],
    ['lamp', plot(lamp, yaw, 0.151, 0.151), 4.42],
  ],
} satisfies PlacePlan
