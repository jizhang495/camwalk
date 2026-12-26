import { avenue, hipDepth as d, hipJoint as joint, westernHip } from './cavendishAvenue'
import { coat, inPlan, paintRoofs, placeOn, wall } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

// The isolated 9 m return in the catalogue is near the central stack.
// The 1 m surface has the same ridge on either side of the party wall.
const eaves = 6.085
const roof = westernHip(eaves, false)
export default {
  id: 'w172294720',
  name: 'Cavendish Avenue hipped pair (west end)',
  partOf: 'w172294625',
  view: [2043.53, 2060.13, 2040.6, 2043.7, 3.2],
  wall: 'plaster:#e4dccb',
  roof: 'slate:#795445',
  eaves,
  roofRise: 2.08,
  mass(k, site) {
    const place = placeOn(k, site, site.points[0], [2055, 2041])
    inPlan(k, place, () => {
      paintRoofs(k, place, [roof], 0.08)
      const face = avenue(k, place, 'dash:#e4dccb', '#edece1')
      face(
        [0, 0],
        [joint, 0],
        roof,
        [
          [1.46, 1.67, 0.95, 2.37, 3, 'top'],
          [3.76, 1.11, 'hood', '#496059'],
          [6.42, 2.7, 0.76, 2.37, 4, 'top'],
          [1.46, 1.58, 3.86, 5.35, 3, 'top'],
          [3.76, 1.06, 4.2, 5.31, 2],
          [6.42, 2.38, 3.86, 5.35, 4, 'top'],
        ],
        'eaves',
        [0.24]
      )
      face(
        [joint, d],
        [0, d],
        roof,
        [
          [2.12, 2.56, 0.16, 2.31, 3, 'plain'],
          [4.83, 1.05, 'back', '#67675d'],
          [7.11, 1.83, 1.03, 2.31, 3],
          [2.12, 1.93, 3.78, 5.29, 3],
          [4.83, 0.92, 4.24, 5.32, 1],
          [7.11, 1.61, 3.89, 5.29, 2],
        ],
        'eaves',
        [0.24]
      )
      face(
        [0, d],
        [0, 0],
        roof,
        [
          [1.46, 1.26, 1.06, 2.3, 2],
          [4.58, 1.12, 1.04, 2.32, 2],
          [3.23, 0.98, 3.91, 5.21, 2],
        ],
        'eaves',
        [0.32]
      )
      // Only one leaf is needed on this shared line.
      wall(k, place, [joint, 0], [joint, d], { paint: () => coat('dash:#e4dccb'), under: roof.planes })
    })
    return true
  },
} satisfies BuildingDetail
