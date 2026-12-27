import { crown, wall } from './hedgerleyClose'
import type { BuildingDetail } from './types'

const brick = 'stock:#dac19d',
  tile = 'slate:#917b71',
  h = 6.5
const frame = '#e4e0d1'

export default {
  id: 'w169850228',
  partOf: 'w169843809',
  name: 'Hedgerley Close, broad roof by the bend',
  view: [-1390.7, -806.8, -1400.7, -809.55, 3.55],
  eaves: h,
  roofRise: 1.8,
  wall: brick,
  roof: tile,
  mass(k, site) {
    const [a, b, c, d] = site.points
    wall(k, site, a, b, h, brick, {
      frame,
      pipe: 'right',
      entry: [0.31, '#4f4441', 'flat'],
      lights: [
        [-3.57, 3.07, 4, 0.74, 2.48],
        [-0.71, 0.56, 1, 0.46, 2.31],
        [1.33, 0.56, 1, 0.46, 2.31],
        [3.8, 2.54, 3, 0.74, 2.48],
        [-3.57, 3.07, 4, 4.02, 5.74],
        [0.31, 1.96, 2, 3.4, 5.74],
        [3.8, 2.54, 3, 4.02, 5.74],
      ],
    })
    wall(k, site, b, c, h, brick, {
      frame,
      lights: [
        [-3.47, 1.42, 2, 1.42, 2.53],
        [-0.46, 1.42, 2, 1.42, 2.53],
        [3.41, 2.83, 3, 0.72, 2.53],
        [-3.47, 1.42, 2, 4.68, 5.71],
        [-0.46, 1.42, 2, 4.68, 5.71],
        [3.41, 2.83, 3, 4.03, 5.71],
      ],
    })
    wall(k, site, c, d, h, brick, {
      frame,
      pipe: 'right',
      terrace: [-0.47, 3.62, 4],
      lights: [
        [-4.19, 2.12, 3, 0.68, 2.45],
        [3.72, 2.97, 4, 0.68, 2.45],
        [-4.19, 2.12, 3, 4.07, 5.78],
        [-0.47, 2.37, 3, 4.07, 5.78],
        [3.72, 2.97, 4, 4.07, 5.78],
      ],
    })
    wall(k, site, d, a, h, brick, {
      frame,
      pipe: 'right',
      lights: [
        [-4.28, 2.26, 3, 0.8, 2.48],
        [0.11, 3.91, 5, 0.44, 2.48],
        [4.29, 2.23, 3, 0.8, 2.48],
        [-4.28, 2.26, 3, 4.01, 5.71],
        [0.11, 2.74, 3, 4.01, 5.71],
        [4.29, 2.23, 3, 4.01, 5.71],
      ],
    })
    crown(k, [a, b, c, d], h, 8.3, tile)
    return true
  },
} satisfies BuildingDetail
