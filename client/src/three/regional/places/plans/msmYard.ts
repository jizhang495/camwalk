import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres east of and south along w445049321, from the end of the
// entrance link w164365669. The western and eastern aisles are at
// -22 and +18.3 m. The cross aisle is 31 m from the entrance.
export const yaw = -Math.atan2(3.5, 31.1)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const yard = (u: number, v: number): Vec2 => [-2221.1 + c * u + s * v, -657.3 - s * u + c * v]

type Solid = NonNullable<PlacePlan['solids']>[number]
const block = (u: number, v: number, w: number, d: number): Solid[1] => [
  yard(u - w / 2, v - d / 2),
  yard(u - w / 2, v + d / 2),
  yard(u + w / 2, v + d / 2),
  yard(u + w / 2, v - d / 2),
]

// Occupancy is illustrative. Leave the middle of each aisle and the
// approach to the steps w783141096 free, including at the ends of rows.
export const cars: [u: number, v: number, paint: number, direction: number, scale: number][] = [
  [9.4, 14.2, 4, -1, 1.02],
  [9.4, 16.7, 0, 1, 0.94],
  [9.4, 19.2, 7, -1, 1],
  [-5.25, 9.2, 2, -1, 0.94],
  [-5.05, 16.7, 5, 1, 1.01],
  [-5.05, 19.2, 0, -1, 0.92],
  [-5.05, 21.7, 1, -1, 1.04],
  [-5.05, 24.2, 3, 1, 0.96],
  [-15.6, 21.7, 6, 1, 1],
  [-15.6, 26.7, 0, -1, 0.96],
]
export const lamps: Vec2[] = [
  [-10.3, 15.4],
  [-7.95, 28.2],
  [2.9, 27.8],
]
export const gate = [-3.65, 3.65]
export const planters = [
  [yard(-20, 35.3), yard(16.1, 35.8)],
  [yard(20.4, 35.86), yard(25.5, 35.93)],
]

export default {
  bounds: [-2260, -664, -2193, -612],
  trees: [
    [...yard(10.75, 4.4), 4.95, 2.25, 'Carpinus'],
    [...yard(10.75, 25.9), 4.2, 2.6],
    [...yard(-10.3, 12.5), 5.6, 3.7],
    [...yard(-10.3, 18.8), 4.7, 4.1],
    [...yard(-10.3, 25.6), 5.5, 4.2],
    [...yard(-5.8, 27.8), 4.6, 2.6],
    [...yard(-3.1, 28.3), 4.1, 3.7],
  ],
  walls: planters.map((line, i): [string, Vec2[], number, number] => ['planter-' + i, line, 1.32, 1.85]),
  solids: [
    ...cars.map(([u, v, , , scale], i): Solid => ['car-' + i, block(u, v, 4.4 * scale, 1.81), 1.46]),
    ...lamps.map(([u, v], i): Solid => ['lamp-' + i, block(u, v, 0.2, 0.2), 5.8]),
    ...gate.map((u, i): Solid => ['gate-' + i, block(u, 7.6, 0.36, 0.42), 4.4]),
    ...gate.map((u, i): Solid => ['rail-' + i, block(u, 5.6, 0.1, 3.3), 0.48]),
    ...gate.map((u, i): Solid => ['reader-' + i, block(u, 6.23, 0.19, 0.22), 1.19]),
  ],
} satisfies PlacePlan
