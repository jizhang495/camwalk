import type { Vec2 } from '../../../../geo'
import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The new plans show a pointed corner. The midpoint across the old notch
// leaves both mapped footways clear and allows the two planting beds to taper.
export const corner: Vec2 = [-448.2, -1110.6]
export const castle = ruler([corner, [-425.7, -1090.5]])
export const victoria = ruler([[-438.8, -1134.7], corner])
export const beds = [
  {
    wall: castle,
    edge: [
      [0.22, 0.34],
      [3.96, 2.55],
      [8.83, 2.55],
      [17.81, 1.54],
    ],
  },
  {
    wall: victoria,
    edge: [
      [1.75, 0.45],
      [8, 1.3],
      [16.44, 1.97],
      [21.8, 1.38],
      [25.65, 0.44],
    ],
  },
]
export const planters = [18.16, 22.72]
export const hoops: Vec2[] = [
  [26.16, 0.81],
  [28.15, 0.56],
]
/** Corners of the old outline at the crossing, now under the new corner and planting. */
const outline: Vec2[] = [
  [-448.8, -1114.8],
  [-447.6, -1106.4],
  [-445.5, -1109.4],
  [-446.1, -1113.3],
]

export default {
  bounds: [-451, -1136, -425, -1089],
  walls: [
    ...beds.map(({ wall, edge }, i): [string, Vec2[], number, number] => [
      'bed-' + i,
      edge.map(([u, v]) => wall.at(u, v)),
      0.16,
      0.41,
    ]),
    ...planters.map((u, i): [string, Vec2[], number, number] => [
      'planter-' + i,
      [castle.at(u, 0.11), castle.at(u, 1.29)],
      0.61,
      0.62,
    ]),
    ...hoops.map(([u, v], i): [string, Vec2[], number, number] => [
      'hoop-' + i,
      [castle.at(u - 0.4, v), castle.at(u + 0.4, v)],
      0.09,
      0.78,
    ]),
  ],
  solids: [['corner', outline as [Vec2, Vec2, Vec2, Vec2], 3]],
} satisfies PlacePlan
