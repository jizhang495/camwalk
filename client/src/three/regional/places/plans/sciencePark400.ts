import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

export const office400 = [1429.5, 0, -3464.5, Math.atan2(-22.9, 35.4)] as const
const yaw = office400[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [office400[0] + x * c + z * s, office400[2] - x * s + z * c]
}

// In the 2022 view the paired globes stand behind shrubs on the narrow
// islands. The drive through the middle is w53015738.
export const lights = [14.818, 31.793]
export const lane = 14.771
export const bollards = [1.926, 12.017, 23.725, 34.743, 41.256]
export const beds = [
  [10.792, 18.757, lane, 1.438],
  [26.259, 34.821, lane, 1.438],
  [2.764, 10.026, 0.941, 1.304],
  [14.085, 19.408, 0.934, 1.268],
  [36.222, 40.371, 1.076, 1.491],
]

export default {
  bounds: [1412, -3483, 1466, -3409],
  solids: [
    ...lights.map((x, i): [string, Quad, number] => ['lamp-' + i, post(map(x, lane), 0.163), 5.997]),
    ...bollards.map((x, i): [string, Quad, number] => ['post-' + i, post(map(x, 2.134), 0.166), 0.955]),
    ...beds.map(([l, r, z, w], i): [string, Quad, number] => [
      'bed-' + i,
      plot(map((l + r) / 2, z), yaw, r - l, w),
      0.969,
    ]),
  ],
} satisfies PlacePlan
