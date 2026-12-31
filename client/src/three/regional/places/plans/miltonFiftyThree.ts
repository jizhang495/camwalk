import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, offset, type Yard } from '../../yardPlan'

// 53 Milton Road, w166075653. The shared street study owns the paths,
// fences and rail. Leave the path at x=4.57 m and its front opening clear.
const front: Vec2[] = [
  [668.7, -1467],
  [674.3, -1471.6],
]
export const at = (x: number, d: number) => offset(front, x, -d)
export const garden = {
  shrubs: [
    [...at(0.584, -1.921), 0.885, '#688340'],
    [...at(1.567, -1.739), 0.697, '#879f4f'],
    [...at(2.691, -1.958), 0.853, '#916456'],
    [...at(3.253, -2.367), 1.239, '#859437'],
    [...at(3.093, -3.415), 1.013, '#607238'],
    [...at(1.765, -3.089), 0.965, '#586e33'],
    [...at(0.598, -3.178), 1.419, '#54713e'],
    [...at(2.178, -4.163), 1.139, '#789448'],
    [...at(1.011, -4.871), 1.267, '#718638'],
    [...at(2.376, -5.638), 1.197, '#697b32'],
    [...at(3.24, -6.279), 0.832, '#a08265'],
    [...at(1.308, -6.266), 1.136, '#526243'],
    [...at(8.237, 1.581), 2.417, '#71874b'],
    [...at(9.117, 1.977), 2.728, '#5d793a'],
  ],
} satisfies Yard

export default {
  bounds: [669, -1480, 682, -1462],
  // EA TL4555 first returns over the shrubs behind the side gate.
  trees: [[...at(9.631, 4.635), 4.839, 3.867]],
  solids: bushes(garden),
} satisfies PlacePlan
