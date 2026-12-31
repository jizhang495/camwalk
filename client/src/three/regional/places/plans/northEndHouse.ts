import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The long line of topiary stops at a staggered entrance at the bend.
// https://www.geograph.org.uk/photo/6323408
export const at = frameAt([-1587.069, 2250.169], Math.atan2(45.591, 10.538))
export const opening = 22.693
export const length = 46.793
export const left = [at(0, 0), at(opening - 0.496, 0)]
export const wicket = [left[1], at(opening + 0.496, 0)]
export const right = [wicket[1], at(length, 0)]
export const bend = [right[1], [-1578.949, 2203.345], [-1583.3, 2204.382]] as [number, number][]
export default {
  bounds: [-1591, 2202, -1576, 2251],
  trees: [
    [-1586.33, 2240.034, 8.435, 5.639],
    [-1595.068, 2208.699, 8.598, 6.072],
    [-1601.556, 2244.586, 7.211, 5.187],
  ],
  walls: [
    ['wall', left, 0.376, 2.112],
    ['gate', wicket, 0.136, 1.658],
    ['hedge', right, 0.376, 2.112],
    ['corner', bend, 0.891, 2.263],
  ],
} satisfies PlacePlan
