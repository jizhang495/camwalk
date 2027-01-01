import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Grantchester Street, from the corner on Newnham Croft Street.
export const yaw = Math.atan2(16.8, 1.5)
export const at = frameAt([-499.8, 883.4], yaw)
export const width = Math.hypot(16.8, 1.5)
export const soffit = 2.914
export const pillars: Vec2[] = [
  [3.12, 1.429],
  [6.44, 1.477],
]
export const post = 0.269

// Only the upper floors project to the mapped porch. Keep the space
// between the grey posts open to the pavement.
const overhang: [number, number, number[]] = [
  soffit,
  7.817,
  [-499.5, 880.7, -497.9, 880.8, -497.4, 876.3, -499.3, 876.1],
]
export const coopWalls = {
  corners: 10,
  cuts: [[0, 5]],
  columns: [post, ...pillars.flatMap(([u, v]) => at(u, v))],
  above: [overhang],
}

// T. Elliott's 2017 entrance photograph shows the low brick wall at
// the foot of the ramp. The clipped trees rise behind the longer painted
// garden wall in the view from Lammas Court.
// https://capturingcambridge.org/wp-content/uploads/2023/09/The-Co-op-TE-final.pdf#page=1
// https://www.geograph.org.uk/photo/7191671
export const forecourt = [at(3.468, 2.234), at(8.421, 2.126)]
export const garden = [at(13.752, 1.994), at(21.342, 1.731)]
export default {
  bounds: [-501, 860, -494, 885],
  walls: [
    ['forecourt', forecourt, 0.218, 0.532],
    ['garden', garden, 0.222, 0.854],
  ],
} satisfies PlacePlan
