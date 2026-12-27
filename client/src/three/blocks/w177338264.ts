import { avenue, eastRoofs, gardenDepth as d, olderTiles, split, stack } from './cavendishAvenue'
import { inPlan, paintRoofs, pitched, placeOn } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

// The wings set back from the road are offset from each other. This
// shorter cross ridge passes below the one on the east side of the pair.
const { front, garden } = eastRoofs(false)
const cross = pitched({
  ...olderTiles,
  u: [-4, split],
  v: [6.21, 10.42],
  along: 'u',
  eaves: 5.94,
  ridge: 7.86,
  verge: [0.055, 0],
})
export default {
  id: 'w177338264',
  name: 'Cavendish Avenue twin gables (west wing)',
  partOf: 'w172294625',
  view: [2113.89, 2047.59, 2111.8, 2035.85, 3],
  wall: 'stock:#cfb994',
  roof: 'slate:#64493f',
  eaves: 5.94,
  roofRise: 2.05,
  mass(k, site) {
    const place = placeOn(k, site, site.points[2], site.points[3])
    inPlan(k, place, () => {
      paintRoofs(k, place, [front, cross, garden], 0.079)
      const face = avenue(k, place, 'gault:#c6aa80', '#f0eadc', 'render:#e3dcca')
      face(
        [0, 0],
        [split, 0],
        front,
        [
          [2.14, 2.85, 0.64, 2.58, 4, 'top'],
          [2.14, 2.21, 3.76, 5.51, 3, 'bars'],
        ],
        'gable'
      )
      face(
        [0, 6.21],
        [0, 0],
        front,
        [
          [1.55, 0.98, 1.04, 2.47, 2],
          [4.77, 1.22, 0.84, 2.53, 2, 'top'],
          [3.26, 1.14, 3.93, 5.44, 2],
        ],
        'eaves',
        [5.95]
      )
      face(
        [-4, 6.21],
        [0, 6.21],
        cross,
        [
          [1.13, 1.42, 0.95, 2.46, 2, 'top'],
          [2.97, 1.09, 'hood', '#394b41'],
          [1.13, 1.49, 3.81, 5.42, 2, 'bars'],
          [2.97, 0.78, 4.19, 5.39, 1, 'bars'],
        ],
        'eaves',
        [0.2]
      )
      face(
        [-4, 10.42],
        [-4, 6.21],
        cross,
        [
          [2.12, 1.85, 1.04, 2.39, 3],
          [2.12, 1.52, 3.82, 5.38, 2],
        ],
        'gable'
      )
      face([1.32, 10.42], [-4, 10.42], cross, [
        [1.08, 1.04, 'back', '#475850'],
        [3.53, 2.16, 0.99, 2.33, 3],
        [2.98, 1.83, 3.86, 5.33, 3],
      ])
      face(
        [1.32, d],
        [1.32, 10.42],
        garden,
        [
          [1.65, 1.34, 1.01, 2.35, 2],
          [5.26, 1.77, 1.01, 2.35, 3],
          [1.64, 1.37, 3.83, 5.31, 2],
          [5.19, 0.83, 4.27, 5.29, 1],
        ],
        'eaves',
        [0.24]
      )
      face(
        [split, d],
        [1.32, d],
        garden,
        [
          [1.49, 2.15, 0.15, 2.34, 3, 'plain'],
          [1.49, 1.67, 3.86, 5.3, 2],
        ],
        'gable'
      )
      stack(k, -0.34, 8.31, 8.87)
    })
    return true
  },
} satisfies BuildingDetail
