import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// From the park view towards Greenway House. The two near trestles
// are estimated from apparent bench height and the path to the south.
// https://media.onthemarket.com/properties/16983071/1583868734/image-0-1024x1024.jpg
export const tables: [Vec2, number][] = [
  [[-992.413, 3563.904], -1.334],
  [[-990.568, 3566.322], -1.576],
]
export default {
  bounds: [-994, 3562, -989, 3568],
  solids: tables.map(([at, yaw], i) => ['table-' + i, plot(at, yaw, 1.67, 1.469), 0.78]),
  trees: [[-979.676, 3556.293, 7.168, 5.373]],
} satisfies PlacePlan
