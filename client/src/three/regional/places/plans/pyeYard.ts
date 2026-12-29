import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, post } from '../../yardPlan'

// Metres along edge 2 of w115607112 and out towards the service yard.
// Chris Allen, 23 October 2022, https://www.geograph.org.uk/photo/7330149.
// The handrails flank the 12.45–14.80 m door opening.
export const face: Vec2[] = [
  [1806.4, -954.3],
  [1799, -935.7],
]
export const at = (s: number, d: number) => offset(face, s, d)
export const pole = at(18.75, 3.2)
export const timbers = [at(20.88, 4.9), at(21.52, 4.9)]
const handrail = (s: number) => [at(s, 1.1), at(s, 3.02)]
export const left = handrail(11.96)
export const right = handrail(15.08)

export default {
  bounds: [1787, -947, 1803, -934],
  walls: [
    ['left', left, 0.078, 1.02],
    ['right', right, 0.078, 1.02],
    ['timber', timbers, 0.14, 1.04],
  ],
  solids: [['pole', post(pole, 0.2), 7.1]],
} satisfies PlacePlan
