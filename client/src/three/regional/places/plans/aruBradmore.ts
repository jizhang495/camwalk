import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, type Quad } from '../../yardPlan'

// The low corridor runs parallel to the western wall despite the slight
// turn of the upper storeys. The pavement continues past the screen.
// https://www.geograph.org.uk/photo/8389178
export const yaw = Math.atan2(-8.3, 13.7)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const south = (x: number, z: number): Vec2 => [1060 + x * c + z * s, 37.3 - x * s + z * c]
export const gate = south(23.758, 1.16)
export const returnPost = south(25.271, 0.698)
export const screen = south(25.147, 5.073)
export const posts = [south(28.53, 7.35), south(30.03, 7.35)]
export const lamp = south(13.13, 7.174)
export const racks = Array.from({ length: 16 }, (_, i) => south(2.411 + i * 1.142, 4.934))
export const cycle = south(19.734, 4.974)
export const bed = plot(south(37.863, 5.302), yaw, 2.94, 2.711)

type Solid = [string, Quad, number]
export default {
  bounds: [1051, 39, 1096, 72],
  // EA TL4555 first returns, 2022 1 m composite. Allow for growth and
  // the strong overhang over the parking bays in the August 2026 view.
  trees: [
    [...south(1.08, 6.21), 7.41, 5.84],
    [...south(13.84, 6.61), 7.13, 5.15],
    [...south(23.3, 6.66), 10.94, 7.18],
    // A second, much lower spread in front of the high crown. Last
    // returns over the shrubs and the low branches in the 2026 view.
    [...south(37.161, 4.811), 6.96, 6.53],
    [...south(42.16, 5.62), 18.96, 12.98],
  ],
  solids: [
    ['shrub-bed', bed, 1.41],
    ['corridor', plot(south(8.009, 1.769), yaw, 16.019, 3.622), 4.06],
    ['ducts', plot(south(19.082, 0.687), yaw, 6.233, 5.81), 4.06],
    ['gate', plot(gate, yaw, 3.093, 0.116), 1.91],
    ['gate-return', plot(returnPost, yaw, 0.114, 1.024), 1.91],
    ['screen', plot(screen, yaw, 1.62, 4.678), 1.932],
    ['lamp', plot(lamp, yaw, 0.136, 0.136), 5.89],
    ...posts.map((p, i): Solid => ['post-' + i, plot(p, yaw, 0.096, 0.096), 0.624]),
    ...racks.map((p, i): Solid => ['stand-' + i, plot(p, yaw, 0.066, 0.784), 0.804]),
    ['cycle', plot(cycle, yaw, 0.375, 1.81), 1.12],
  ],
} satisfies PlacePlan
