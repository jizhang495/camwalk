import type { BuildingDetail } from './types'
import { elevation, gable, tiles } from './swannTerrace'

// At the blind end the path only passes the east eaves. The
// north wall is a party wall for the first 7.2 m measured from the west.
// https://www.openstreetmap.org/way/133171373
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://www.sopra.org.uk/download/DEVONSHIRE_GARDENS_DESIGN_AND_ACCESS_STATEMENT.pdf#page=11
const h = 5.24
const wall = 'stock:#dfc59b'
export default {
  id: 'w133171373',
  name: 'Lower end block on Swann’s Terrace',
  partOf: 'w133171364',
  view: [1620.231, 719.809, 1616.425, 728.808, 2.52],
  wall,
  roof: tiles,
  eaves: h,
  roofRise: 1.86,
  mass(k, site) {
    const [a, b, c, d] = site.points
    elevation(k, a, b, wall, h, [
      [
        [-2.58, 2.27, 0.8, 2.17],
        [2.19, 1.58, 0.98, 2.17],
      ],
      [
        [-2.58, 2.27, 3.51, 4.73],
        [2.19, 1.58, 3.51, 4.73],
      ],
    ])
    elevation(
      k,
      b,
      c,
      wall,
      h,
      [
        [
          [-1.38, 2.18, 0.88, 2.19],
          [1.61, 1.06, 0.145, 2.23, '#375359'],
        ],
        [
          [-1.4, 2.18, 3.55, 4.73],
          [1.59, 0.76, 3.72, 4.73],
        ],
      ],
      -0.16,
      2.91
    )
    // Only the outer strip is visible from the head of the street.
    elevation(k, c, d, wall, h, [[[-3.63, 0.96, 1.31, 2.19]], [[-3.63, 0.96, 3.86, 4.73]]])
    elevation(
      k,
      d,
      a,
      wall,
      h,
      [
        [
          [-1.66, 1.26, 0.075, 2.18, '#49433c'],
          [1.08, 2.18, 0.87, 2.18],
        ],
        [
          [-1.66, 1.14, 3.8, 4.66],
          [1.08, 2.18, 3.5, 4.66],
        ],
      ],
      -0.16,
      -2.9
    )
    gable(k, [b, c, d, a], wall, h, 7.1)
    return true
  },
} satisfies BuildingDetail
