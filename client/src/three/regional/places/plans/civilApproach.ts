import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, type Quad } from '../../yardPlan'

// Civil entrance. Local +X points south, +Z points west along the path.
export const yaw = Math.atan2(-47.8, -12.6),
  at = frameAt([-1592.5125, -748.1875], yaw)
export const sign = at(3.737, 3.425)
export const left = at(-2.168, 1.174),
  right = at(2.08, 1.13)
export const benches = [at(-8.287, 1.653), at(8.683, 3.213), at(10.322, 5.654)]
export const posts = [at(-6.29, 1.92), at(6.29, 1.92)]
export const lamp = at(6, 8.91),
  tree = at(3.401, 10.1)

export default {
  bounds: [-1605, -759, -1589, -723],
  // The 2024 survey shows a young tree and a low bed. The 2019 returns suggest a smaller plant here.
  trees: [[...tree, 5.94, 3.182]],
  solids: [
    ['drum', plot(at(0, 0.273), yaw, 1.859, 0.552), 2.321],
    ['drum-front', plot(at(0, 0.739), yaw, 1.246, 0.381), 2.321],
    ['reader', plot(at(-2.135, 0.684), yaw, 0.181, 1.249), 0.961],
    ['guard', plot(right, yaw, 0.148, 0.148), 0.961],
    ['sign', plot(sign, yaw, 2.04, 0.351), 0.892],
    ['lamp', plot(lamp, yaw, 0.122, 0.122), 5.21],
    ['bed', plot(tree, yaw, 1.86, 2.715), 0.512],
    ...benches.map((p, i): [string, Quad, number] => ['seat-' + i, plot(p, yaw, 1.952, 0.537), 0.482]),
    ...posts.map((p, i): [string, Quad, number] => ['post-' + i, plot(p, yaw, 0.29, 0.292), 2.728]),
  ],
} satisfies PlacePlan
