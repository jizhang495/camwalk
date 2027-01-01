import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The drive and its two timber leaves stay inside the residential
// plot. The service road passes down the side of the right gable.
const frame = frameAt([1271.9, -2050.1], Math.atan2(7.8, 10.3))
export const garden = (u: number, v: number) => frame(u, -v)
const f = garden
export const left = [f(-0.173, -7.212), f(5.251, -6.412), f(7.591, -3.277)]
export const right = [f(11.826, -1.076), f(12.033, -0.189)]
export const leaves = [
  [left[2], f(7.769, -2.503)],
  [right[0], f(10.522, -1.556)],
]
export default {
  bounds: [1270, -2059, 1285, -2042],
  walls: [
    ['privet', left, 1.137, 2.086],
    ['ivy', right, 1.312, 2.755],
    ['left', leaves[0], 0.1, 1.123],
    ['right', leaves[1], 0.1, 1.153],
  ],
} satisfies PlacePlan
