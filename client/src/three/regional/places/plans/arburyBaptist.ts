import type { Vec2 } from '../../../../geo'
import { solids, type ParkedCar } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Aligned to the rear wall of w129889892. The origin is corner 8.
// Shorten the western bay of the low link to leave w302573259 clear.
export const yaw = Math.atan2(-17.6, 15)
export const court = (u: number, v: number): Vec2 => [
  1096.3 + u * Math.cos(yaw) + v * Math.sin(yaw),
  -1970.9 - u * Math.sin(yaw) + v * Math.cos(yaw),
]
export const link = { l: -7.764, r: 0.293, a: -6.431, b: -4.456, z: -1.962, back: -5.083 }
export const openingX = (link.a + link.b) / 2
export const cars: ParkedCar[] = [
  { at: court(-0.92, 2.391), yaw, paint: 4 },
  { at: court(3.036, 9.201), yaw: yaw - 0.126, paint: 6 },
  { at: court(9.653, 6.713), yaw: yaw - 0.147, paint: 0 },
]
export const racks = [-7.028, -8.497, -9.966, -11.435].map((z) => court(-7.259, z))
const wing = (left: number, right: number) =>
  plot(court((left + right) / 2, (link.z + link.back) / 2), yaw, right - left, link.z - link.back)
export default {
  bounds: [1081, -1988, 1110, -1950],
  // Approximate centre of the evergreen in the Trust view. The EA crown
  // reaches 9.7 m. Its spread and species are less certain.
  trees: [[1095.57, -1985.23, 9.68, 8.72]],
  solids: [
    ['west', wing(link.l, link.a), 2.961],
    ['east', wing(link.b, link.r), 2.961],
    ...solids.cars(cars),
    ...racks.map((at, i): [string, ReturnType<typeof plot>, number] => [
      'stand-' + i,
      plot(at, yaw, i % 2 ? 0.789 : 1.848, i % 2 ? 0.109 : 0.458),
      i % 2 ? 0.81 : 1.133,
    ]),
  ],
} satisfies PlacePlan
