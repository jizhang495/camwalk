import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// Common tangent between the two outer corners. Local +Z faces the road.
export const parking = [2099.9, 0, -2885.1, Math.atan2(28, 15.4)] as const
export const gateway = [2136.2, 0, -3057.3, Math.atan2(-76.2, -81.9)] as const
const c = Math.cos(gateway[3]),
  s = Math.sin(gateway[3])
function map(x: number, z: number): Vec2 {
  return [gateway[0] + x * c + z * s, gateway[2] - x * s + z * c]
}

// Centres from the two oblique views. Keep the wider central interval
// between the fourth and fifth blades for the path w969268246.
export const posts = [
  [36.419, -11.195, 0.299, 0.437],
  [41.185, -12.66, 0.298, 0.541],
  [46.054, -14.154, 0.28, 0.621],
  [50.492, -15.339, 0.173, 0.664],
  [56.665, -16.01, 0.049, 0.664],
  [61.402, -15.873, -0.08, 0.621],
  [65.931, -15.264, -0.205, 0.541],
  [70.483, -13.989, -0.3, 0.437],
]
export const marker = [25.43, 16.799, 0.178 - Math.PI / 2] as const
export const lights: Vec2[] = [
  [101.47, 28.58],
  [106.18, 22.553],
]
export const lamps: Vec2[] = [
  [3.838, 12.398],
  [15.413, 10.97],
  [27.942, 7.396],
  [43.243, 3.174],
  [68.657, 3.884],
  [87.798, 8.756],
  [96, 11.9],
]
export default {
  bounds: [2038, -3074, 2137, -2882],
  // Exact mapped centres replace the generic mature canopies. Estimate
  // heights and spreads from the staked row in the 2025 sign survey.
  trees: [
    [2113.7, -3060.3, 4.8, 2.9, 'Acer'],
    [2118.9, -3066.6, 4.7, 2.7, 'Acer'],
    [2124.4, -3075.4, 4.8, 2.9, 'Acer'],
    [2106.2, -3050.6, 3.45, 1.7, 'Acer'],
    [2102.2, -3045.2, 5.2, 3.05, 'Acer'],
    [2097.2, -3040.0, 4.5, 2.7, 'Acer'],
    [...map(66.52, 14.301), 4.67, 2.88, 'Acer'],
    [...map(73.213, 16.388), 5.11, 3.13, 'Acer'],
    [...map(80.161, 18.303), 4.78, 2.92, 'Acer'],
    [...map(87.785, 20.442), 5.19, 3.16, 'Acer'],
  ],
  solids: [
    ...posts.map(([x, z, yaw, w], i): [string, Quad, number] => [
      'blade-' + i,
      plot(map(x, z), gateway[3] + yaw, w, 1.524),
      18.16,
    ]),
    ['marker', plot(map(marker[0], marker[1]), gateway[3] + marker[2], 2.304, 0.192), 1.676],
    ...lights.map(([x, z], i): [string, Quad, number] => ['lantern-' + i, post(map(x, z), 0.204), 2.68]),
    ...lamps.map(([x, z], i): [string, Quad, number] => ['light-' + i, post(map(x, z), 0.135), 5.723]),
  ],
} satisfies PlacePlan
