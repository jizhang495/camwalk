import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D06 B784-01. U runs along the entrance wall. Positive V
// faces the east drive. Negative V goes towards the garden.
export const yaw = Math.atan2(42.2, -17.1)
export const at = frameAt([1492, 2573.2], yaw)
export const planting = [at(16.33, 10.32), at(16.33, 16.94), at(25.76, 17.33), at(31.74, 15.09)]
export const fence = [at(32.18, -29.32), at(32.31, -36.71)]
export const bed = [at(51.23, -31.3), at(51.12, -40.7)]

// The short row on the verge follows the drive at about 3.6 m centres.
// https://www.cambridgeprivatetutors.co.uk/perse-entrance-exam
export const posts = Array.from({ length: 6 }, (_, i) => at(38.44 - 0.791 * i, 39 + 3.5 * i))
export const direction = yaw + Math.atan2(-3.5, -0.791)

export default {
  bounds: [1444, 2511, 1536, 2577],
  // Keep both mapped ribbons as they continue beyond the apron.
  trees: [[...at(44.1, -31.39), 5.39, 5.13]],
  walls: [
    ['screen', planting, 1.126, 1.513],
    ['garden', bed, 0.97, 0.79],
    ['fence', fence, 0.084, 0.967],
  ],
  solids: posts.map((p, i): [string, ReturnType<typeof plot>, number] => [
    'post-' + i,
    plot(p, direction, 0.175, 0.175),
    0.78,
  ]),
} satisfies PlacePlan
