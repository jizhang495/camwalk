import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Two wheeled bins in the garden of 202, parallel to w136647979 edge 0.
// Their positions are estimates. Keep them behind the low wall and to
// the right of the door. The street study owns the paths and pickets.
export const bins: [a: Vec2, b: Vec2, paint: string][] = [
  [[-315.74, -1275.39], [-315.24, -1275.63], '#404549'],
  [[-314.59, -1275.88], [-314.09, -1276.12], '#507b43'],
]

export default {
  bounds: [-330, -1277, -313, -1267],
  walls: bins.map(([a, b], i): [string, Vec2[], number, number] => ['bin-' + i, [a, b], 0.64, 1.01]),
} satisfies PlacePlan
