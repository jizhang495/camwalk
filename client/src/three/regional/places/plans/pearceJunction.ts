import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// The view from 5 Pearce Close shows two distinct screens either side of the
// crossing. Fit them inside the mapped paths. Depth, height and species are
// estimates. The existing birches and two young street trees are in goughWay.
// https://media.onthemarket.com/properties/17123497/1600933156/image-10-1024x1024.jpg
// The first lamp stands beside the hedge across footway w433457226.
// The second is on the northern verge of Stukeley Close.
export const lamps: [at: Vec2, yaw: number, height: number][] = [
  [[-1296.303, 568.184], -0.109, 5.27],
  [[-1335.665, 551.504], 2.925, 4.96],
]

const solids: NonNullable<PlacePlan['solids']> = lamps.map(([at, , height], i) => [
  'lamp-' + i,
  post(at, 0.3),
  height,
])

export default {
  bounds: [-1343.62, 543.15, -1288.71, 578.21],
  homes: ['w176178441'],
  solids,
  walls: [
    [
      'pearce',
      [
        [-1305.692, 567.391],
        [-1302.529, 567.816],
        [-1297.52, 568.663],
        [-1290.899, 569.806],
        [-1291.34, 575.556],
      ],
      0.669,
      2.045,
    ],
    [
      'stukeley',
      [
        [-1321.27, 549.571],
        [-1329.761, 548.388],
        [-1336.977, 546.077],
        [-1341.406, 545.311],
      ],
      0.742,
      1.794,
    ],
  ],
  trees: [
    [-1294.998, 571.382, 4.588, 3.137],
    [-1293.75, 573.666, 5.646, 3.192],
    [-1292.368, 577.635, 4.175, 3.795],
    [-1326.266, 547.172, 5.634, 4.596],
    [-1330.97, 547.547, 7.374, 6.137],
    [-1335.692, 544.041, 5.412, 4.576],
  ],
} satisfies PlacePlan
