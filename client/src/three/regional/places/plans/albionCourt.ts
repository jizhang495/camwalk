import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D06 B762. Local +X west along edge 5 and +Z out to Cherry Hinton Road.
// Retain the open hardstanding and the approach to the club, passing east
// of the hitch. The side access to the east of the villa stays open.
// https://www.geograph.org.uk/photo/7831969
export const yaw = Math.atan2(4, -16.9)
export const at = frameAt([1791.4, 1776.6], yaw)
export const trailer = at(12.94, 5.69)
export const hoops = [6.05, 6.848, 7.646, 8.444].map((u) => at(u, 1.45))
export const bicycle = at(4.098, 1.33)
export const posts = [10.53, 12.35, 14.71].map((u) => at(u, 7.32))

type Guard = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [1774, 1760, 1795, 1778],
  trees: [[...at(16.39, 3.25), 8.61, 6.12, 'Prunus']],
  solids: [
    ['villa', [at(2.933, 0), at(5.35, 0), at(4.776, 0.793), at(3.51, 0.793)], 5.68],
    ['trailer', plot(trailer, yaw, 3.71, 1.866), 2.58],
    ['equipment', plot(at(15.13, 5.57), yaw, 0.72, 1.44), 2.12],
    ['drawbar', [at(10.47, 5.596), at(11.11, 5.24), at(11.11, 6.14), at(10.47, 5.779)], 0.5],
    ['counter', plot(at(12.66, 6.763), yaw, 2.3, 0.34), 2.25],
    ['bicycle', plot(bicycle, yaw - 0.052, 1.78, 0.56), 1.03],
    ...hoops.map((p, i): Guard => ['hoop-' + i, plot(p, yaw, 0.772, 0.064), 0.78]),
    ...posts.map((p, i): Guard => ['post-' + i, plot(p, yaw, 0.08, 0.08), 1.01]),
  ],
} satisfies PlacePlan
