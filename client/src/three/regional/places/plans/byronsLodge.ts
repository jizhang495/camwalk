import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The north end continues the short run behind the Green Man.
// https://www.geograph.org.uk/photo/7565269
export const turn = Math.atan2(-46.6, 6.4)
export const at = frameAt([-1536.23, 2688.25], turn)
export const post = 2.132
export const left = [at(0, 0), at(post - 0.566, 0)]
export const gate = [left[1], at(post + 0.566, 0)]
export const right = [gate[1], at(8.317, 0)]
export const hedge = [right[1], at(12.82, -0.384), at(12.813, -5.847)]
export default {
  bounds: [-1538, 2686, -1528, 2702],
  walls: [
    ['north', left, 0.126, 1.83],
    ['door', gate, 0.196, 2.107],
    ['south', right, 0.127, 1.83],
    ['hedge', hedge, 0.837, 1.428],
  ],
} satisfies PlacePlan
