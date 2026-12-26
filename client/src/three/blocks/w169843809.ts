import { mix } from './botolphMasonry'
import { tiles, wall } from './hedgerleyClose'
import type { BuildingDetail } from './types'
import { stack } from './westRoadVillas'

const brick = 'brick:#dab7a6',
  tile = 'slate:#b57c61',
  high = 5.9,
  low = 2.72

export default {
  id: 'w169843809',
  name: 'Interwar houses at the Hedgerley Close junction',
  view: [-1379.4, -878.5, -1357, -863.75, 3.45],
  eaves: high,
  roofRise: 1.8,
  wall: brick,
  roof: tile,
  mass(k, site) {
    const [a, b, c, d, e, f, g, sw] = site.points
    const ne = mix(g, f, 1.183),
      se = mix(e, f, 8.78 / 6.403)
    // The lower return flanks the entrance court on the east.
    wall(k, site, a, b, high, brick, {
      pipe: 'left',
      lights: [
        [-1.78, 2.22, 3, 0.87, 2.36],
        [1.72, 1.58, 2, 1.3, 2.36],
        [-1.78, 2.22, 3, 3.84, 5.19],
        [1.72, 1.58, 2, 4.22, 5.19],
      ],
    })
    wall(k, site, b, ne, high, brick, { base: low })
    wall(k, site, ne, f, high, brick, { base: low })
    wall(k, site, b, c, low, brick, { lights: [[0, 1.76, 2, 0.73, 2.18]] })
    wall(k, site, c, d, low, brick, {
      pipe: 'right',
      lights: [
        [-2.58, 1.6, 2, 1.18, 2.28],
        [1.14, 2.31, 3, 1.18, 2.28],
      ],
    })
    wall(k, site, d, e, low, brick, { lights: [[0, 3.32, 4, 1.18, 2.32]] })
    wall(k, site, e, f, low, brick, {
      pipe: 'left',
      lights: [
        [-1.29, 2.54, 3, 1.08, 2.36],
        [1.6, 1.39, 2, 1.08, 2.36],
      ],
    })
    wall(k, site, f, g, high, brick, {
      entry: [0.27, '#42585f', 'tile'],
      pipe: 'right',
      lights: [
        [-4.12, 2.95, 4, 1.12, 2.54],
        [-0.86, 0.62, 1, 0.94, 2.54],
        [1.4, 0.62, 1, 0.94, 2.54],
        [4.32, 2.8, 4, 0.86, 2.54],
        [-4.12, 2.95, 4, 3.86, 5.27],
        [0.27, 2.28, 3, 4.04, 5.27],
        [4.32, 2.8, 4, 3.86, 5.27],
      ],
    })
    wall(k, site, g, sw, high, brick, {
      lights: [
        [-2.42, 2.64, 4, 0.99, 2.53],
        [1.95, 3.68, 5, 0.76, 2.53],
        [-2.42, 2.64, 4, 3.91, 5.25],
        [1.95, 3.68, 5, 3.91, 5.25],
      ],
    })
    wall(k, site, sw, a, high, brick, {
      pipe: 'left',
      terrace: [-4.76, 3.56, 4],
      lights: [
        [0.07, 3.11, 4, 0.66, 2.27],
        [4.8, 4.01, 3, 0.05, 2.27],
        [-4.76, 3.22, 4, 3.73, 5.21],
        [0.07, 2.26, 3, 3.73, 5.21],
        [4.8, 3.72, 5, 3.73, 5.21],
      ],
    })
    tiles(k, [sw, a, ne, g], high, 7.7, 0.273, tile)
    tiles(k, [c, d, e, se], low, 4.1, 0.19, tile)
    const [x, z] = mix(mix(sw, g, 0.5), mix(a, ne, 0.5), 0.33)
    stack(k, x, z, high, 8.17, 2, brick)
    return true
  },
} satisfies BuildingDetail
