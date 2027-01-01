import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Two neighbouring pairs. The shared edges are between 254 and
// 252, then 250 and 248. Each dwelling keeps the survey orientation.
export const fronts = [
  frameAt([1548.5, 2437.4], Math.atan2(8.4, -3.3)),
  frameAt([1545.2, 2429], Math.atan2(8.2, -3.1)),
  frameAt([1540.7, 2417.8], Math.atan2(13, -5)),
  frameAt([1535.7, 2404.8], Math.atan2(8.8, -3.3)),
]
export const centres = [2.894, 5.873, 7.327, 6.399]
export const projection = 0.557
export const plant = [fronts[1](0.031, 1.411), fronts[1](0.121, 9.418)]
export const boxHedge = [fronts[2](13.836, 1.779), fronts[2](13.827, 9.986)]
export const shrub = [fronts[2](5.231, 1.771), fronts[2](6.91, 1.824)]
export const garage = [-4.066, 0.044, 0.789, 8.96]
export const small = [9.661, 11.766, 1.833, 5.903]
function rectangle(i: number, left: number, right: number, face: number, depth: number): Vec2[] {
  const at = fronts[i]
  return [at(left, face - depth), at(left, face), at(right, face), at(right, face - depth)]
}
function stall(i: number, p: number[]) {
  return rectangle(i, p[0], p[1], p[2], p[3])
}
function bayBase(i: number) {
  const x = centres[i]
  return rectangle(i, x - 2.511, x + 2.511, projection, projection + 0.068)
}
export default {
  homes: ['w178351577', 'w178351598', 'w178351588', 'w178351586'],
  bounds: [1531, 2391, 1560, 2443],
  solids: [
    ['gable-south', bayBase(0), 6.414],
    ['gable-plaque', bayBase(1), 6.414],
    ['gable-yellow', bayBase(2), 6.414],
    ['gable-north', bayBase(3), 6.414],
    ['south-garage', stall(0, garage), 2.562],
    ['small-garage', stall(1, small), 2.363],
  ],
  walls: [
    ['drive-divider', plant, 0.755, 0.643],
    ['garden-edge', boxHedge, 0.574, 0.988],
    ['front-shrubs', shrub, 0.716, 0.612],
  ],
  trees: [[...fronts[2](14.725, 6.953), 6.517, 5.733]],
} satisfies PlacePlan
