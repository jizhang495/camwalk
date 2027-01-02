import type { Vec2 } from '../../../../geo'
import { boxAt, solids, type ParkedCar } from '../../laidStreet'
import type { PlacePlan } from '../../places'

export const estateYaw = Math.atan2(41.7, 35.7)
export const den = (x: number, z: number): Vec2 => [
  2095.9 + x * Math.cos(estateYaw) + z * Math.sin(estateYaw),
  -2778.3 - x * Math.sin(estateYaw) + z * Math.cos(estateYaw),
]
export const turn = Math.atan2(26.8, 18.3)
export const vw = (x: number, z: number): Vec2 => [
  2044.8 + x * Math.cos(turn) + z * Math.sin(turn),
  -2832.6 - x * Math.sin(turn) + z * Math.cos(turn),
]

// Continue the metal parapet past the Dencora offices. Keep both cycleways.
export const rail: Vec2[] = [[2073.612, -2787.751], den(42.3, -22.94), den(48.18, -23.21)]
export const gym = den(44.59, -21.34)
export const offices = den(40.38, -21.31)
export const post = den(36.63, -21.42)
export const fence = [vw(42.57, 3.12), vw(42.43, 24.51), vw(41.68, 29.94)]
export const columns = [vw(36.97, 19.01), vw(43.95, 5.04)]
export const bushes = [vw(44.42, 4.35), vw(43.01, -12.38), vw(41.46, -29.41)]
export const cars: ParkedCar[] = [
  { at: den(21.1, -10.99), yaw: estateYaw + Math.PI / 2, paint: 0 },
  { at: den(23.72, -11.09), yaw: estateYaw - Math.PI / 2, paint: 6 },
  { at: den(16.05, -11.21), yaw: estateYaw + Math.PI / 2, paint: 2, body: 'estate' },
  ...[2, 3, 6, 1, 6, 0, 2, 6].map(
    (paint, i): ParkedCar => ({
      at: vw(39.43, 4.64 + i * 3.182),
      yaw: turn + (i === 1 ? Math.PI : 0),
      paint,
      body: i % 3 === 1 ? 'estate' : i === 2 ? 'saloon' : 'hatch',
    })
  ),
  { at: vw(11.16, 9.24), yaw: turn + Math.PI / 2, paint: 3 },
  { at: vw(13.83, 9.28), yaw: turn - Math.PI / 2, paint: 4 },
]
export default {
  homes: ['w1472134140', 'w860342655'],
  bounds: [2041, -2892, 2133, -2775],
  walls: [
    ['rail', rail, 0.16, 1.14],
    ['fence', fence, 0.144, 0.56],
    ['bushes', bushes, 1.7, 1.71],
  ],
  solids: [
    ['fitness', boxAt(gym, estateYaw, 1.93, 0.112), 3.34],
    ['let', boxAt(offices, estateYaw, 1.14, 0.123), 3.21],
    ...solids.posts('post', [post], 0.098, 5.62),
    ...solids.posts('column', columns, 0.136, 7.29),
    ...solids.cars(cars),
  ],
} satisfies PlacePlan
