import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { offset, parallel, post } from '../../yardPlan'

// D04 B804 w163695943. Fit the two ranges to the EA 1 m roof returns
// using the bearing of the mapped north end. The footprint runs about
// 3 m west of the surveyed roof. Keep it closed and cover the two ranges
// where they extend beyond the mapped east and south walls.
export const yaw = Math.atan2(-1.5, 7.2)
export const at = frameAt([-1393.3, 3041.9], yaw)
type Ring = [Vec2, Vec2, Vec2, Vec2]
export const house: Ring = [at(3.16, 0.3), at(3.16, 13.54), at(9.24, 13.54), at(9.24, 0.3)]
export const wing: Ring = [at(-1.16, 18.97), at(9.24, 18.97), house[2], at(-1.16, 13.54)]

// From the public bend of w4159692. The gate is closed. Its brick
// return meets the lower of the two footpath walls.
export const gate = [at(-10.14, 14.54), at(-5.83, 16.23)]
export const left = [at(-14.46, 11.7), at(-11.62, 12.48), gate[0]]
export const right = [gate[1], at(-5.2, 17.83), at(-3.58, 21.43)]
export const north = [at(-13.62, 1.9), at(-15.28, 8.24), left[0]]

// w24992680 from Mill Way east. Hugh Venables, 13 September 2021.
// https://www.geograph.org.uk/photo/6978002. Keep the original walking
// line and the dirt surface. The two posts leave 1.16 m between them.
export const path: Vec2[] = [
  [-1407.5, 3063.2],
  [-1398.4, 3065.7],
  [-1362.9, 3076.8],
  [-1347.8, 3084.9],
]
// The Orchard's public walking guide describes the walled passage.
// https://www.theorchardteagarden.co.uk/walks-maps/
// The 1 m EA returns thin out just beyond the bend, about 50 m from Mill Way.
export const pathLeft = [right[2], ...parallel(path, 5.95, 15, -1.52), ...parallel(path, 24, 50, -1.34)]
export const pathRight = [...parallel(path, 6.18, 13, 2.24), ...parallel(path, 24, 48, 1.38)]
export const returnWall: Vec2[] = [pathRight[0], [-1402.18, 3071.41]]
export const posts = [offset(path, 5.95, -0.64), offset(path, 5.95, 0.64)]
export const finger = offset(path, 5.95, 2.055)
export const pathYaw = Math.atan2(-2.5, 9.1)
export default {
  bounds: [-1413, 3036, -1355, 3087],
  homes: ['w163695943'],
  // EA 1 m crown heights. Stems estimated outside both walls so that
  // the path stays open beneath the canopy in the September photograph.
  trees: [
    [...at(-2.1, 21.25), 4.89, 3.5],
    [...offset(path, 19.84, 3.56), 7.86, 5.12],
    [...offset(path, 25.4, -3.18), 10.7, 7.86],
    [...offset(path, 30.55, 3.3), 13.8, 9.8],
    [...offset(path, 32.42, -5.46), 15.63, 10.4],
    [...offset(path, 40.14, 3.24), 6.11, 4.76],
    [...offset(path, 43.5, -3.81), 6.41, 5.18],
    [...offset(path, 48.2, -4.5), 10.83, 6.66],
  ],
  walls: [
    ['gate', gate, 0.18, 2.16],
    ['west', left, 0.32, 1.83],
    ['corner', right, 0.32, 1.83],
    ['north', north, 0.96, 2.21],
    ['path-left', pathLeft, 0.3, 1.8],
    ['path-right', pathRight, 0.33, 2.15],
    ['path-return', returnWall, 0.33, 2.15],
  ],
  solids: [
    ['house', house, 5.26],
    ['wing', wing, 4.55],
    ['finger', post(finger, 0.16), 2.64],
    ['post-left', post(posts[0]), 0.73],
    ['post-right', post(posts[1]), 0.73],
  ],
} satisfies PlacePlan
