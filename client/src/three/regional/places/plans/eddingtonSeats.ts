import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Market Square, w501347148. Keith Edkins, 9 September 2017.
// https://www.geograph.org.uk/photo/5530848
// Estimate the feet from the view along the shopfront, in the same east
// and north axes as marketEntrance. Keep the link w1453304719 clear.
export const yaw = Math.atan2(1.9, 38.8)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
const at = (east: number, north: number): Vec2 => [
  -2028.3 + c * east - s * north,
  -1576.6 - s * east - c * north,
]

function bench([x, z]: Vec2, [u, v]: Vec2) {
  const centre: Vec2 = [(x + u) / 2, (z + v) / 2]
  const length = Math.hypot(u - x, z - v)
  return { centre, angle: Math.atan2(z - v, u - x), length, back: length * 0.56 }
}

export const benches = [
  bench(at(7.12, 3.42), at(1.36, 9.28)),
  bench(at(4.04, 11.25), at(6.76, 12.2)),
  bench(at(-5.15, 6.8), at(-3.37, 9)),
]
export const basket = at(3.59, 11.09)
export const bollard = at(3.04, 1.58)

const solids: NonNullable<PlacePlan['solids']> = [
  ['basket', plot(basket, yaw, 0.47, 0.47), 0.61],
  ['bollard', plot(bollard, yaw, 0.29, 0.29), 0.93],
]
for (const [i, { centre, angle, length, back }] of benches.entries()) {
  // The spine occupies only the middle section of the outer edge.
  const spine: Vec2 = [centre[0] + 0.236 * Math.sin(angle), centre[1] + 0.236 * Math.cos(angle)]
  solids.push(['seat-' + i, plot(centre, angle, length, 0.75), 0.41])
  solids.push(['back-' + i, plot(spine, angle, back, 0.18), 0.89])
}

export default { bounds: [-2041, -1591, -2020, -1577], solids } satisfies PlacePlan
