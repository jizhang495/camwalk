import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// w130141744, seen from High Street. Align this plot with the street
// study's third and fourth doorways. The 1 m surface is offset by about
// two metres from the mapped end of the terrace.
export const yaw = Math.atan2(-5.2, 21.6)
export const front = frameAt([1595.1, -1569.5], yaw)
export const screen = front(15.266, 3.699)
export const crown = front(17.663, 3.192)
export default {
  bounds: [1599, -1567, 1611, -1561],
  trees: [[...crown, 7.64, 4.485]],
  solids: [
    ['screen', plot(screen, yaw, 3.159, 0.136), 1.558],
    ['hedge', plot(front(7.421, 2.055), yaw, 2.416, 1.437), 2.439],
  ],
} satisfies PlacePlan
