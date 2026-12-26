import { at, mix } from './botolphMasonry'
import { cross, tiles, wall } from './hedgerleyClose'
import type { BuildingDetail } from './types'
import { stack } from './westRoadVillas'

const brick = 'brick:#cdac94',
  tile = 'slate:#a3745d',
  deck = 'metal:#656862',
  high = 5.15,
  low = 3.38,
  wing = 4.6

export default {
  id: 'w169850234',
  partOf: 'w169843809',
  name: 'Hedgerley Close, tall gable on the eastern side',
  view: [-1390.55, -833.6, -1373.55, -827.05, 3.6],
  eaves: high,
  roofRise: 3.35,
  wall: brick,
  roof: tile,
  mass(k, site) {
    const [a, b, c, d, e, f, g, h, i, j] = site.points
    const ne = mix(a, b, 6.71 / 2.912),
      t = mix(f, e, 4.05 / 1.36)
    wall(k, site, a, ne, high, brick, {
      gable: 8.5,
      lights: [
        [-1.98, 1.39, 2, 0.88, 2.29],
        [0.29, 2.04, 3, 3.75, 5.04],
      ],
    })
    wall(k, site, b, c, low, brick, { terrace: [0, 3.68, 4] })
    wall(k, site, c, d, low, brick, {
      pipe: 'left',
      lights: [
        [-1.34, 2.01, 3, 0.83, 2.32],
        [1.34, 2.01, 3, 0.83, 2.32],
      ],
    })
    wall(k, site, d, e, low, brick, { lights: [[0.07, 3.27, 4, 1.35, 2.34]] })
    wall(k, site, t, e, wing, brick, { base: low })
    wall(k, site, e, f, wing, brick)
    wall(k, site, f, g, wing, brick, {
      gable: 6.88,
      lights: [
        [0.08, 2.61, 4, 0.91, 2.36],
        [0.08, 1.39, 2, 3.32, 4.43],
      ],
    })
    wall(k, site, g, h, wing, brick, { pipe: 'left', lights: [[-0.52, 1.71, 2, 1.33, 2.37]] })
    wall(k, site, ne, h, high, brick, { base: low })
    wall(k, site, h, i, high, brick, {
      pipe: 'right',
      lights: [
        [-1.63, 2.02, 3, 1.17, 2.48],
        [1.54, 1.42, 2, 1.17, 2.48],
        [-1.6, 1.48, 2, 3.79, 4.82],
      ],
    })
    wall(k, site, i, j, high, brick, {
      entry: [-0.94, '#494946', 'tile'],
      gable: 8.5,
      lights: [
        [1.55, 2.23, 3, 0.85, 2.44],
        [0, 2.71, 4, 3.39, 5.07],
      ],
    })
    wall(k, site, j, a, high, brick, {
      terrace: [-0.78, 3.46, 4],
      pipe: 'right',
      lights: [
        [-4.63, 2.33, 3, 0.68, 2.3],
        [3.84, 3.42, 4, 0.68, 2.3],
        [-4.63, 2.33, 3, 3.54, 4.85],
        [-0.78, 1.41, 2, 3.82, 4.85],
        [3.84, 3.42, 4, 3.54, 4.85],
      ],
    })
    tiles(k, [j, a, ne, i], high, 8.5, 0, tile)
    cross(k, f, g, wing, 6.88, 6.94, tile)
    // Concave deck tucked around the two gables.
    for (const [p, q, r] of [
      [b, c, d],
      [b, d, ne],
      [ne, d, e],
      [ne, e, t],
    ])
      k.tri(at(p, low), at(q, low), at(r, low), deck)
    const [x, z] = mix(mix(j, i, 0.5), mix(a, ne, 0.5), 0.23)
    stack(k, x, z, high, 8.96, 2, brick)
    return true
  },
} satisfies BuildingDetail
