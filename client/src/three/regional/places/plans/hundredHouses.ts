import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Hundred Houses, 51 Scotland Road. X follows the gable across the
// pavement, positive Z faces the street. The loop fence turns back along
// w879060160. Leave both the kerb and the diagonal entrance path clear.
export const origin: Vec2 = [1509.4, -1603.5]
export const yaw = Math.atan2(5.1, 8.8)
export const at = frameAt(origin, yaw)
export const west = [at(-6.49, -18.44), at(-6.49, 0.948)]
export const front = [at(-4.674, 1.472), at(11.167, 2.193)]
export const sign = [at(-4.586, 1.435), at(-3.262, 1.494)]
export const columns = [5.59, 9.855, 14.12, 18.385]
export const office = { from: 5.43, to: 18.56, out: 1.875 }
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [1492, -1625, 1521, -1597],
  walls: [
    ['west', west, 0.076, 1.033],
    ['front', front, 0.076, 1.033],
  ],
  solids: [
    [
      'entrance',
      plot(at(-office.out / 2, -(office.to + office.from) / 2), yaw, office.out, office.to - office.from),
      3.64,
    ],
    ['bay', plot(at(5.078, 0.335), yaw, 6.726, 0.67), 2.68],
    ...columns.map((v, i): Solid => ['column-' + i, post(at(-2.964, -v), 0.151), 2.671]),
    ...sign.map((p, i): Solid => ['sign-' + i, post(p, 0.06), 2.156]),
  ],
} satisfies PlacePlan
