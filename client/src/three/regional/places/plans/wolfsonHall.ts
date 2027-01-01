import type { Vec2 } from '../../../../geo'
import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { hallFront, recess } from '../../wolfsonHallPlan'

const leeFront = ruler([
  [-1058.5, 563.9],
  [-1060.8, 578.2],
])
type Urn = {
  at: Vec2
  yaw: number
  kind: 'court' | 'hall' | 'lee'
}
// Keep the paving beside both steps clear. Each collision covers the
// base of the pot, leaving the overhanging foliage clear of the walk.
export const urns: Urn[] = []
for (const s of [-1, 1]) {
  const { long: w, at, yaw } = hallFront
  urns.push(
    { at: at(w / 2 + s * (w / 2 - 0.375), -0.34), yaw: yaw(0), kind: 'court' },
    { at: at(w / 2 + s * 1.865, 0.193), yaw: yaw(0), kind: 'hall' },
    { at: leeFront.at(leeFront.long / 2 + s * 1.737, -1.039), yaw: leeFront.yaw(0), kind: 'lee' }
  )
}
// The original seat locations were estimates. Stephen Craven’s two views
// of 25 August 2025 show open lawn and seats against the aggregate panels.
// https://www.geograph.org.uk/photo/8138691
// https://www.geograph.org.uk/photo/8138675
export const seats = [3.273, hallFront.long - 3.273].map((x) => hallFront.at(x, 0.281 - recess))
export const yaw = hallFront.yaw(0)
export default {
  bounds: [-1139, 568, -1057, 613],
  solids: [
    ...seats.map((at, i): NonNullable<PlacePlan['solids']>[number] => [
      'seat' + i,
      boxAt(at, yaw, 1.533, 0.528),
      1.091,
    ]),
    ...urns.map(({ at, yaw, kind }, i): NonNullable<PlacePlan['solids']>[number] => {
      const size = kind === 'lee' ? 0.573 : 0.429
      return ['urn' + i, boxAt(at, yaw, size, size), kind === 'court' ? 1.43 : 0.812]
    }),
  ],
} satisfies PlacePlan
