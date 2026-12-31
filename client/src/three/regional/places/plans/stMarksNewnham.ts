import type { PlacePlan } from '../../places'
import { churchAt, pews } from '../../stMarksPlan'
import { plot } from '../../yardPlan'

// Separate, height-aware solids keep seating and fittings out of the
// building's tall wall rings. The aisle at the west end crosses the nave.
type Guard = NonNullable<PlacePlan['solids']>[number]
const guard = (id: string, x: number, z: number, w: number, d: number, h: number): Guard => [
  id,
  plot(churchAt(x, z), 0, w, d),
  h,
]
export default {
  bounds: [-647, 834, -619, 859],
  solids: [
    ...[-1, 1].flatMap((s): Guard[] => [
      guard('bank-' + s, (pews[0] + pews.at(-1)!) / 2, s * 1.89, pews.at(-1)! - pews[0] + 0.52, 2.21, 1.02),
      guard('choir-' + s, 6.65, s * 2.176, 3.16, 1.842, 1.08),
      guard('screen-' + s, 8.42, s * 1.956, 0.28, 2.2, 1.15),
    ]),
    guard('pulpit', 8.68, 2.44, 1.1, 1.13, 1.74),
    guard('organ', 6.52, 4.15, 3.64, 1.58, 5.71),
    guard('altar', 1.98, 0, 1.31, 1.78, 1.2),
    guard('font', 20.81, 2.44, 0.82, 0.82, 1.13),
    guard('stair', 20.93, -2.41, 1.12, 2.11, 2.71),
    guard('table', 22, -2.33, 0.72, 1.82, 0.84),
    guard('vestry-porch', 5.075, -11.44, 1.69, 2.28, 4.05),
  ],
} satisfies PlacePlan
