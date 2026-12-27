import { mix } from './botolphMasonry'
import { cross, tiles, wall } from './hedgerleyClose'
import type { BuildingDetail } from './types'
import { stack } from './westRoadVillas'

const render = 'plaster:#fffaf1',
  tile = 'slate:#a97656',
  h = 4.89

export default {
  id: 'w169850263',
  partOf: 'w169843809',
  name: 'Madingley Road, rendered entrance gable near Clerk Maxwell Road',
  view: [-1461, -900.35, -1465.15, -877.15, 3.45],
  eaves: h,
  roofRise: 3.11,
  wall: render,
  roof: tile,
  mass(k, site) {
    const [a, b, c, d, e, f, g, s] = site.points
    const left = mix(f, g, 0.48),
      right = mix(f, g, 0.79)
    wall(k, site, a, b, h, render, { lights: [[0, 1.12, 2, 1.03, 2.43]] })
    wall(k, site, b, c, h, render, {
      gable: 7.73,
      terrace: [0, 2.66, 4],
      lights: [
        [-2.44, 1.35, 2, 0.74, 2.18],
        [2.44, 1.35, 2, 0.74, 2.18],
        [0, 2.23, 3, 3.12, 4.67],
      ],
    })
    wall(k, site, c, d, h, render, { pipe: 'left', lights: [[0.11, 0.98, 2, 1.09, 2.34]] })
    wall(k, site, d, e, h, render, {
      pipe: 'right',
      lights: [
        [-1.89, 3.08, 4, 0.69, 2.31],
        [2.37, 2.22, 3, 0.69, 2.31],
        [-1.89, 1.69, 2, 3.43, 4.5],
        [2.37, 1.69, 2, 3.43, 4.5],
      ],
    })
    wall(k, site, e, f, h, render, {
      lights: [
        [-1.73, 1.59, 2, 0.83, 2.51],
        [1.54, 1.75, 2, 0.83, 2.51],
      ],
    })
    wall(k, site, f, left, h, render, {
      pipe: 'left',
      bars: true,
      lights: [
        [-2.13, 2.54, 4, 1.13, 2.84],
        [1.96, 2.54, 4, 1.13, 2.84],
      ],
    })
    wall(k, site, left, right, h, render, {
      entry: [0, '#4b5b54', 'flat'],
      gable: 7.69,
      bars: true,
      lights: [
        [-1.57, 1.12, 2, 1.17, 2.81],
        [1.57, 1.12, 2, 1.17, 2.81],
        [0, 2.34, 3, 3.5, 4.86],
      ],
    })
    wall(k, site, right, g, h, render, { pipe: 'right', bars: true, lights: [[0, 2.26, 3, 1.13, 2.84]] })
    wall(k, site, g, s, h, render, {
      lights: [
        [-1.61, 1.42, 2, 1.04, 2.58],
        [1.7, 2.12, 3, 0.86, 2.58],
        [0.85, 1.36, 2, 3.35, 4.48],
      ],
    })
    wall(k, site, s, a, h, render, { lights: [[0, 1.35, 2, 0.9, 2.42]] })
    tiles(k, [f, g, s, e], h, 8, 0.168, tile)
    cross(k, left, right, h, 7.69, 3.76, tile)
    cross(k, b, c, h, 7.73, 5.91, tile)
    const [x, z] = mix(mix(f, e, 0.5), mix(g, s, 0.5), 0.29)
    stack(k, x, z, h, 8.57, 2, 'brick:#cc9e86')
    return true
  },
} satisfies BuildingDetail
