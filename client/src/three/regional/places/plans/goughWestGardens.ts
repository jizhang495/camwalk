import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// West of w433457215, looking north. Sebastian Ballard, 30 October 2008.
// https://www.geograph.org.uk/photo/1049319
// https://www.geograph.org.uk/photo/1049318
// The lamp stands in the grass strip w433178230, beside the separate
// footway w433457234. Position, tree size and planting limits estimated.
export const lamp: Vec2 = [-1584.23, 396.48]
const [x, z] = lamp

export default {
  bounds: [-1600, 378, -1582, 406],
  // Behind the hedge, between the door path and the next garage.
  trees: [[-1593.6, 394.88, 12.8, 7.45]],
  walls: [
    // High only at the south corner of the garage. The rest is a low timber edge.
    [
      'w176195869-south',
      [
        [-1594.32, 404.39],
        [-1593.55, 404.43],
      ],
      0.66,
      3.82,
    ],
  ],
  solids: [
    [
      'lamp',
      [
        [x - 0.09, z - 0.09],
        [x + 0.09, z - 0.09],
        [x + 0.09, z + 0.09],
        [x - 0.09, z + 0.09],
      ],
      5.8,
    ],
  ],
} satisfies PlacePlan
