import type { Vec2 } from '../../../../geo'
import { boxAt, solids, type ParkedCar } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Unit 1 at Trinity Hall Farm and the Škoda sales floor opposite. Both
// origins are the western ends of the respective Milton Road elevations.
export const yaw = Math.atan2(19.3, 16.5)
export const unit = (x: number, z: number): Vec2 => [
  2064.1 + x * Math.cos(yaw) + z * Math.sin(yaw),
  -2762.9 - x * Math.sin(yaw) + z * Math.cos(yaw),
]
export const angle = Math.atan2(14.5, 11.7)
export const sales = (x: number, z: number): Vec2 => [
  2035.2 + x * Math.cos(angle) + z * Math.sin(angle),
  -2786 - x * Math.sin(angle) + z * Math.cos(angle),
]

// Return the brick wall along the surveyed footpath into the yard.
export const corner = [unit(4.2, -3.29), unit(-6.07, -3.34), unit(-5.98, -2.83), unit(-2.84, 1.34)]
export const ivy = [unit(-2.05, -1.42), unit(0.5, -1.44), unit(3.1, -1.23), unit(5.9, -1.29)]
export const name = unit(-3.78, -2.54)
export const bank = [unit(-4.17, -8.11), unit(1.83, -8.19), unit(4.19, -8.25)]
export const parapet = [unit(3.42, -9.31), unit(25.2, -9.03)]
export const sign = sales(14.32, 11.33)
export const lamp = sales(9.22, 16.72)
export const flags = [sales(-1.72, 11.11), sales(7.18, 11.13), sales(16.94, 11.47)]
export const bollards = Array.from({ length: 10 }, (_, i) => sales(-2.7 + i * 1.79, 10.98))
export const cars: ParkedCar[] = [6, 1, 3, 6, 4, 2, 6].map((paint, i) => ({
  at: sales(-1.52 + i * 2.57, 8.15),
  yaw: angle - Math.PI / 2 - 0.043,
  paint,
  body: i === 1 || i === 6 ? 'estate' : i === 3 ? 'saloon' : 'hatch',
}))

export default {
  homes: ['w128399155', 'w135661308'],
  bounds: [2027, -2805, 2096, -2745],
  walls: [
    ['estate', corner, 0.28, 0.93],
    ['ivy', ivy, 1.64, 2.41],
    ['bank', bank, 1.27, 0.79],
    ['parapet', parapet, 0.14, 1.02],
  ],
  solids: [
    ['name', boxAt(name, yaw, 4.14, 0.116), 2.31],
    ['sign', boxAt(sign, angle, 1.48, 0.27), 4.31],
    ...solids.cars(cars),
    ...solids.posts('lamp', [lamp], 0.151, 8.92),
    ...solids.posts('flag', flags, 0.06, 5.19),
    ...solids.posts('bollard', bollards, 0.079, 0.69),
  ],
} satisfies PlacePlan
