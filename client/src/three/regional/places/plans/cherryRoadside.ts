import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D06 B765 and B767. Distances east along Cherry Hinton Road and south
// towards the shop fronts, from the crossroads at Blinco Grove.
export const yaw = -Math.atan2(16.6, 69.04)
export const at = frameAt([1989.8, 1810.8], yaw)

// Leave the hotel entrance open and keep the lane on its west side clear.
export const walls = [
  [at(-28.81, 13.96), at(-28.81, 8.92), at(-20.04, 8.92)],
  [at(-17.39, 8.92), at(-8.18, 8.92), at(-8.18, 14.05)],
]
export const pots = [at(-19.97, 12.23), at(-16.97, 12.23)]
export const palm = at(-21.56, 9.93)
const pubTree = at(13.26, 9.47)
export const standard = at(-26.71, 9.14)
export const innSign = at(6.24, 9.82)
export const rail = [
  [at(5.61, 13.5), at(5.61, 8.94), at(8.91, 8.94)],
  [at(10.64, 8.94), at(13.69, 8.94)],
  [at(15.36, 8.94), at(18.63, 8.94), at(18.63, 13.59)],
]

// The two openings lead to the recessed doors between the three projecting
// bays of The Rock. The covered benches stand in the front row.
export const tables: [centre: Vec2, parasol: boolean][] = [
  [at(7.63, 9.99), true],
  [at(7.63, 11.97), false],
  [at(11.94, 9.99), true],
  [at(12.12, 11.97), false],
  [at(16.47, 9.99), true],
  [at(16.92, 11.97), false],
]
export const hotelTable = at(-24, 10.55)
export const postBox = at(38.72, 7.88)
// Two views in 2022 and 2024 show the same stands and a changing mix of
// occupied bays. Leave a clear run along the shops behind the parking.
export const cars = [
  { centre: at(26.82, 8.96), yaw: yaw + 0.025, scale: 0.91, height: 1, paint: 3 },
  { centre: at(30.97, 8.99), yaw: yaw + Math.PI, scale: 0.87, height: 0.95, paint: 1 },
  { centre: at(35.35, 8.83), yaw: yaw - 0.036, scale: 0.92, height: 1.09, paint: 6 },
]
export const racks: [at: Vec2, bikes: number][] = [
  [at(40.92, 8.17), 0],
  [at(40.92, 9.21), 0],
  [at(40.92, 10.25), 1],
  [at(42.98, 8.17), 0],
  [at(42.98, 9.21), 1],
  [at(42.98, 10.25), 2],
]
export const pins = [at(29.05, 11.43), at(32.39, 11.43), at(35.96, 11.43)]

type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [1956, 1803, 2043, 1839],
  trees: [[...pubTree, 7.86, 7.41]],
  walls: [
    ...walls.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['hotel-' + i, line, 0.23, 1.19]),
    ...rail.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rock-' + i, line, 0.08, 1]),
  ],
  solids: [
    ['palm', plot(palm, yaw, 0.49, 0.49), 4.84],
    ['standard', plot(standard, yaw, 0.09, 0.09), 2.46],
    ['inn-sign', plot(innSign, yaw, 0.21, 0.35), 4.85],
    ['pillar-box', plot(postBox, yaw, 0.51, 0.51), 1.42],
    ['terrace', plot(hotelTable, yaw, 1.71, 1.41), 2.48],
    ...[7.3, 12.13, 16.96].map(
      (e, i): Solid => ['bay-' + i, plot(at(e, 13.64 + 0.06 * i), yaw, 3.24, 0.74), 5.78]
    ),
    ...pots.map((p, i): Solid => ['urn-' + i, plot(p, yaw, 0.57, 0.57), 2.1]),
    ...tables.map(([p, shade], i): Solid => ['table-' + i, plot(p, yaw, 1.71, 1.41), shade ? 2.46 : 0.76]),
    ...cars.map(
      (car, i): Solid => ['car-' + i, plot(car.centre, car.yaw, 1.78, 4.42 * car.scale), 1.52 * car.height]
    ),
    ...racks.map(
      ([p, bikes], i): Solid => [
        'stand-' + i,
        plot(p, yaw, bikes ? 1.82 : 0.79, bikes ? 0.61 : 0.06),
        bikes ? 1.17 : 0.78,
      ]
    ),
    ...pins.map((p, i): Solid => ['pin-' + i, plot(p, yaw, 0.1, 0.1), 0.92]),
  ],
} satisfies PlacePlan
