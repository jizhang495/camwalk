import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, type Quad } from '../../yardPlan'

// Logan's Way, w14022162. David Smith, 14 September 2023, from Riverside.
// https://www.geograph.org.uk/photo/7659637
// The hoop centres and hedge depth are estimates. Measure from the return
// beside the workshop. Positive back runs away from the launch apron.
export const yaw = Math.atan2(5, 23.6)
const c = Math.cos(yaw)
const s = Math.sin(yaw)
export function side(out: number, back: number): Vec2 {
  return [1514.6 + c * out - s * back, -827.5 - s * out - c * back]
}
export const stands = [0.78, 1.63, 2.48, 3.33].map((back) => side(1.27, back))
export const hedgeLine: Vec2[] = [
  [1481.88, -821.8],
  [1483.02, -817.65],
  [1484.6, -812.16],
]

export default {
  // The grove streams the trees. The yard also paints the sprays along
  // the underside of the tall western crown, beyond the hedge.
  bounds: [1452, -839, 1535, -807],
  // EA 1 m composite TL4555 first returns, including the tall crown
  // between the marina fingers. Feet inferred on dry land. Only the
  // drooping willow by the workshop is identifiable in the photograph.
  trees: [
    [1524.6, -829.45, 15.5, 16.4, 'Salix'],
    [1460.35, -822.26, 19.4, 15.8],
    [1478.6, -822.32, 10.45, 6.8],
    [1481.65, -813.83, 8.55, 6.1],
  ],
  walls: [['west-hedge', hedgeLine, 1.25, 1.57]],
  solids: stands.map((p, i): [string, Quad, number] => ['stand-' + i, plot(p, yaw, 0.78, 0.09), 0.8]),
} satisfies PlacePlan
