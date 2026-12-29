import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Estimate the iron boundary from Tim Heaton's Riverside view, 13 Aug 2024.
// https://www.geograph.org.uk/photo/7851565
// Leave the mouth of w1047528163 clear between the pavement and switchback.
// End the north railing at the first shrub, clear of the w115606598 steps.
export const north: Vec2[] = [
  [1727.11, -974.05],
  [1724.72, -968.04],
]
export const south: Vec2[] = [
  [1724.02, -966.28],
  [1721.56, -960.1],
]

export default {
  bounds: [1721, -975, 1729, -959],
  walls: [
    ['north', north, 0.26, 1.88],
    ['south', south, 0.26, 1.88],
  ],
} satisfies PlacePlan
