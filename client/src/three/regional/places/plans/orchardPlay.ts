import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'
import { turf, width, depth } from './orchardParkSports'

// D11 B013, Ring Fort Road play park w206293321. Its private tag differs
// from the council's free-access listing. Both the aerial and the Tom
// Huang photograph of 28 October 2025 show the same four play circles
// between the pavilion car park and the school hedge.
// https://www.orchardpark.gov.uk/sports-facilities/
// https://www.orchardpark.gov.uk/our-community/play-parks/
// Retain the public approaches from w1355392697. The line separating
// the school and the w594643454 wildflower bank stays closed.
export const boundary: Vec2[] = [
  [-109.39, -3379.28],
  [-104.63, -3378.67],
  [-93.89, -3364.38],
  [-105.76, -3358.24],
  [-119.44, -3351.55],
  [-132.48, -3344.41],
  [-141.43, -3339.89],
  turf(width, depth),
]
export const rails: Vec2[][] = [
  [turf(width, 0), [-134.23, -3375.89], [-131.45, -3376.84]],
  [
    [-129.28, -3377.46],
    [-125.36, -3378.36],
    [-122.32, -3375.49],
    [-118.76, -3374.71],
    [-113.23, -3376.02],
  ],
  [[-111.34, -3376.89], boundary[0]],
]
export const lamps: Vec2[] = [
  [-134.83, -3366.13],
  [-115.76, -3356.31],
  [-143.21, -3346.33],
  [-105.04, -3369.14],
]
export const benches: [Vec2, number][] = [
  [[-133.77, -3370.67], 1.424],
  [[-102.67, -3364.3], -1.749],
  [[-140.61, -3347.24], 2.771],
]

// Positions estimated by projecting the four edges of each circle
// in the pavilion aerial. Heights checked against the nearer columns.
export const flower: Vec2 = [-137.53, -3353.13],
  dots: Vec2 = [-126.2, -3359.22],
  sun: Vec2 = [-127.04, -3371.61],
  star: Vec2 = [-112.75, -3366.55]
export const slide: Vec2 = [-127.88, -3374.23],
  slideYaw = 1.015
export const seesaw: Vec2 = [-126.57, -3369.34],
  spring: Vec2 = [-124.19, -3372.99]
export const spin: Vec2 = [-127.64, -3361.73],
  arch: Vec2 = [-123.66, -3359.62],
  rock: Vec2 = [-127.54, -3357.09]
export const pyramid: Vec2 = [-112.23, -3369.99],
  web: Vec2 = [-113.48, -3364.7]
export const postYaw = -1.17
export const climber: Vec2 = [-139.8, -3353.24],
  rear: Vec2 = [-135.65, -3352.72]
const frontAt = frameAt(climber, postYaw),
  rearAt = frameAt(rear, postYaw)
export const bars = [
  [-0.963, 0.262, 2.344],
  [1.025, -0.379, 2.632],
  [-0.286, -0.957, 2.185],
  [0.387, 0.819, 2.497],
]
export const brace = [rearAt(0.05, -1.957), rearAt(2.148, -1.967)]
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [-154, -3381, -92, -3338],
  walls: [
    ['school', boundary, 1.48, 2.254],
    ...rails.map((line, i): [string, Vec2[], number, number] => ['rails-' + i, line, 0.077, 1.052]),
    ['frame', brace, 0.134, 2.39],
  ],
  solids: [
    ...lamps.map((p, i): Solid => ['light-' + i, post(p, 0.139), 5.04]),
    ...benches.map(([p, a], i): Solid => ['bench-' + i, plot(p, a, 2.269, 0.523), 0.895]),
    ...bars.map(([u, v, h], i): Solid => ['bar-' + i, post(frontAt(u, v), 0.061), h]),
    ['front', post(climber, 0.503), 2.77],
    ['rear', post(rear, 0.514), 3.19],
    ['slide', plot(slide, slideYaw, 1.04, 3.451), 1.861],
    ['seesaw', plot(seesaw, postYaw, 0.5, 3.21), 0.767],
    ['spring', post(spring, 0.667), 0.523],
    ['spinner', post(spin, 0.372), 1.266],
    ['arch', plot(arch, postYaw, 1.746, 0.903), 1.488],
    ['rocker', plot(rock, postYaw, 0.998, 0.876), 1.913],
    ['cone', post(pyramid, 2.236), 2.686],
    ['net', plot(web, postYaw, 5.736, 2.04), 1.892],
  ],
  trees: [
    [-131.44, -3365.18, 6.51, 2.521],
    [-134.2, -3360.18, 7.78, 3.439],
    [-122.31, -3352.36, 7.254, 3.035],
    [-129.42, -3351.84, 6.326, 3.273],
    [-135.51, -3364.52, 5.745, 2.809],
    [-136.83, -3371.79, 5.137, 2.832],
    [-136.39, -3368.83, 4.871, 2.637],
    [-145.55, -3351.33, 6.252, 3.089],
    [-144, -3347.82, 5.36, 2.672],
    [-111.24, -3356.52, 7.14, 4.11],
    [-102.09, -3362.57, 10.542, 3.048, 'Populus'],
    [-98.93, -3366.42, 9.989, 3.324, 'Populus'],
    [-104.91, -3374.94, 10.743, 3.288, 'Populus'],
  ],
} satisfies PlacePlan
