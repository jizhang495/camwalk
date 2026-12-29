import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, post } from '../../yardPlan'

// Car Park 2 by Civil Engineering, looking north from The Green. Hugh Venables,
// 4 March 2024, https://www.geograph.org.uk/photo/7723378 (CC BY-SA 2.0).
// Measure northwards from w4195855, then restart at the turn into w502369625.
const junction: Vec2 = [-1614.9, -668.8],
  bend: Vec2 = [-1613.2, -679.9],
  north: Vec2 = [-1605.7, -711.6]
export const exit = (s: number, r: number) => offset([junction, bend], s, r)
export const bay = (s: number, r: number) => offset([bend, north], s, r)
export const yaw = -Math.atan2(1.7, 11.1)

// Estimated raised arms. Keep 1.55 m between the island and cycle kerb,
// with the whole island west of the mapped centreline of the vehicle exit.
export const gate = -0.66,
  pylon = exit(6.85, -2.85),
  reader = exit(7.44, -2.54),
  notice = exit(7.46, 5.37),
  reflector = exit(7.55, 4.62),
  light = bay(6, 9.85)

// Illustrative occupancy. Leave room at the north end for w364032834.
export const first = 1.1,
  pitch = 2.5
export const cars = [4, 0, 6, 1, 2].map((paint, i) => {
  const s = first + (i + 0.5) * pitch
  return parked(bay(s, 6.65), bay(s, i < 2 ? 10 : 3), paint, 1 - (i % 3) * 0.05)
})
export const last = first + cars.length * pitch

export default {
  bounds: [-1626, -695, -1598, -666],
  ways: ['w242601994'],
  // EA LiDAR 11 Dec 2019. Three clusters behind the bays with first/last
  // gaps of 5.40, 3.59 and 1.53 m. The trunks and crown widths are estimates.
  trees: [
    [-1603.69, -679.14, 5.4, 4.2],
    [-1601.48, -685.95, 4.34, 3.65],
    [-1600.37, -690.05, 3.03, 2.6],
  ],
  walls: [
    [
      'west',
      [exit(11.85, -9), exit(11.2, -6.2), exit(10.7, -4.45), exit(11.5, -3.72), bay(10.6, -3.82)],
      1.25,
      1.34,
    ],
    ['shrubs', [exit(8.86, -7.45), exit(8.24, -5.52), exit(8.9, -3.65)], 1.55, 1.07],
    ['east', [exit(10.55, 5.35), exit(8.8, 7.42), exit(8.48, 9.4), exit(8.4, 11.55)], 1.64, 1.02],
    ['row', [bay(1.5, 10.55), bay(last, 10.55)], 0.95, 1.46],
  ],
  solids: [
    ['sign', plot(pylon, yaw, 0.49, 0.18), 2.84],
    ['reader', plot(reader, yaw, 0.15, 0.17), 0.6],
    ['island', plot(exit(8.82, gate), yaw, 0.48, 4), 0.1],
    ['front', plot(exit(7.14, gate), yaw, 0.28, 0.34), 5.4],
    ['rear', plot(exit(10.5, gate), yaw, 0.28, 0.34), 5.7],
    ['exit', plot(notice, -0.55, 0.5, 0.09), 0.84],
    ['reflector', post(reflector, 0.065), 0.78],
    ['lamp', post(light, 0.12), 4.4],
    ...guards({ cars }).solids,
  ],
} satisfies PlacePlan
