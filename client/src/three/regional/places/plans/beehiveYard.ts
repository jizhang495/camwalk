import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

/** Behind the southern shops as far as the service road, and the strip beside the east end of B&M. */
export const yards: Vec2[][] = [
  [[1769.6, -26.3], [1859.9, -58.6], [1863, -56.8], [1746.6, -9.6], [1736.5, -13], [1733, -28.6], [1762.9, -38.6], [1760.9, -44.4], [1765.8, -46.1]], // prettier-ignore
  [[1844.6, -100.7], [1859.5, -58.8], [1863, -56.8], [1867.6, -65.4], [1856.4, -94.4], [1853.4, -98.6]], // prettier-ignore
]
/** Wheeled containers and cages along the rear wall: place, direction and paint. */
export const containers: [Vec2, yaw: number, tint: string][] = [
  [[1781.5, -28.9], 0.344, '#2e5f45'],
  [[1783.6, -29.7], 0.344, '#2e5f45'],
  [[1786.4, -30.6], 0.36, '#454b52'],
  [[1806.5, -37.8], 0.344, '#2d4f7c'],
  [[1808.7, -38.6], 0.33, '#454b52'],
  [[1838.4, -49.3], 0.344, '#2e5f45'],
  [[1840.5, -50.1], 0.35, '#7a3a2c'],
]
export const size = { wide: 1.36, deep: 1.05, high: 1.35 }

export default {
  bounds: [1733, -101, 1868, -9],
  solids: containers.map(([[x, z], yaw], i) => {
    const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
    const at = (u: number, v: number): Vec2 => [x + (u * size.wide * c) / 2 + (v * size.deep * s) / 2, z - (u * size.wide * s) / 2 + (v * size.deep * c) / 2]
    return ['container-' + i, [at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)], size.high]
  }),
} satisfies PlacePlan
