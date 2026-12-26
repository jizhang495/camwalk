import { mix } from './botolphMasonry'
import { tiles, wall } from './hedgerleyClose'
import type { BuildingDetail } from './types'
import { stack } from './westRoadVillas'

const brick = 'brick:#d1b4a4',
  tile = 'slate:#a57563',
  high = 5.25,
  low = 2.77
const frame = '#737b75'

export default {
  id: 'w169850282',
  partOf: 'w169843809',
  name: 'Hedgerley Close, western return at Madingley Road',
  view: [-1376.5, -879, -1394.35, -860.2, 3.15],
  eaves: high,
  roofRise: 2.25,
  wall: brick,
  roof: tile,
  mass(k, site) {
    const [a, b, c, d, e, f, g, h] = site.points
    const nw = mix(d, e, 1.232),
      se = mix(f, e, 8.42 / 7.596)
    wall(k, site, a, b, high, brick, {
      frame,
      pipe: 'right',
      lights: [
        [-2, 1.68, 2, 1.06, 2.13],
        [1.77, 2.6, 3, 0.65, 2.13],
        [-2, 1.68, 2, 3.72, 4.78],
        [1.77, 2.6, 3, 3.41, 4.78],
      ],
    })
    wall(k, site, b, c, high, brick, {
      frame,
      terrace: [3.93, 4.24, 4],
      lights: [
        [-4.57, 3.26, 4, 0.42, 2.11],
        [-0.31, 2.74, 3, 0.42, 2.11],
        [-4.57, 3.26, 4, 3.29, 4.77],
        [-0.31, 2.74, 3, 3.29, 4.77],
        [3.93, 3.31, 4, 3.29, 4.77],
      ],
    })
    wall(k, site, c, d, high, brick, {
      frame,
      pipe: 'left',
      lights: [
        [-2.34, 2.71, 3, 0.71, 2.29],
        [1.82, 3.28, 4, 0.71, 2.29],
        [-2.34, 2.71, 3, 3.47, 4.85],
        [1.82, 3.28, 4, 3.47, 4.85],
      ],
    })
    wall(k, site, d, e, high, brick, {
      frame,
      pipe: 'left',
      entry: [-0.46, '#5d4035', 'tile'],
      lights: [
        [-3.79, 2.6, 3, 0.81, 2.29],
        [0.73, 0.71, 1, 0.71, 2.29],
        [3.44, 2.88, 3, 1.14, 2.29],
        [-3.79, 2.6, 3, 3.49, 4.87],
        [-0.46, 1.93, 2, 3.49, 4.87],
        [3.44, 2.88, 3, 3.49, 4.87],
      ],
    })
    wall(k, site, e, nw, high, brick, { base: low })
    wall(k, site, nw, a, high, brick, { base: low })
    wall(k, site, e, f, low, brick, { garage: [1.53, 3.11], frame, lights: [[-2.05, 2.1, 3, 1.07, 2.31]] })
    wall(k, site, f, g, low, brick, { frame, pipe: 'right', lights: [[-0.28, 3.61, 4, 1.48, 2.36]] })
    wall(k, site, g, h, low, brick, {
      frame,
      lights: [
        [-2.34, 1.21, 2, 1.49, 2.29],
        [1.44, 2.21, 3, 1.11, 2.29],
      ],
    })
    wall(k, site, h, a, low, brick, { frame, lights: [[0, 1.91, 2, 0.84, 2.31]] })
    tiles(k, [b, c, d, nw], high, 7.5, 0.24, tile)
    tiles(k, [se, f, g, h], low, 4.75, 0.22, tile)
    const [x, z] = mix(mix(b, nw, 0.5), mix(c, d, 0.5), 0.73)
    stack(k, x, z, high, 8.12, 2, brick)
    return true
  },
} satisfies BuildingDetail
