import { avenue, hipDepth as d, hipJoint as joint, hipWidth as end, stack, westernHip } from './cavendishAvenue'
import { inPlan, paintRoofs, placeOn } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

const eaves = 6.12
const roof = westernHip(eaves, true)
export default {
  id: 'w177338249',
  name: 'Cavendish Avenue hipped pair (east end)',
  partOf: 'w172294625',
  view: [2052.89, 2058.46, 2049.95, 2041.95, 3.2],
  wall: 'plaster:#ede6d5',
  roof: 'slate:#795445',
  eaves,
  roofRise: 2.08,
  mass(k, site) {
    const place = placeOn(k, site, [2036.3, 2044.5], site.points[1])
    inPlan(k, place, () => {
      paintRoofs(k, place, [roof], 0.08)
      const face = avenue(k, place, 'render:#ede6d5', '#faf6ed')
      face(
        [joint, 0],
        [end, 0],
        roof,
        [
          [2.25, 2.79, 0.79, 2.38, 4],
          [5.21, 1.12, 'fanlight', '#344759'],
          [6.15, 0.39, 0.53, 2.31, 1, 'plain'],
          [8.25, 2.24, 0.89, 2.37, 3],
          [2.25, 2.33, 3.86, 5.35, 3],
          [5.21, 1.26, 4.01, 5.35, 2],
          [8.25, 1.91, 3.86, 5.35, 3],
        ],
        'eaves',
        [0.21, 10.05]
      )
      // Flank windows facing the terrace are mentioned in the 2011 report, §8.4.
      face(
        [end, 0],
        [end, d],
        roof,
        [
          [1.42, 1.23, 1.06, 2.31, 2],
          [4.72, 1.46, 1.08, 2.31, 2],
          [3.16, 1.14, 4.06, 5.33, 2],
        ],
        'eaves',
        [6.04]
      )
      face([end, d], [joint, d], roof, [
        [2, 2.24, 1.07, 2.31, 3],
        [4.46, 1.03, 'back', '#ebe3d3'],
        [7.75, 3.59, 0.14, 2.32, 4, 'plain'],
        [2, 1.85, 3.91, 5.33, 3],
        [4.46, 0.93, 4.26, 5.33, 2],
        [7.75, 2.11, 3.88, 5.33, 3],
      ])
      stack(k, joint, d / 2, 8.95)
    })
    return true
  },
} satisfies BuildingDetail
