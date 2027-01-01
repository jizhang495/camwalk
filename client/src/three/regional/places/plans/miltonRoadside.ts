import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Citygate. U follows the Milton Road side, V runs towards the
// pedestrian way between the two blocks on Woodhead Drive.
const frame = frameAt([1630.4, -2368], Math.atan2(14.1, 14.8))
export const corner = (u: number, v: number) => frame(u, -v)
const f = corner
export const border = [
  f(0, -3.35),
  f(19.9, -3.29),
  f(23.5, -1.54),
  f(26.52, 5.48),
  f(27.94, 16.97),
  f(29.19, 39.72),
]

// Leave the mapped cycle crossover, both separate footways and
// Woodhead's kerb returns clear. Estimate the size of the planted
// pockets from the strips left between them. GCP, September 2024.
export const gardens = [
  [f(31.55, -2.6), f(31.68, 9.66)],
  [f(43.38, -2.85), f(42.69, 7.02)],
]

export default {
  bounds: [1619, -2421, 1667, -2363],
  walls: [['citygate-border', border, 0.752, 0.352]],
  trees: [
    [...f(31.66, 5.96), 5.62, 3.38],
    [...f(43.05, 2.34), 5.12, 3.24],
  ],
} satisfies PlacePlan
