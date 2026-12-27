import { mix } from './botolphMasonry'
import { tiles, wall } from './hedgerleyClose'
import type { BuildingDetail } from './types'
import { stack } from './westRoadVillas'

const brick = 'brick:#cd9c89',
  tile = 'slate:#ad7c63',
  h = 5.6

export default {
  id: 'w169850278',
  partOf: 'w169843809',
  name: 'Madingley Road, brick arch and sweeping hips',
  view: [-1422, -888.6, -1427.7, -866.9, 3.25],
  eaves: h,
  roofRise: 2.9,
  wall: brick,
  roof: tile,
  mass(k, site) {
    const [a, b, c, d] = site.points
    wall(k, site, a, b, h, brick, {
      pipe: 'left',
      bars: true,
      lights: [
        [-2.41, 2.15, 3, 0.98, 2.37],
        [1.38, 1.37, 2, 1.34, 2.37],
        [-2.41, 2.15, 3, 3.75, 5.1],
        [1.38, 1.37, 2, 3.75, 5.1],
      ],
    })
    // The arch springs from two pale brick jambs, just below the fanlight.
    wall(k, site, b, c, h, brick, {
      entry: [0, '#363e3e', 'arch'],
      bars: true,
      lights: [
        [-7.67, 2.52, 4, 0.97, 2.59],
        [-4.26, 2.14, 3, 0.97, 2.59],
        [-2.07, 1.08, 2, 1.33, 2.59],
        [2.07, 1.08, 2, 1.33, 2.59],
        [4.26, 2.14, 3, 0.97, 2.59],
        [7.67, 2.52, 4, 0.97, 2.59],
        [-7.67, 2.52, 4, 3.83, 5.22],
        [-4.26, 2.14, 3, 3.83, 5.22],
        [0, 2.04, 3, 3.9, 5.22],
        [4.26, 2.14, 3, 3.83, 5.22],
        [7.67, 2.52, 4, 3.83, 5.22],
      ],
    })
    wall(k, site, c, d, h, brick, {
      pipe: 'left',
      bars: true,
      lights: [
        [-2.42, 1.48, 2, 1.31, 2.43],
        [1.9, 2.54, 4, 0.88, 2.43],
        [-1.86, 1.42, 2, 3.89, 5.16],
        [1.9, 2.54, 4, 3.68, 5.16],
      ],
    })
    wall(k, site, d, a, h, brick, {
      pipe: 'left',
      terrace: [0.87, 2.82, 4],
      bars: true,
      lights: [
        [-7.26, 3, 4, 0.65, 2.23],
        [-3.24, 2.29, 3, 0.65, 2.23],
        [4.22, 2.09, 3, 0.65, 2.23],
        [7.61, 2.72, 4, 0.65, 2.23],
        [-7.26, 2.38, 3, 3.61, 5.07],
        [-3.24, 2.29, 3, 3.61, 5.07],
        [0.87, 1.38, 2, 3.85, 5.07],
        [4.22, 2.09, 3, 3.61, 5.07],
        [7.61, 2.33, 3, 3.61, 5.07],
      ],
    })
    tiles(k, [b, c, d, a], h, 8.5, 0.29, tile)
    for (const t of [0.26, 0.73]) {
      const [x, z] = mix(mix(b, a, 0.5), mix(c, d, 0.5), t)
      stack(k, x, z, h, 8.93, 2, brick)
    }
    return true
  },
} satisfies BuildingDetail
