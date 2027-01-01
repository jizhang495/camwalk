import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { carSolids } from '../../sturtonEdges'
import { plot } from '../../yardPlan'

// Positive local Z points out from each frontage. Keep the complete
// w119245523 drive and w141699667 footway free along their mapped lines.
export const hotelYaw = Math.atan2(33.7, 22.7)
export const hotel = frameAt([-1648.4, -1982.9], hotelYaw)
export const streetYaw = Math.atan2(9.1, -9.9)
export const street = frameAt([-1611.1, -2036.2], streetYaw)

export const ramp = [41.435, 43.205]
export const ropes = [
  [street(-3.48, 0.237), street(-3.48, 3.817), street(-2.202, 4.899), street(0.46, 4.899)],
  [street(1.85, 4.899), street(14.261, 4.899)],
]
export const benches = [1.868, 5.419, 8.564, 11.747].map((x) => street(x, 3.006))
export const hedgeLine = [hotel(58.71, 13.785), hotel(63.287, 13.852)]
export const sign = hotel(51.684, 12.838)
const walls: NonNullable<PlacePlan['walls']> = [
  ['scroll', [street(-3.57, -0.13), street(0, -0.13)], 0.258, 2.109],
  ['hedge', hedgeLine, 0.716, 2.113],
]
ramp.forEach((x, i) => walls.push(['ramp-' + i, [hotel(x, -1.76), hotel(x, 3.431)], 0.153, 1.134]))
ropes.forEach((r, i) => walls.push(['rope-' + i, r, 0.122, 0.816]))

// Crosswise bays, as seen from both ends of the hotel. Keep the ones
// flanking the ramp and the former restaurant entrance unoccupied.
export const cars = [
  [3.8, 2],
  [8.96, 6],
  [11.54, 4],
  [19.28, 1],
  [49.76, 3],
].map(([x, paint], i) => ({
  centre: hotel(x, 2.398),
  along: [Math.sin(hotelYaw), Math.cos(hotelYaw)] as Vec2,
  yaw: hotelYaw + (i % 2 ? Math.PI : 0),
  paint,
  scale: 0.883,
  height: paint % 2 ? 1.028 : 0.981,
}))
const solids: NonNullable<PlacePlan['solids']> = [
  ['step', plot(hotel(-0.806, -6.732), hotelYaw, 1.562, 5.702), 3.16],
  ['hotel-link', plot(hotel(42.307, -2.987), hotelYaw, 3.393, 2.273), 4.091],
  ['gate-return', plot(street(14.79, -3.493), streetYaw, 2.697, 7.045), 3.056],
  ['direction', plot(sign, hotelYaw + Math.PI / 2, 1.727, 0.157), 1.676],
  ...carSolids(cars),
]
for (const [i, x] of [5.53, 11.14].entries())
  solids.push(['bay-' + i, plot(street(x, 0.458), streetYaw, 1.924, 0.933), 2.446])
benches.forEach((at, i) => solids.push(['table-' + i, plot(at, streetYaw, 2.44, 1.68), 0.778]))

export default {
  bounds: [-1661, -2053, -1599, -1970],
  walls,
  solids,
  // Canopy on the outer parking island. The EA composite puts the
  // larger crowns near 10 m. The trunks stand clear of both drives.
  trees: [
    [...hotel(19.7, 12.73), 10.25, 7.01],
    [...hotel(24.84, 13.28), 8.43, 5.86],
  ],
} satisfies PlacePlan
