import type { BuildingDetail } from './types'
import { gilbertWalls } from './gilbertJoinery'
import { between, crossGable, lean, ridgeRoof } from './gilbertRoofs'

// The public view stays with Gilbert Road. The other blocks use separate
// review cameras as the fronts recede round the bend towards Gurney Way.
const fabric = { wall: 'brick:#b6745b', upper: 'plaster:#f0e9dd', roof: 'slate:#a36d4d', eaves: 5.76 }
const rise = 2.64
export default {
  id: 'w165739819',
  name: 'Gilbert Road gables near Gurney Way',
  view: [442.413, -1565.491, 433.956, -1557.609, 3.45],
  ...fabric,
  roofRise: rise,
  mass(k, { points: [a, b, c, d, e, f] }) {
    const j = between(e, f, 0.737)
    const wall = gilbertWalls(k, fabric)
    wall(
      d,
      e,
      [
        [-4.92, 2.69, 'bay'],
        [-1.89, 1.59, 'entry', -0.003, '#2a444f'],
        [1.83, 1.81, 'porch', 0.026, '#545540'],
        [4.83, 2.37, 4],
      ],
      [
        [-4.92, 2.12, 3],
        [-1.89, 1.43],
        [1.83, 1.42],
        [4.83, 2.14, 3],
      ],
      fabric.eaves,
      -6.8
    )
    wall(
      e,
      j,
      [[1.94, 1.14]],
      [
        [-1.2, 0.75],
        [2.71, 1.08],
      ]
    )
    wall(
      j,
      c,
      [
        [2.04, 2.61, 'glazed', 0.041],
        [5.15, 1.6],
      ],
      [
        [-4.59, 2.14],
        [-1.24, 1.03],
        [1.96, 1.23],
        [4.42, 1.95],
      ],
      fabric.eaves,
      6.74
    )
    wall(c, d, [[-2.1, 1.32]], [[-1.11, 1.1]])
    ridgeRoof(k, [d, e, j, c], fabric.eaves, rise, fabric.roof, fabric.upper, 0.554, 3.04, 3.1)
    for (const x of [-4.92, 4.83])
      crossGable(k, d, e, x, 3.94, fabric.eaves, 1.59, 6.52, fabric.upper, fabric.roof)
    wall(j, f, [[-0.83, 1.14]], [], 2.67)
    wall(
      f,
      a,
      [
        [-1.97, 1.66],
        [1.13, 3.34, 'glazed', 0.115],
      ],
      [],
      2.67,
      -3.31
    )
    wall(a, b, [[0.21, 1.45]], [], 2.67)
    lean(k, [f, a, b, j], 2.67, 1.02, fabric.wall, 'slate:#8c7468')
    return true
  },
} satisfies BuildingDetail
