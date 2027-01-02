import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// The eight short circular ways around the Barnwell Road island share a centre.
// The inset sett apron and planting follow John Sutton's view on 5 March 2026.
// https://www.geograph.org.uk/photo/8264198
export const island = (radius: number, degrees: number): Vec2 => {
  const angle = (degrees * Math.PI) / 180
  return [3108.87 + radius * Math.cos(angle), -930.96 + radius * Math.sin(angle)]
}
export const radius = 10.24
const edge = Array.from({ length: 25 }, (_, i) => island(radius - 0.19, i * 15))

// n346767227 and n608886 are the centres of the two Toucan stages on
// w190072480, mapped 9 June 2026. Keep the longitudinal path through
// the refuge and the 2.5 m shared path w492220678 clear. The poles on
// the north kerb and by the exit fit the kerbs of the rendered road.
export const toucan: [Vec2, number][] = [
  [[3164.89, -941.3], -1.585],
  [[3164.86, -932.72], -1.585],
  [[3175.79, -929.78], 1.575],
  [[3175.95, -919.45], 1.575],
]
export const lamps: [Vec2, number][] = [
  [[3125, -917.1], -1.97],
  [[3125.2, -945.26], -0.16],
  [[3150.44, -931.56], 0],
  [[3195.02, -931.2], Math.PI],
]
export const noses: [Vec2, number][] = [
  [[3129.6, -934.61], -1.42],
  [[3182.07, -932.41], 1.55],
]

export default {
  bounds: [3098, -946, 3196, -916],
  // Only the sloping bank encloses the planting. Leave all road and
  // cycle approaches open, including the stagger across the median.
  walls: [['island', edge, 0.17, 0.53]],
  solids: [
    ...toucan.map(([at], i): NonNullable<PlacePlan['solids']>[number] => ['signal-' + i, post(at, 0.14), 3.95]),
    ...lamps.map(([at], i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, post(at, 0.18), 9.32]),
    ...noses.map(([at], i): NonNullable<PlacePlan['solids']>[number] => ['marker-' + i, post(at, 0.31), 1.05]),
  ],
} satisfies PlacePlan
