import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, type Quad } from '../../yardPlan'

// On the chord of the two High Cross walls of r2192010. The pavement
// approaches the wall as it goes north. End the studs at walking width.
export const yaw = Math.atan2(17.8, 5.9),
  court = frameAt([-2507.3, -940.5], yaw)
export const sign = court(-12.313, 2.512)
export const flags = [court(-8.764, 3.058), court(-4.44, 2.555)]
export const studs = Array.from({ length: 7 }, (_, j) => court(0.814 + j * 1.166, 1.744 - j * 0.092))
export const sidePosts = [court(-1.779, -11.893), court(-1.779, -9.434), court(-1.784, -4.159)]
export const bed = [
  [court(-10.656, 2.588), 5.795, 1.079],
  [court(-6.685, 2.252), 2.415, 1.074],
] as const
export const direction = yaw - 1.161
export default {
  bounds: [-2529, -952, -2502, -918],
  solids: [
    ['pylon', plot(sign, direction, 1.245, 0.134), 2.594],
    ...flags.map((p, i): [string, Quad, number] => ['poles-' + i, plot(p, yaw, 0.172, 0.172), 10.126]),
    ...studs.map((p, i): [string, Quad, number] => ['post-' + i, plot(p, yaw, 0.104, 0.104), 0.937]),
    ...sidePosts.map((p, i): [string, Quad, number] => ['side-' + i, plot(p, yaw, 0.152, 0.152), 0.965]),
    ...bed.map(([p, w, d], i): [string, Quad, number] => ['bed-' + i, plot(p, yaw + 0.118, w, d), 0.487]),
  ],
} satisfies PlacePlan
