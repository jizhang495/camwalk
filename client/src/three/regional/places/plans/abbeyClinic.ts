import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, plot, type Quad, type Yard } from '../../yardPlan'

// Clinic w720861783, looking from customer car park w126619755.
// The only work on this side of Pool Way is within the small apron.
// The overflow parking to the west is outside this study.
export const yaw = Math.atan2(0.2, 11.5)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (u: number, z: number): Vec2 => [2610 + c * u + s * z, -623.4 - s * u + c * z]
export const projection = 0.461
export const posts = [-0.013, 2.191, 4.433, 6.754, 9.322]

// A broadleaf to the left and a close line of conifers to the right.
// Approximate crown heights from the 1 m EA composite. Species unknown.
const trees: NonNullable<PlacePlan['trees']> = [
  [...at(-1.55, 1.56), 10.15, 10.79],
  [...at(13.56, -6.75), 7.35, 4.71, 'Cupressus'],
  [...at(13.78, -3.42), 8.12, 5.12, 'Cupressus'],
  [...at(14.07, 0.01), 8.4, 5.82, 'Cupressus'],
  [...at(14.76, 3.62), 7.97, 5.64, 'Cupressus'],
]
export const shrubs: NonNullable<Yard['shrubs']> = [
  [...at(-3.61, -2.27), 2.37, '#45592d'],
  [...at(-2.24, -2.12), 1.91, '#53642e'],
  [...at(-1.09, -2.33), 1.68, '#4b572e'],
  [...at(-3.55, -0.19), 2.12, '#526432'],
  [...at(13.06, 0.82), 2.74, '#34492a'],
  [...at(13.37, 2.33), 2.18, '#344518'],
  [...at(-3.29, 2.13), 1.64, '#47602d'],
  [...at(-3.17, 3.48), 1.38, '#4b6839'],
  [...at(-2.39, 4.64), 1.23, '#55753d'],
  [...at(-1.09, 4.84), 0.783, '#658343'],
]
export default {
  bounds: [2604, -628, 2625, -609],
  trees,
  solids: [
    ...bushes({ shrubs }),
    ['gate', plot(at(8.818, 0.135), yaw, 0.989, 0.27), 1.935],
    ...posts.map((u, i): [string, Quad, number] => [
      'post-' + i,
      plot(at(u, projection), yaw, 0.083, 0.086),
      2.01,
    ]),
  ],
} satisfies PlacePlan
