import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// FP 11 intersects the field edge of w375866505. The gate is visible
// in Geograph 7565075. Estimate its position and leave the leaf open
// against the west post for the public footpath.
export const origin: [number, number] = [-1180.32, 2070.62]
export const yaw = -0.839
export const at = frameAt(origin, yaw)
export const west = [at(-10, 0.1), at(-5.3, 0.14), at(-0.94, 0)]
export const east = [at(0.94, 0), at(4.37, -0.08)]
export const leaf = [west[2], at(-0.94, -1.73)]
export const scrub = [at(-10.3, -1.7), at(-6, -1.4), at(-2.51, -1.18)]
export const stem = at(1.95, -0.69)

export default {
  bounds: [-1198, 2060, -1175, 2087],
  walls: [
    ['west', west, 0.1, 1.09],
    ['east', east, 0.1, 1.09],
    ['leaf', leaf, 0.07, 1.17],
    ['scrub', scrub, 1.8, 2.3],
  ],
  // The EA 1 m crown reaches 13.9 m near [-1175.2,2074.8] over the
  // edge of the river. Place its stem inland, by the gate in the photo.
  trees: [
    [stem[0], stem[1], 13.9, 12.2, 'Salix'],
    [-1184.6, 2066.5, 9.7, 7.5],
  ],
} satisfies PlacePlan
