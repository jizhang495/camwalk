import type { BuildingDetail } from './types'
import { gilbertWalls } from './gilbertJoinery'
import { between, crossGable, lean, ridgeRoof } from './gilbertRoofs'

// The narrow projecting block is only about 3.3 m high. Keep the
// two-storey volume behind it and stop it short of the garden wall.
const fabric = { wall: 'brick:#b47558', upper: 'plaster:#eee5d6', roof: 'slate:#a77659', eaves: 5.62 }
const rise = 2.28
export default {
  id: 'w165739838',
  name: 'Gilbert Road recessed entrance and low wing',
  partOf: 'w165739819',
  view: [467, -1538, 456.65, -1531.9, 3.36],
  ...fabric,
  roofRise: rise,
  mass(k, { points: [a, b, c, d, e, f] }) {
    const g = between(e, f, 0.198),
      h = between(e, f, 0.842),
      i = between(a, b, 0.196)
    const wall = gilbertWalls(k, fabric)
    wall(
      b,
      g,
      [
        [-2.75, 1.74, 3],
        [-0.8, 1.44, 'entry', 0.065, '#4a5660'],
      ],
      [
        [-2.07, 2.39, 3],
        [2.1, 1.48],
      ]
    )
    wall(
      g,
      h,
      [
        [1.35, 0.79],
        [3.75, 1.54],
      ],
      [
        [0.24, 1.08],
        [3.51, 0.86],
      ],
      fabric.eaves,
      6.06
    )
    wall(
      h,
      i,
      [],
      [
        [-1.92, 1.78],
        [1.63, 2.07],
      ]
    )
    wall(
      i,
      b,
      [
        [-3.31, 1.74],
        [0.27, 0.92],
      ],
      [
        [-2.1, 1.26],
        [2.96, 0.86],
      ],
      fabric.eaves,
      5.98
    )
    ridgeRoof(k, [g, h, i, b], fabric.eaves, rise, fabric.roof, fabric.upper, 0.5, 3.73, 3.1)
    crossGable(k, b, g, -2.07, 3.63, fabric.eaves, 1.28, 5.32, fabric.upper, fabric.roof)
    wall(c, d, [], [], 2.58)
    wall(d, e, [[0, 2.76, 'garage', 0.059, '#5c6964']], [], 2.58, 1.7)
    wall(e, g, [[0.18, 0.77]], [], 2.58)
    ridgeRoof(k, [e, g, c, d], 2.58, 0.89, fabric.roof, fabric.wall, 0.5, 0, 0)
    wall(h, f, [[0.06, 1.49]], [], 2.67)
    wall(
      f,
      a,
      [
        [-2.22, 1.87],
        [1.21, 3.62, 'glazed', 0.028],
      ],
      [],
      2.67,
      3.66
    )
    wall(a, i, [[0.15, 1.13]], [], 2.67)
    lean(k, [f, a, i, h], 2.67, 0.65, fabric.wall, 'metal:#736f63')
    return true
  },
} satisfies BuildingDetail
