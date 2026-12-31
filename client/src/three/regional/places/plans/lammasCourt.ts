import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B696. West edge of the former playing field at w209786204.
// Keep the break opposite Newnham Croft Street, looking towards
// the entrance in the southern wing of w174752208.
// https://www.geograph.org.uk/photo/7353944
export const at = frameAt([-484.85, 901.89], Math.atan2(-12.35, -1.23))
const edge = (s: number) => at(s, 5.22 + s * 0.0056)
export const north = [edge(-29.67), edge(-7.096), at(-7.006, 4.979), at(-6.948, 2.602)]
export const south = [at(-3.371, 1.082), edge(-4.083), edge(9.038), at(13.371, -1.245)]
export const screen = [edge(-21.673), edge(-7.47)]
export const path = [at(-6.79, -0.03), at(-7.025, 5.47), at(-4.102, 5.47), at(-3.282, -0.05)]

export default {
  bounds: [-492, 871, -482, 916],
  homes: ['w193307903'],
  walls: [
    ['north', [north[0], screen[0]], 0.32, 1.072],
    ['screen', screen, 0.32, 2.184],
    ['return', [screen[1], ...north.slice(1)], 0.32, 1.072],
    ['south', south, 0.239, 0.639],
  ],
  // EA 2022 first and last returns, with stems set inside the fence.
  // The large tree by the entrance and the smaller one by the lane
  // appear on the edges of the evidence base view, page 36. The
  // first trunk also lines up with the winter view from the south.
  trees: [
    [-485.46, 888.042, 12.87, 7.276],
    [-484.705, 877.68, 13.51, 8.407],
    [-482.954, 867.503, 11.01, 6.581],
    [-485.23, 911.016, 6.34, 4.528],
  ],
} satisfies PlacePlan
