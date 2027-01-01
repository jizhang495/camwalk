import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Metres east along the three windows and out into East Court.
// Leave the L-shaped path w117300016, including its corner, clear.
export const face = ruler([
  [-1116.1, 587.5],
  [-1106.8, 589.1],
])
export const yaw = face.yaw(0)
export const benches = [face.at(1.522, 0.371), face.at(6.314, 0.371)]
export const pot = face.at(8.443, 0.267)

export default {
  bounds: [-1117, 586, -1105, 592],
  solids: [
    ['west', boxAt(benches[0], yaw, 1.59, 0.548), 0.921],
    ['east', boxAt(benches[1], yaw, 1.59, 0.548), 0.921],
    ['pot', boxAt(pot, yaw, 0.476, 0.476), 0.734],
  ],
} satisfies PlacePlan
