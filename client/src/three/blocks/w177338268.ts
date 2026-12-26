import { avenue, eastRoofs, gardenDepth as d, olderTiles, split, stack } from './cavendishAvenue'
import { coat, inPlan, paintRoofs, pitched, placeOn, wall } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

const { front, garden } = eastRoofs(true)
const cross = pitched({
  ...olderTiles,
  u: [split, 13.95],
  v: [5.56, 11.55],
  along: 'u',
  eaves: 5.94,
  ridge: 8.06,
  verge: [0, 0.055],
})
const back = pitched({
  ...olderTiles,
  u: [split, 10.96],
  v: [11.55, d],
  along: 'u',
  eaves: 5.94,
  ridge: 7.13,
  verge: [0, 0.055],
})

export default {
  id: 'w177338268',
  name: 'Cavendish Avenue twin gables (east wing)',
  partOf: 'w172294625',
  view: [2118.12, 2046.84, 2116, 2034.95, 3],
  wall: 'stock:#d0b996',
  roof: 'slate:#64493f',
  eaves: 5.94,
  roofRise: 2.12,
  mass(k, site) {
    const place = placeOn(k, site, [2109.7, 2036.3], site.points[1])
    inPlan(k, place, () => {
      paintRoofs(k, place, [front, cross, garden, back], 0.079)
      const face = avenue(k, place, 'gault:#c5ad87', '#efece6', 'render:#eee5d5')
      face(
        [split, 0],
        [8.59, 0],
        front,
        [
          [2.15, 2.81, 0.67, 2.58, 4, 'top'],
          [2.15, 2.28, 3.76, 5.51, 3, 'top'],
        ],
        'gable'
      )
      face(
        [8.59, 0],
        [8.59, 5.56],
        front,
        [
          [1.57, 1.21, 0.86, 2.53, 2, 'top'],
          [4.07, 0.92, 1.12, 2.47, 2],
          [3.5, 1.35, 3.89, 5.44, 2],
        ],
        'eaves',
        [0.23]
      )
      face(
        [8.59, 5.56],
        [13.95, 5.56],
        cross,
        [
          [1.22, 1.14, 'fanlight', '#633d33'],
          [2.12, 0.46, 0.61, 2.34, 1, 'plain'],
          [3.86, 1.93, 0.94, 2.44, 3],
          [1.22, 1.04, 4.06, 5.42, 2],
          [3.86, 1.79, 3.81, 5.42, 3],
        ],
        'eaves',
        [5.12]
      )
      face(
        [13.95, 5.56],
        [13.95, 11.55],
        cross,
        [
          [1.67, 1.3, 0.94, 2.42, 2],
          [4.43, 1.45, 1.01, 2.42, 2],
          [2.98, 1.84, 3.84, 5.36, 3],
        ],
        'gable'
      )
      face([13.95, 11.55], [10.96, 11.55], cross, [
        [1.51, 1.97, 0.17, 2.33, 2, 'plain'],
        [1.51, 1.55, 3.9, 5.31, 2],
      ])
      face(
        [10.96, 11.55],
        [10.96, d],
        back,
        [
          [1.53, 0.97, 'back', '#666157'],
          [4.34, 1.85, 1.02, 2.31, 3],
          [3.39, 1.43, 3.9, 5.29, 2],
        ],
        'gable'
      )
      face(
        [10.96, d],
        [7.27, d],
        back,
        [
          [1.84, 2.85, 0.16, 2.31, 3, 'plain'],
          [1.84, 1.86, 3.88, 5.3, 3],
        ],
        'eaves',
        [0.23]
      )
      face(
        [7.27, d],
        [split, d],
        garden,
        [
          [1.44, 1.83, 1.03, 2.34, 3],
          [1.44, 1.56, 3.87, 5.3, 2],
        ],
        'gable'
      )
      // The higher cross wing closes the step above the western roof.
      const paint = () => coat('render:#eee5d5')
      wall(k, place, [split, d], [split, 11.55], { paint, under: garden.planes })
      wall(k, place, [split, 11.55], [split, 5.56], { paint, under: cross.planes })
      wall(k, place, [split, 5.56], [split, 0], { paint, under: front.planes })
      // The shared north ridge runs down the cut between the two models.
      k.rod(split, 7.41, -9.55, split, 7.41, -d - 0.055, 0.08, olderTiles.crest, 6)
      stack(k, 9.16, 8.52, 8.92)
      stack(k, split, 2.68, 8.52)
    })
    return true
  },
} satisfies BuildingDetail
