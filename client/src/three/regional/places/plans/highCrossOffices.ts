import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Metres along the east face of Atlas from the south gable, then out into the yard.
const yaw = Math.atan2(25.5, 6.8)
export const yard = frameAt([-2595.9, -724], yaw)
export const vanYaw = yaw + Math.PI / 2
export const vans = [yard(21.1, 3.71), yard(25.97, 3.93)]

export default {
  homes: ['r2192009', 'w1187640412', 'w1187640413', 'w164348291', 'w164348234', 'w164348353'],
  bounds: [-2604, -762, -2551, -703],
  // EA first returns above the southern side of w1215537439 range from
  // 4 to 9 m. Leave room under the canopy on the way to the concrete path.
  trees: [
    // A separate 6.7 m crown at the bend sits between the path and the annex.
    [...yard(-5.72, -2.62), 6.65, 5.05],
    [...yard(-9.6, 1.6), 6.8, 6.7],
    [...yard(-7.96, 8.7), 9.1, 8.9],
    [...yard(-8.21, 15.2), 7.3, 8.6],
    [...yard(-7.72, 21.2), 7.8, 8.65],
    [...yard(-7.62, 27.1), 8.4, 8.5],
    [...yard(-7.5, 30.5), 5.4, 5.8],
  ],
  walls: [
    ['wood', [yard(-7.63, 32.3), yard(-7.94, 16), yard(-8.43, 2.5)], 2.3, 3.21],
    ['brambles', [yard(-2.91, 1.3), yard(-2.67, 10), yard(-2.86, 19), yard(-2.64, 27.5)], 1.81, 0.86],
    ['north', [yard(27.55, -2.9), yard(28.42, 0.43), yard(28.61, 6.65)], 1.82, 3.58],
  ],
  solids: vans.map((at, i) => ['van-' + i, boxAt(at, vanYaw, 4.89, 1.94), 2]),
} satisfies PlacePlan
