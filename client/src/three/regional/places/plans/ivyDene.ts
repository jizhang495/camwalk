import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Left to right along the front of Ivy Dene, from the garden of Yew
// Garth to the black timber gate at the side of Orchard House.
export const at = frameAt([-1486, 2990.8], Math.atan2(-7.1, -3))
export const north = [at(-14.42, 1.711), at(-11.05, 1.739)]
export const wicket = [north[1], at(-9.916, 1.745)]
export const south = [wicket[1], at(-5.891, 1.783), at(-0.066, 2.087)]
export const back = [south[2], at(0.032, 0.009)]
export const side = [at(7.618, 0.016), at(7.632, 2.233)]
export const gate = [at(7.727, 0.561), at(11.208, 0.581)]
export const pole = at(-5.891, 2.035)
export const pot = at(10.168, 2.011)

export default {
  bounds: [-1496, 2975, -1479, 3003],
  walls: [
    ['garden-north', north, 0.289, 2.419],
    ['wicket', wicket, 0.131, 1.351],
    ['garden-south', south, 0.289, 2.611],
    ['return', back, 0.274, 1.197],
    ['edge', side, 0.239, 0.429],
    ['double', gate, 0.128, 1.773],
    ['pole', [at(-5.944, 2.035), at(-5.838, 2.035)], 0.204, 9.291],
    ['pot', [at(9.981, 2.011), at(10.358, 2.011)], 0.432, 0.536],
  ],
} satisfies PlacePlan
